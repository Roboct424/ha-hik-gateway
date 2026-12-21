"""Камеры Hik Gateway: RTSP-поток и снимки через ffmpeg.

Для каждого канала создаётся основная камера (качество из настроек) и
скрытая дополнительная камера с другим качеством (main/sub). Панель
«Центр видеонаблюдения» использует обе сущности и даёт переключать качество.
"""
from __future__ import annotations

import logging
import time

from homeassistant.components.camera import Camera, CameraEntityFeature
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceInfo

from . import DOMAIN, HikCoordinator
from .client import HikGatewayClient

_LOGGER = logging.getLogger(__name__)
QUALITY_LABEL = {"main": "основной", "sub": "суб"}


async def async_setup_entry(hass: HomeAssistant, entry, async_add_entities) -> None:
    entry_data = (hass.data[DOMAIN].get("entries") or {})[entry.entry_id]
    cfg = entry_data["cfg"]
    client: HikGatewayClient = entry_data["client"]
    coordinator: HikCoordinator = entry_data["coordinator"]
    primary_quality = cfg.get("stream_type") if cfg.get("stream_type") in ("main", "sub") else "sub"
    alt_quality = "main" if primary_quality == "sub" else "sub"
    entities = []
    for ch in cfg.get("channels", []):
        entities.append(HikCamera(coordinator, client, cfg, ch, primary_quality, False))
        entities.append(HikCamera(coordinator, client, cfg, ch, alt_quality, True))
    async_add_entities(entities)


class HikCamera(Camera):
    _attr_has_entity_name = False
    _attr_supported_features = CameraEntityFeature.STREAM

    def __init__(self, coordinator: HikCoordinator, client: HikGatewayClient, cfg: dict,
                 channel: dict, quality: str = "sub", is_aux: bool = False) -> None:
        super().__init__()
        self.coordinator = coordinator
        self._client = client
        self._cfg = cfg
        self._channel = channel
        self._channel_id = int(channel["id"])
        self._quality = quality if quality in ("main", "sub") else "sub"
        self._stream_no = 1 if self._quality == "main" else 2
        self._is_aux = is_aux
        base_name = channel.get("name") or f"Канал {self._channel_id}"
        self._channel_name = base_name
        if is_aux:
            self._attr_unique_id = f"{coordinator.entry_id}_channel_{self._channel_id}_alt"
            self._attr_name = f"{base_name} ({QUALITY_LABEL[self._quality]})"
            self._attr_entity_registry_visible_default = False
        else:
            self._attr_unique_id = f"{coordinator.entry_id}_channel_{self._channel_id}"
            self._attr_name = base_name
        self._attr_brand = "Hikvision"
        self._attr_model = channel.get("model") or "Hikvision DVR"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, f"{coordinator.entry_id}_{self._channel_id}")},
            name=base_name,
            manufacturer="Hikvision",
            model=self._attr_model,
            serial_number=channel.get("serial") or None,
        )
        self._image_cache: bytes | None = None
        self._image_ts = 0.0

    @property
    def available(self) -> bool:
        if not self.coordinator.last_update_success:
            return False
        online = (self.coordinator.data or {}).get(self._channel_id)
        if online is None:
            return bool(self._channel.get("online", True))
        return bool(online)

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(self.coordinator.async_add_listener(self.async_write_ha_state))

    async def stream_source(self) -> str | None:
        return self._client.rtsp_url(self._channel_id, self._stream_no)

    async def async_camera_image(self, width: int | None = None, height: int | None = None) -> bytes | None:
        now = time.monotonic()
        if self._image_cache is not None and not width and not height and now - self._image_ts < 15:
            return self._image_cache
        # Для превью используем суб-поток (быстрее и легче), если он есть
        data = await self._client.async_grab_snapshot(self._channel_id, 2, width, height)
        if not data:
            data = await self._client.async_grab_snapshot(self._channel_id, self._stream_no, width, height)
        if data:
            self._image_cache = data
            self._image_ts = now
        return data

    @property
    def extra_state_attributes(self) -> dict:
        return {
            "integration": DOMAIN,
            "entry_id": self.coordinator.entry_id,
            "device_name": self._cfg.get("name") or "Регистратор",
            "dvr_host": self._cfg.get("host") or "",
            "channel": self._channel_id,
            "channel_name": self._channel_name,
            "quality": self._quality,
            "stream_type": self._quality,
            "aux": self._is_aux,
            "model": self._channel.get("model") or None,
        }
