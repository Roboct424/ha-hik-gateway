"""Клиент Hikvision/HiWatch: ISAPI Digest, каналы, RTSP-URL."""
from __future__ import annotations

import asyncio
import datetime
import hashlib
import logging
import os
import re
import secrets
import shutil
import time
import uuid
import xml.etree.ElementTree as ET
from urllib.parse import parse_qs, quote, urlparse

from aiohttp import ClientTimeout

from homeassistant.helpers.aiohttp_client import async_get_clientsession

_LOGGER = logging.getLogger(__name__)


def _strip(tag: str) -> str:
    return tag.split("}", 1)[-1]


def _digest_auth(header_value: str, method: str, path: str, username: str, password: str) -> str | None:
    if not header_value or not header_value.lower().startswith("digest "):
        return None
    params: dict[str, str] = {}
    for m in re.finditer(r'(\w+)=(?:"([^"]*)"|([^,\s]+))', header_value[7:]):
        params[m.group(1).lower()] = m.group(2) if m.group(2) is not None else m.group(3)
    realm = params.get("realm", "")
    nonce = params.get("nonce", "")
    opaque = params.get("opaque")
    qop = params.get("qop", "")
    algo = params.get("algorithm", "MD5").upper()
    hfn = hashlib.sha256 if "256" in algo else hashlib.md5

    def H(s: str) -> str:
        return hfn(s.encode("utf-8")).hexdigest()

    cnonce = secrets.token_hex(8)
    nc = "00000001"
    ha1 = H(f"{username}:{realm}:{password}")
    ha2 = H(f"{method}:{path}")
    qops = [q.strip() for q in qop.split(",") if q.strip()]
    if "auth" in qops:
        response = H(f"{ha1}:{nonce}:{nc}:{cnonce}:auth:{ha2}")
        parts = [
            f'username="{username}"', f'realm="{realm}"', f'nonce="{nonce}"',
            f'uri="{path}"', f'response="{response}"', "qop=auth",
            f"nc={nc}", f'cnonce="{cnonce}"',
        ]
    else:
        response = H(f"{ha1}:{nonce}:{ha2}")
        parts = [
            f'username="{username}"', f'realm="{realm}"', f'nonce="{nonce}"',
            f'uri="{path}"', f'response="{response}"',
        ]
    if opaque:
        parts.append(f'opaque="{opaque}"')
    return "Digest " + ", ".join(parts)


def find_ffmpeg() -> str | None:
    candidates = [shutil.which("ffmpeg"), "/usr/bin/ffmpeg", "/usr/local/bin/ffmpeg", "/config/ffmpeg"]
    for c in candidates:
        if c and os.path.isfile(c):
            return c
    return None


class HikGatewayClient:
    def __init__(self, hass, cfg: dict) -> None:
        self.hass = hass
        self.cfg = cfg
        self.base_url = f"http://{cfg['host']}:{int(cfg['http_port'])}"

    async def _request(self, method: str, path: str, data=None, headers=None, timeout=None):
        session = async_get_clientsession(self.hass)
        url = self.base_url + path
        h = dict(headers or {})
        tmo = timeout or ClientTimeout(total=20)
        resp = await session.request(method, url, data=data, headers=h, timeout=tmo)
        if resp.status == 401:
            wa = resp.headers.get("WWW-Authenticate", "")
            resp.release()
            auth = _digest_auth(wa, method, path, self.cfg.get("username", ""), self.cfg.get("password", ""))
            if auth:
                h["Authorization"] = auth
                resp = await session.request(method, url, data=data, headers=h, timeout=tmo)
        return resp

    async def async_get_device_info(self) -> dict:
        resp = await self._request("GET", "/ISAPI/System/deviceInfo")
        try:
            body = await resp.read()
            status = resp.status
        finally:
            resp.release()
        if status == 401:
            raise PermissionError("invalid_auth")
        if status != 200:
            raise RuntimeError(f"ISAPI deviceInfo HTTP {status}")
        root = ET.fromstring(body)
        out = {}
        for el in root:
            out[_strip(el.tag)] = (el.text or "").strip()
        return out

    async def async_get_channels(self) -> list[dict]:
        resp = await self._request("GET", "/ISAPI/ContentMgmt/InputProxy/channels")
        try:
            body = await resp.read()
            status = resp.status
        finally:
            resp.release()
        if status == 401:
            raise PermissionError("invalid_auth")
        if status != 200:
            raise RuntimeError(f"ISAPI channels HTTP {status}")
        root = ET.fromstring(body)
        channels: dict[int, dict] = {}
        for el in root:
            if _strip(el.tag) != "InputProxyChannel":
                continue
            d: dict = {}
            for ch in el:
                t = _strip(ch.tag)
                if t == "sourceInputPortDescriptor":
                    for c2 in ch:
                        d[_strip(c2.tag)] = (c2.text or "").strip()
                elif len(ch) == 0:
                    d[t] = (ch.text or "").strip()
            try:
                cid = int(d.get("id", ""))
            except ValueError:
                continue
            channels[cid] = {
                "id": cid,
                "name": d.get("name") or f"Канал {cid}",
                "model": d.get("model") or "",
                "serial": d.get("serialNumber") or "",
                "online": False,
            }
        status_map = await self.async_get_online_map()
        for cid, ch in channels.items():
            ch["online"] = bool(status_map.get(cid, False))
        return [channels[k] for k in sorted(channels)]

    async def async_get_online_map(self) -> dict[int, bool]:
        resp = await self._request("GET", "/ISAPI/ContentMgmt/InputProxy/channels/status")
        try:
            body = await resp.read()
            status = resp.status
        finally:
            resp.release()
        if status == 401:
            raise PermissionError("invalid_auth")
        if status != 200:
            raise RuntimeError(f"ISAPI channels/status HTTP {status}")
        root = ET.fromstring(body)
        out: dict[int, bool] = {}
        for el in root:
            if _strip(el.tag) != "InputProxyChannelStatus":
                continue
            cid = None
            online = False
            for ch in el:
                t = _strip(ch.tag)
                if t == "id":
                    try:
                        cid = int((ch.text or "").strip())
                    except ValueError:
                        cid = None
                elif t == "online":
                    online = (ch.text or "").strip().lower() == "true"
            if cid is not None:
                out[cid] = online
        return out

    async def async_search_recordings(self, channel_id: int, date_str: str, tz) -> list[dict]:
        try:
            y, m, d = (int(x) for x in date_str.split("-"))
            start = datetime.datetime(y, m, d, 0, 0, 0, tzinfo=tz)
        except Exception as err:  # noqa: BLE001
            raise ValueError("bad date") from err
        end = start + datetime.timedelta(days=1) - datetime.timedelta(seconds=1)
        track = f"{int(channel_id)}01"
        search_id = str(uuid.uuid4())
        all_matches: list[dict] = []
        position = 0
        for _page in range(5):
            xml = (
                '<?xml version="1.0" encoding="UTF-8"?>\n'
                "<CMSearchDescription>"
                f"<searchID>{search_id}</searchID>"
                f"<trackList><trackID>{track}</trackID></trackList>"
                f"<timeSpanList><timeSpan><startTime>{start.isoformat()}</startTime>"
                f"<endTime>{end.isoformat()}</endTime></timeSpan></timeSpanList>"
                "<maxResults>100</maxResults>"
                f"<searchResultPostion>{position}</searchResultPostion>"
                "<metadataList><metadataDescriptor>//recordType.meta.std-cgi.com</metadataDescriptor></metadataList>"
                "</CMSearchDescription>"
            ).encode("utf-8")
            resp = await self._request(
                "POST", "/ISAPI/ContentMgmt/search", data=xml,
                headers={"Content-Type": "application/xml"},
            )
            try:
                body = await resp.read()
                status = resp.status
            finally:
                resp.release()
            if status == 401:
                raise PermissionError("invalid_auth")
            if status != 200:
                raise RuntimeError(f"ISAPI search HTTP {status}")
            root = ET.fromstring(body)
            status_strg = ""
            num = 0
            matches: list[dict] = []
            for el in root:
                tag = _strip(el.tag)
                if tag == "responseStatusStrg":
                    status_strg = (el.text or "").strip()
                elif tag == "numOfMatches":
                    try:
                        num = int(el.text or 0)
                    except ValueError:
                        num = 0
                elif tag == "matchList":
                    for item_el in el:
                        if _strip(item_el.tag) != "searchMatchItem":
                            continue
                        item = {"track": "", "start": "", "end": "", "uri": ""}
                        for ch in item_el:
                            t = _strip(ch.tag)
                            if t == "trackID":
                                item["track"] = (ch.text or "").strip()
                            elif t == "timeSpan":
                                for c2 in ch:
                                    t2 = _strip(c2.tag)
                                    if t2 == "startTime":
                                        item["start"] = (c2.text or "").strip()
                                    elif t2 == "endTime":
                                        item["end"] = (c2.text or "").strip()
                            elif t == "mediaSegmentDescriptor":
                                for c2 in ch:
                                    if _strip(c2.tag) == "playbackURI":
                                        item["uri"] = (c2.text or "").strip()
                        qs = parse_qs(urlparse(item["uri"]).query)
                        item["name"] = (qs.get("name") or [""])[0]
                        item["size"] = (qs.get("size") or [""])[0]
                        item["start_hik"] = (qs.get("starttime") or [""])[0]
                        item["end_hik"] = (qs.get("endtime") or [""])[0]
                        matches.append(item)
            all_matches.extend(matches)
            if status_strg != "MORE" or not matches or len(all_matches) >= num:
                break
            position += len(matches)

        def _key(it):
            try:
                return datetime.datetime.fromisoformat(it["start"].replace("Z", "+00:00"))
            except Exception:  # noqa: BLE001
                return datetime.datetime.min.replace(tzinfo=datetime.timezone.utc)

        all_matches.sort(key=_key)
        return all_matches

    async def async_open_download(self, playback_uri: str):
        uri_xml = playback_uri.replace("&", "&amp;")
        dl_xml = (
            '<?xml version="1.0" encoding="UTF-8"?>'
            f"<downloadRequest><playbackURI>{uri_xml}</playbackURI></downloadRequest>"
        ).encode("utf-8")
        return await self._request(
            "POST", "/ISAPI/ContentMgmt/download", data=dl_xml,
            headers={"Content-Type": "application/xml"},
            timeout=ClientTimeout(total=None, sock_connect=15, sock_read=60),
        )

    async def async_get_stream_info(self, channel_id: int, stream: str) -> dict:
        xml = await self.async_get_stream_config(channel_id, stream)
        root = ET.fromstring(xml)
        info: dict = {"codec": "", "width": None, "height": None, "bitrate": None, "fps": None}
        for el in root.iter():
            t = _strip(el.tag)
            txt = (el.text or "").strip()
            if t == "videoCodecType":
                info["codec"] = txt
            elif t == "videoResolutionWidth":
                try:
                    info["width"] = int(txt)
                except ValueError:
                    pass
            elif t == "videoResolutionHeight":
                try:
                    info["height"] = int(txt)
                except ValueError:
                    pass
            elif t == "constantBitRate" and info["bitrate"] is None:
                try:
                    info["bitrate"] = int(txt)
                except ValueError:
                    pass
            elif t == "vbrUpperCap" and info["bitrate"] is None:
                try:
                    info["bitrate"] = int(txt)
                except ValueError:
                    pass
            elif t == "maxFrameRate" and info["fps"] is None:
                try:
                    v = int(txt)
                    info["fps"] = round(v / 100.0, 1) if v > 100 else v
                except ValueError:
                    pass
        return info

    async def async_get_stream_config(self, channel_id: int, stream: str) -> str:
        path_id = int(channel_id) * 100 + (1 if stream == "main" else 2)
        resp = await self._request("GET", f"/ISAPI/Streaming/channels/{path_id}")
        try:
            body = await resp.read()
            status = resp.status
        finally:
            resp.release()
        if status == 401:
            raise PermissionError("invalid_auth")
        if status != 200:
            raise RuntimeError(f"ISAPI channel {path_id} HTTP {status}")
        return body.decode("utf-8", "replace")

    async def async_set_stream_codec(self, channel_id: int, stream: str, codec: str) -> tuple[int, str]:
        path_id = int(channel_id) * 100 + (1 if stream == "main" else 2)
        xml = await self.async_get_stream_config(channel_id, stream)
        if "<videoCodecType>" not in xml:
            raise RuntimeError("в конфигурации потока нет поля videoCodecType")
        new_xml = re.sub(
            r"<videoCodecType>[^<]*</videoCodecType>",
            f"<videoCodecType>{codec}</videoCodecType>",
            xml, count=1,
        )
        resp = await self._request(
            "PUT", f"/ISAPI/Streaming/channels/{path_id}", data=new_xml.encode("utf-8"),
            headers={"Content-Type": "application/xml"}, timeout=ClientTimeout(total=15),
        )
        try:
            body = await resp.read()
            status = resp.status
        finally:
            resp.release()
        return status, body.decode("utf-8", "replace")[:400]

    def rtsp_url(self, channel_id: int, stream_no: int = 1) -> str:
        user = quote(str(self.cfg.get("username") or ""), safe="")
        pwd = quote(str(self.cfg.get("password") or ""), safe="")
        auth = f"{user}:{pwd}@" if user or pwd else ""
        path_id = int(channel_id) * 100 + int(stream_no)
        return f"rtsp://{auth}{self.cfg['host']}:{int(self.cfg['rtsp_port'])}/Streaming/Channels/{path_id}"

    async def async_grab_snapshot(self, channel_id: int, stream_no: int = 1,
                                  width: int | None = None, height: int | None = None) -> bytes | None:
        ffmpeg = find_ffmpeg()
        if not ffmpeg:
            return None
        url = self.rtsp_url(channel_id, stream_no)
        cmd = [
            ffmpeg, "-hide_banner", "-loglevel", "error", "-rtsp_transport", "tcp",
            "-i", url, "-frames:v", "1",
        ]
        if width or height:
            w = int(width) if width else -2
            h = int(height) if height else -2
            cmd += ["-vf", f"scale={w}:{h}"]
        cmd += ["-f", "image2pipe", "-vcodec", "mjpeg", "-q:v", "5", "pipe:1"]
        try:
            proc = await asyncio.create_subprocess_exec(
                *cmd, stdout=asyncio.subprocess.PIPE, stderr=asyncio.subprocess.PIPE,
            )
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("hik_gateway: ffmpeg start failed: %s", err)
            return None
        try:
            out, err = await asyncio.wait_for(proc.communicate(), timeout=18)
        except asyncio.TimeoutError:
            try:
                proc.kill()
            except ProcessLookupError:
                pass
            try:
                await asyncio.wait_for(proc.wait(), timeout=3)
            except Exception:  # noqa: BLE001
                pass
            return None
        if not out or not out.startswith(b"\xff\xd8"):
            if err:
                _LOGGER.debug("hik_gateway: snapshot ch%s error: %s", channel_id, err.decode("utf-8", "replace")[:200])
            return None
        return out

    async def async_ptz_move(self, channel_id: int, pan: int, tilt: int, zoom: int) -> tuple[int, str]:
        xml = (
            '<?xml version="1.0" encoding="UTF-8"?>'
            f"<PTZData><pan>{int(pan)}</pan><tilt>{int(tilt)}</tilt><zoom>{int(zoom)}</zoom></PTZData>"
        ).encode("utf-8")
        path = f"/ISAPI/PTZCtrl/channels/{int(channel_id)}/continuous"
        resp = await self._request("PUT", path, data=xml, headers={"Content-Type": "application/xml"}, timeout=ClientTimeout(total=10))
        try:
            body = await resp.read()
            status = resp.status
        finally:
            resp.release()
        return status, body.decode("utf-8", "replace")[:300]
