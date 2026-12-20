"""Hik Gateway — локальный шлюз Hikvision/HiWatch DVR в Home Assistant.

Регистратор остаётся в локальной сети: HA сам забирает RTSP-потоки и управляет
камерой по ISAPI, а наружу отдаёт видео через свои защищённые HTTPS/WebRTC/HLS
интерфейсы. Внешние порты регистратора открывать не нужно.
"""
from __future__ import annotations

import logging
from datetime import timedelta

import voluptuous as vol

from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.exceptions import ConfigEntryNotReady, HomeAssistantError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed

from .client import HikGatewayClient

_LOGGER = logging.getLogger(__name__)

DOMAIN = "hik_gateway"
DEFAULTS = {
    "name": "Hik Gateway",
    "host": "192.168.1.123",
    "http_port": 80,
    "rtsp_port": 554,
    "username": "admin",
    "password": "",
    "stream_type": "main",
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
    cfg["stream_type"] = cfg.get("stream_type") if cfg.get("stream_type") in ("main", "sub") else "main"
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


async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    hass.data.setdefault(DOMAIN, {})

    async def _ptz_move(call: ServiceCall) -> None:
        entries = hass.data.get(DOMAIN, {}).get("clients") or {}
        if not entries:
            raise HomeAssistantError("Hik Gateway не настроен")
        client: HikGatewayClient = next(iter(entries.values()))
        status, body = await client.async_ptz_move(
            call.data["channel"], call.data.get("pan", 0),
            call.data.get("tilt", 0), call.data.get("zoom", 0),
        )
        if status != 200:
            raise HomeAssistantError(f"PTZ HTTP {status}: {body}")

    hass.services.async_register(
        DOMAIN, "ptz_move", _ptz_move,
        schema=vol.Schema({
            vol.Required("channel"): vol.Coerce(int),
            vol.Optional("pan", default=0): vol.All(vol.Coerce(int), vol.Range(min=-100, max=100)),
            vol.Optional("tilt", default=0): vol.All(vol.Coerce(int), vol.Range(min=-100, max=100)),
            vol.Optional("zoom", default=0): vol.All(vol.Coerce(int), vol.Range(min=-100, max=100)),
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

    data["config"] = cfg
    data["entry_id"] = entry.entry_id
    data["client"] = client
    data["coordinator"] = coordinator
    data.setdefault("clients", {})[entry.entry_id] = client
    await hass.config_entries.async_forward_entry_setups(entry, ["camera"])
    return True


async def async_unload_entry(hass: HomeAssistant, entry) -> bool:
    data = hass.data.get(DOMAIN) or {}
    unload_ok = await hass.config_entries.async_unload_platforms(entry, ["camera"])
    (data.get("clients") or {}).pop(entry.entry_id, None)
    for key in ("config", "entry_id", "client", "coordinator"):
        data.pop(key, None)
    return unload_ok
