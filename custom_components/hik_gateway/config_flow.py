"""Config flow / options flow для Hik Gateway."""
from __future__ import annotations

import re
from typing import Any

import probatio

from homeassistant.config_entries import (
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlowWithReload,
)
from homeassistant.core import callback

from . import DEFAULTS, DOMAIN, _clean_host, entry_config
from .client import HikGatewayClient


async def _validate(hass, user_input: dict[str, Any]) -> tuple[dict | None, dict[str, str]]:
    errors: dict[str, str] = {}
    name = (user_input.get("name") or "").strip() or DEFAULTS["name"]
    host = _clean_host(user_input.get("host"))
    username = (user_input.get("username") or "").strip()
    password = user_input.get("password") or ""
    stream_type = (user_input.get("stream_type") or "sub").strip().lower()
    if not host or not re.fullmatch(r"[A-Za-z0-9._-]+", host):
        errors["host"] = "invalid_host"
    try:
        http_port = int(str(user_input.get("http_port") or "80").strip())
        rtsp_port = int(str(user_input.get("rtsp_port") or "554").strip())
        if not (1 <= http_port <= 65535 and 1 <= rtsp_port <= 65535):
            raise ValueError
    except (TypeError, ValueError):
        http_port = 80
        rtsp_port = 554
        errors["base"] = "invalid_config"
    if stream_type not in ("main", "sub"):
        stream_type = "sub"
        errors["base"] = "invalid_config"
    if errors:
        return None, errors

    cfg = {"host": host, "http_port": http_port, "rtsp_port": rtsp_port,
           "username": username, "password": password}
    client = HikGatewayClient(hass, cfg)
    try:
        info = await client.async_get_device_info()
        channels = await client.async_get_channels()
    except PermissionError:
        errors["base"] = "invalid_auth"
        return None, errors
    except Exception:  # noqa: BLE001
        errors["base"] = "cannot_connect"
        return None, errors
    online = [ch for ch in channels if ch.get("online")]
    if not online:
        errors["base"] = "no_channels"
        return None, errors
    return {
        "name": name, "host": host, "http_port": http_port, "rtsp_port": rtsp_port,
        "username": username, "password": password, "stream_type": stream_type,
        "channels": online,
        "device_model": info.get("model") or "Hikvision DVR",
        "device_name": info.get("deviceName") or name,
        "device_serial": info.get("serialNumber") or "",
        "firmware": info.get("firmwareVersion") or "",
    }, {}


class HikGatewayOptionsFlow(OptionsFlowWithReload):
    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        base = entry_config(self.config_entry)
        errors: dict[str, str] = {}
        if user_input is not None:
            parsed, errors = await _validate(self.hass, user_input)
            if parsed and ("password" in user_input) and not (user_input.get("password") or ""):
                parsed["password"] = base.get("password", "")
            if not errors and parsed:
                return self.async_create_entry(data=parsed)
            base.update({k: v for k, v in (parsed or user_input).items() if k in base or k in user_input})
        return self.async_show_form(step_id="init", data_schema=self._schema(base), errors=errors)

    def _schema(self, base: dict):
        return probatio.Schema({
            probatio.Optional("name", default=str(base.get("name") or "")): str,
            probatio.Optional("host", default=str(base.get("host") or "")): str,
            probatio.Optional("http_port", default=str(base.get("http_port") or 80)): str,
            probatio.Optional("rtsp_port", default=str(base.get("rtsp_port") or 554)): str,
            probatio.Optional("username", default=str(base.get("username") or "admin")): str,
            probatio.Optional("password", default=str(base.get("password") or "")): str,
            probatio.Optional("stream_type", default=str(base.get("stream_type") or "sub")): str,
        })


class HikGatewayConfigFlow(ConfigFlow, domain=DOMAIN):
    VERSION = 1

    @staticmethod
    @callback
    def async_get_options_flow(config_entry) -> HikGatewayOptionsFlow:
        return HikGatewayOptionsFlow()

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        errors: dict[str, str] = {}
        data = dict(DEFAULTS)
        if user_input is not None:
            parsed, errors = await _validate(self.hass, user_input)
            if not errors and parsed:
                for entry in self._async_current_entries():
                    d = entry.data or {}
                    if (d.get("host") == parsed["host"]
                            and int(d.get("http_port", 80)) == int(parsed["http_port"])):
                        return self.async_abort(reason="already_configured")
                await self.async_set_unique_id(f"{parsed['host']}:{parsed['http_port']}")
                self._abort_if_unique_id_configured()
                return self.async_create_entry(title=parsed["name"], data=parsed)
            data.update(user_input)
        schema = probatio.Schema({
            probatio.Optional("name", default=str(data.get("name") or "")): str,
            probatio.Optional("host", default=str(data.get("host") or "")): str,
            probatio.Optional("http_port", default=str(data.get("http_port") or 80)): str,
            probatio.Optional("rtsp_port", default=str(data.get("rtsp_port") or 554)): str,
            probatio.Optional("username", default=str(data.get("username") or "admin")): str,
            probatio.Optional("password", default=str(data.get("password") or "")): str,
            probatio.Optional("stream_type", default=str(data.get("stream_type") or "sub")): str,
        })
        return self.async_show_form(step_id="user", data_schema=schema, errors=errors)
