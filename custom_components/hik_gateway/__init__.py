"""Hik Gateway — локальный шлюз Hikvision/HiWatch DVR в Home Assistant.

Регистратор остаётся в локальной сети: HA сам забирает RTSP-потоки и управляет
камерой по ISAPI, а наружу отдаёт видео через свои защищённые HTTPS/WebRTC/HLS
интерфейсы. Внешние порты регистратора открывать не нужно.
"""
from __future__ import annotations

import asyncio
import logging
import os
import re
from datetime import datetime, timedelta, timezone

import voluptuous as vol
from aiohttp import web

from homeassistant.components import frontend
from homeassistant.components.http import HomeAssistantView
from homeassistant.components.http.const import KEY_AUTHENTICATED
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.exceptions import ConfigEntryNotReady, HomeAssistantError
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed
from homeassistant.util import dt as dt_util

from .client import HikGatewayClient, find_ffmpeg

_LOGGER = logging.getLogger(__name__)

DOMAIN = "hik_gateway"
PANEL_TAG = "hik-gateway-panel"
PANEL_URL_PATH = "camera-center"
PANEL_TITLE = "Центр видеонаблюдения"
PANEL_JS_PATH = "/hik_gateway/panel.js"
HLS_JS_PATH = "/hik_gateway/hls.min.js"
DEFAULTS = {
    "name": "Hik Gateway",
    "host": "192.168.1.123",
    "http_port": 80,
    "rtsp_port": 554,
    "username": "admin",
    "password": "",
    "stream_type": "sub",
    "channels": [],
}


def _to_int(value, default: int) -> int:
    try:
        return int(str(value).strip())
    except (TypeError, ValueError):
        return default


def _clean_host(value) -> str:
    v = str(value or "").strip()
    if "://" in v:
        v = v.split("://", 1)[1]
    return v.split("/", 1)[0].strip()


def entry_config(entry) -> dict:
    data = dict(entry.data)
    data.update(entry.options or {})
    cfg = dict(DEFAULTS)
    cfg.update({k: data[k] for k in DEFAULTS if k in data and data[k] is not None})
    cfg["name"] = str(data.get("name") or entry.title or DEFAULTS["name"])
    cfg["host"] = _clean_host(cfg.get("host")) or DEFAULTS["host"]
    cfg["http_port"] = _to_int(cfg.get("http_port"), 80)
    cfg["rtsp_port"] = _to_int(cfg.get("rtsp_port"), 554)
    cfg["username"] = str(cfg.get("username") or "")
    cfg["password"] = str(cfg.get("password") or "")
    cfg["stream_type"] = cfg.get("stream_type") if cfg.get("stream_type") in ("main", "sub") else "sub"
    chans = cfg.get("channels")
    if not isinstance(chans, list):
        chans = []
    clean = []
    for ch in chans:
        if not isinstance(ch, dict):
            continue
        try:
            cid = int(ch.get("id"))
        except (TypeError, ValueError):
            continue
        clean.append({
            "id": cid,
            "name": str(ch.get("name") or f"Канал {cid}"),
            "model": str(ch.get("model") or ""),
            "serial": str(ch.get("serial") or ""),
            "online": bool(ch.get("online", True)),
        })
    cfg["channels"] = clean
    return cfg


class HikCoordinator(DataUpdateCoordinator[dict[int, bool]]):
    def __init__(self, hass: HomeAssistant, client: HikGatewayClient, cfg: dict, entry_id: str) -> None:
        super().__init__(
            hass, _LOGGER,
            name=f"{DOMAIN}_{cfg['host']}",
            update_interval=timedelta(seconds=60),
        )
        self.client = client
        self.entry_id = entry_id

    async def _async_update_data(self) -> dict[int, bool]:
        try:
            return await self.client.async_get_online_map()
        except Exception as err:  # noqa: BLE001
            raise UpdateFailed(f"DVR status error: {err}") from err


class HikStaticView(HomeAssistantView):
    requires_auth = False
    filename = ""

    def __init__(self, url: str, name: str, filename: str) -> None:
        self.url = url
        self.name = name
        self.filename = filename

    async def get(self, request):
        path = os.path.join(os.path.dirname(__file__), self.filename)
        if not os.path.isfile(path):
            return web.Response(status=404, text="not found")
        return web.FileResponse(path, headers={"Cache-Control": "no-cache"})


def _get_client(hass: HomeAssistant, entry_id: str | None = None) -> HikGatewayClient:
    clients = hass.data.get(DOMAIN, {}).get("clients") or {}
    if entry_id:
        client = clients.get(entry_id)
        if client is None:
            raise HomeAssistantError("Регистратор не найден")
        return client
    if not clients:
        raise HomeAssistantError("Hik Gateway не настроен")
    return next(iter(clients.values()))


class HikAudioView(HomeAssistantView):
    url = "/api/hik_gateway/audio"
    name = f"{DOMAIN}:audio"
    requires_auth = False

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass

    async def get(self, request):
        if not request.get(KEY_AUTHENTICATED, False):
            return web.Response(status=401, text="unauthorized")
        try:
            entry_id = request.query.get("entry_id", "")
            channel = int(request.query.get("channel", "1"))
            stream = request.query.get("stream", "sub")
            client = _get_client(self.hass, entry_id)
        except Exception as err:  # noqa: BLE001
            return web.Response(status=404, text=str(err))
        ffmpeg = find_ffmpeg()
        if not ffmpeg:
            return web.Response(status=500, text="ffmpeg not found")
        url = client.rtsp_url(channel, 1 if stream == "main" else 2)
        cmd = [
            ffmpeg, "-hide_banner", "-loglevel", "error", "-rtsp_transport", "tcp", "-i", url,
            "-vn", "-c:a", "libmp3lame", "-b:a", "64k", "-ar", "44100", "-f", "mp3", "pipe:1",
        ]
        try:
            proc = await asyncio.create_subprocess_exec(
                *cmd, stdout=asyncio.subprocess.PIPE, stderr=asyncio.subprocess.DEVNULL,
                limit=1024 * 1024,
            )
        except Exception as err:  # noqa: BLE001
            return web.Response(status=500, text=str(err))
        resp = web.StreamResponse(status=200, headers={"Content-Type": "audio/mpeg", "Cache-Control": "no-store"})
        await resp.prepare(request)
        try:
            while True:
                data = await proc.stdout.read(8192)
                if not data:
                    break
                await resp.write(data)
            await resp.write_eof()
        except (ConnectionResetError, asyncio.CancelledError, Exception):  # noqa: BLE001
            pass
        finally:
            if proc.returncode is None:
                try:
                    proc.kill()
                except ProcessLookupError:
                    pass
                try:
                    await asyncio.wait_for(proc.wait(), timeout=3)
                except Exception:  # noqa: BLE001
                    pass
        return resp


class HikDvrInfoView(HomeAssistantView):
    url = "/api/hik_gateway/dvr_info"
    name = f"{DOMAIN}:dvr_info"
    requires_auth = False

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass

    async def get(self, request):
        if not request.get(KEY_AUTHENTICATED, False):
            return web.json_response({"error": "unauthorized"}, status=401)
        try:
            client = _get_client(self.hass, request.query.get("entry_id", ""))
        except HomeAssistantError as err:
            return web.json_response({"error": str(err)}, status=404)
        try:
            info = await client.async_get_device_info()
            channels = await client.async_get_channels()

            async def stream_info(cid: int) -> dict:
                out: dict = {}
                for stream in ("main", "sub"):
                    try:
                        out[stream] = await client.async_get_stream_info(cid, stream)
                    except Exception as err:  # noqa: BLE001
                        out[stream] = {"error": str(err)}
                return out

            online = [ch for ch in channels if ch.get("online")]
            results = await asyncio.gather(*(stream_info(int(ch["id"])) for ch in online))
            for ch, res in zip(online, results):
                ch["streams"] = res
            return web.json_response({"device": info, "channels": channels})
        except Exception as err:  # noqa: BLE001
            return web.json_response({"error": str(err)}, status=502)


class HikRecordingsView(HomeAssistantView):
    url = "/api/hik_gateway/recordings"
    name = f"{DOMAIN}:recordings"
    requires_auth = False

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass

    async def get(self, request):
        if not request.get(KEY_AUTHENTICATED, False):
            return web.json_response({"error": "unauthorized"}, status=401)
        try:
            client = _get_client(self.hass, request.query.get("entry_id", ""))
            channel = int(request.query.get("channel", "1"))
            date_str = request.query.get("date", "")
            tz = dt_util.get_time_zone(self.hass.config.time_zone) or timezone.utc
            matches = await client.async_search_recordings(channel, date_str, tz)
            return web.json_response({"channel": channel, "date": date_str, "matches": matches})
        except Exception as err:  # noqa: BLE001
            _LOGGER.warning("hik_gateway recordings error: %s", err)
            return web.json_response({"error": str(err)}, status=502)


class HikArchiveStreamView(HomeAssistantView):
    url = "/api/hik_gateway/archive_stream"
    name = f"{DOMAIN}:archive_stream"
    requires_auth = False

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass

    async def get(self, request):
        if not request.get(KEY_AUTHENTICATED, False):
            return web.Response(status=401, text="unauthorized")
        ffmpeg = find_ffmpeg()
        if not ffmpeg:
            return web.Response(status=500, text="ffmpeg не найден")
        q = request.query
        try:
            entry_id = q.get("entry_id", "")
            client = _get_client(self.hass, entry_id)
            track = q.get("track", "")
            name = q.get("name", "")
            size = q.get("size", "")
            seg_start_hik = q.get("seg_start", "")
            seg_end_hik = q.get("seg_end", "")
            offset = max(0, int(q.get("offset", "0")))
            duration = max(1, min(1800, int(q.get("duration", "120"))))
            if not re.fullmatch(r"\d{3,4}", track) or not re.fullmatch(r"[A-Za-z0-9]+", name) or not re.fullmatch(r"\d+", size):
                raise ValueError("bad params")
            if not re.fullmatch(r"\d{8}T\d{6}Z", seg_start_hik) or not re.fullmatch(r"\d{8}T\d{6}Z", seg_end_hik):
                raise ValueError("bad times")
            parse_hik = lambda s: datetime.strptime(s, "%Y%m%dT%H%M%SZ").replace(tzinfo=timezone.utc)
            s0 = parse_hik(seg_start_hik)
            s1 = parse_hik(seg_end_hik)
            start = s0 + timedelta(seconds=offset)
            end = min(start + timedelta(seconds=duration), s1)
            if end <= start:
                raise ValueError("empty range")
        except Exception as err:  # noqa: BLE001
            return web.Response(status=400, text=f"bad request: {err}")
        host = client.cfg["host"]
        start_hik = start.strftime("%Y%m%dT%H%M%SZ")
        end_hik = end.strftime("%Y%m%dT%H%M%SZ")
        playback_uri = f"rtsp://{host}/Streaming/tracks/{track}/?starttime={start_hik}&endtime={end_hik}&name={name}&size={size}"
        try:
            up = await client.async_open_download(playback_uri)
        except Exception as err:  # noqa: BLE001
            return web.Response(status=502, text=f"DVR download error: {err}")
        if up.status != 200:
            body = await up.read()
            up.release()
            return web.Response(status=502, text=f"DVR download HTTP {up.status}: {body[:200]!r}")
        cmd = [
            ffmpeg, "-hide_banner", "-loglevel", "error", "-fflags", "+genpts",
            "-f", "mpeg", "-i", "pipe:0", "-map", "0:v:0", "-c:v", "copy", "-an",
            "-movflags", "frag_keyframe+empty_moov+default_base_moof", "-f", "mp4", "pipe:1",
        ]
        try:
            proc = await asyncio.create_subprocess_exec(
                *cmd, stdin=asyncio.subprocess.PIPE, stdout=asyncio.subprocess.PIPE,
                stderr=asyncio.subprocess.PIPE, limit=1024 * 1024,
            )
        except Exception as err:  # noqa: BLE001
            up.release()
            return web.Response(status=500, text=f"ffmpeg start error: {err}")
        resp = web.StreamResponse(status=200)
        resp.headers["Content-Type"] = "video/mp4"
        resp.headers["Cache-Control"] = "no-store"
        if q.get("download") in ("1", "true"):
            resp.headers["Content-Disposition"] = f'attachment; filename="clip_{track}_{start_hik}.mp4"'
        await resp.prepare(request)

        async def feed():
            buf = b""
            started = False
            try:
                async for chunk in up.content.iter_chunked(65536):
                    if not started:
                        buf += chunk
                        idx = buf.find(b"\x00\x00\x01\xba")
                        if idx < 0:
                            if len(buf) > 131072:
                                started = True
                                data = buf
                            else:
                                continue
                        else:
                            started = True
                            data = buf[idx:]
                        proc.stdin.write(data)
                        await proc.stdin.drain()
                    else:
                        proc.stdin.write(chunk)
                        await proc.stdin.drain()
                if not started and buf:
                    proc.stdin.write(buf)
                    await proc.stdin.drain()
            except Exception:  # noqa: BLE001
                pass
            finally:
                try:
                    proc.stdin.close()
                except Exception:  # noqa: BLE001
                    pass
                try:
                    up.release()
                except Exception:  # noqa: BLE001
                    pass

        feeder = asyncio.create_task(feed())
        try:
            while True:
                out = await proc.stdout.read(65536)
                if not out:
                    break
                await resp.write(out)
            await resp.write_eof()
        except (ConnectionResetError, asyncio.CancelledError):
            pass
        finally:
            if not feeder.done():
                feeder.cancel()
            try:
                proc.kill()
            except ProcessLookupError:
                pass
            try:
                await asyncio.wait_for(proc.wait(), timeout=2)
            except Exception:  # noqa: BLE001
                pass
            try:
                await feeder
            except Exception:  # noqa: BLE001
                pass
        return resp


def _register_panel(hass: HomeAssistant) -> None:
    config = {
        "_panel_custom": {
            "name": PANEL_TAG,
            "embed_iframe": False,
            "trust_external": False,
            "module_url": PANEL_JS_PATH,
        },
        "title": PANEL_TITLE,
    }
    frontend.async_register_built_in_panel(
        hass, component_name="custom", sidebar_title=PANEL_TITLE,
        sidebar_icon="mdi:cctv", frontend_url_path=PANEL_URL_PATH,
        config=config, require_admin=False, update=True,
    )


async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    hass.data.setdefault(DOMAIN, {})
    hass.http.register_view(HikStaticView(PANEL_JS_PATH, f"{DOMAIN}:panel_js", "panel.js"))
    hass.http.register_view(HikStaticView(HLS_JS_PATH, f"{DOMAIN}:hls_js", "hls.min.js"))
    hass.http.register_view(HikAudioView(hass))
    hass.http.register_view(HikDvrInfoView(hass))
    hass.http.register_view(HikRecordingsView(hass))
    hass.http.register_view(HikArchiveStreamView(hass))

    async def _ptz_move(call: ServiceCall) -> None:
        client = _get_client(hass, call.data.get("entry_id"))
        status, body = await client.async_ptz_move(
            call.data["channel"], call.data.get("pan", 0),
            call.data.get("tilt", 0), call.data.get("zoom", 0),
        )
        if status != 200:
            raise HomeAssistantError(f"PTZ HTTP {status}: {body}")

    hass.services.async_register(
        DOMAIN, "ptz_move", _ptz_move,
        schema=vol.Schema({
            vol.Optional("entry_id"): str,
            vol.Required("channel"): vol.Coerce(int),
            vol.Optional("pan", default=0): vol.All(vol.Coerce(int), vol.Range(min=-100, max=100)),
            vol.Optional("tilt", default=0): vol.All(vol.Coerce(int), vol.Range(min=-100, max=100)),
            vol.Optional("zoom", default=0): vol.All(vol.Coerce(int), vol.Range(min=-100, max=100)),
        }),
    )

    async def _set_stream_codec(call: ServiceCall) -> None:
        client = _get_client(hass, call.data.get("entry_id"))
        channel = int(call.data["channel"])
        stream = str(call.data.get("stream", "sub"))
        codec = str(call.data["codec"])
        if stream not in ("main", "sub") or codec not in ("H.264", "H.265"):
            raise HomeAssistantError("Некорректный поток или кодек")
        try:
            status, body = await client.async_set_stream_codec(channel, stream, codec)
        except Exception as err:  # noqa: BLE001
            raise HomeAssistantError(f"Не удалось изменить кодек: {err}") from err
        if status != 200:
            raise HomeAssistantError(f"DVR HTTP {status}: {body}")

    hass.services.async_register(
        DOMAIN, "set_stream_codec", _set_stream_codec,
        schema=vol.Schema({
            vol.Optional("entry_id"): str,
            vol.Required("channel"): vol.Coerce(int),
            vol.Required("stream"): vol.In(["main", "sub"]),
            vol.Required("codec"): vol.In(["H.264", "H.265"]),
        }),
    )
    return True


async def async_setup_entry(hass: HomeAssistant, entry) -> bool:
    data = hass.data.setdefault(DOMAIN, {})
    cfg = entry_config(entry)
    client = HikGatewayClient(hass, cfg)
    coordinator = HikCoordinator(hass, client, cfg, entry.entry_id)
    try:
        await coordinator.async_config_entry_first_refresh()
    except Exception as err:  # noqa: BLE001
        raise ConfigEntryNotReady(f"Hik Gateway: DVR unavailable: {err}") from err

    if not cfg["channels"]:
        try:
            channels = await client.async_get_channels()
        except Exception as err:  # noqa: BLE001
            raise ConfigEntryNotReady(f"Hik Gateway: channels unavailable: {err}") from err
        cfg["channels"] = [ch for ch in channels if ch.get("online")]

    data.setdefault("entries", {})[entry.entry_id] = {
        "cfg": cfg, "client": client, "coordinator": coordinator,
    }
    data.setdefault("clients", {})[entry.entry_id] = client
    await hass.config_entries.async_forward_entry_setups(entry, ["camera"])
    _register_panel(hass)
    return True


async def async_unload_entry(hass: HomeAssistant, entry) -> bool:
    data = hass.data.get(DOMAIN) or {}
    unload_ok = await hass.config_entries.async_unload_platforms(entry, ["camera"])
    (data.get("clients") or {}).pop(entry.entry_id, None)
    (data.get("entries") or {}).pop(entry.entry_id, None)
    if not (data.get("clients") or {}):
        frontend.async_remove_panel(hass, PANEL_URL_PATH, warn_if_unknown=False)
    return unload_ok
