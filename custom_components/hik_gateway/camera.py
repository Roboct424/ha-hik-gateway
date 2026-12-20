"""Камеры Hik Gateway: RTSP-поток и снимки через ffmpeg."""
from __future__ import annotations

import logging
import time

from homeassistant.components.camera import Camera, CameraEntityFeature
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceInfo

from . import DOMAIN, HikCoordinator
from .client import HikGatewayClient

_LOGGER = logging.getLogger(__name__)


async def async_setup_entry(hass: HomeAssistant, entry, async_add_entities) -> None:
    data = hass.data[DOMAIN]
    cfg = data["config"]
    client: HikGatewayClient = data["client"]
    coordinator: HikCoordinator = data["coordinator"]
    entities = [HikCamera(coordinator, client, cfg, ch) for ch in cfg.get("channels", [])]
    async_add_entities(entities)


class HikCamera(Camera):
    _attr_has_entity_name = False
    _attr_supported_features = CameraEntityFeature.STREAM

    def __init__(self, coordinator: HikCoordinator, client: HikGatewayClient, cfg: dict, channel: dict) -> None:
        super().__init__()
        self.coordinator = coordinator
        self._client = client
        self._cfg = cfg
        self._channel = channel
        self._channel_id = int(channel["id"])
        self._stream_no = 1 if cfg.get("stream_type") == "main" else 2
        self._attr_unique_id = f"{coordinator.entry_id}_channel_{self._channel_id}"
        self._attr_name = channel.get("name") or f"Канал {self._channel_id}"
        self._attr_brand = "Hikvision"
        self._attr_model = channel.get("model") or "Hikvision DVR"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, f"{coordinator.entry_id}_{self._channel_id}")},
            name=self._attr_name,
            manufacturer="Hikvision",
            model=self._attr_model,
            serial_number=channel.get("serial") or None,
        )
        self._image_cache: bytes | None = None
        self._image_ts = 0.0
        self._image_lock = None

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
        data = await self._client.async_grab_snapshot(
            self._channel_id, 2, width, height,
        )
        if not data:
            data = await self._client.async_grab_snapshot(
                self._channel_id, self._stream_no, width, height,
            )
        if data:
            self._image_cache = data
            self._image_ts = now
        return data

    @property
    def extra_state_attributes(self) -> dict:
        return {
            "integration": DOMAIN,
            "channel": self._channel_id,
            "stream_type": self._cfg.get("stream_type", "main"),
            "model": self._channel.get("model") or None,
        }
