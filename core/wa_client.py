"""Baileys WhatsApp client wrapper.

1 instance per bot (freezer + academy). Spawned via Node.js subprocess
from FastAPI entry points. Reuse pattern from Life Tracker wa_bridge.js.

TODO:
- Implement Node.js bridge (wa_bridge.js) that exposes HTTP/WS API.
- Auth file persistence under wa_sessions/<bot>_auth/.
- Send text, media, buttons.
- Incoming message webhook → FastAPI queue.
"""

from __future__ import annotations

import asyncio
import json
from pathlib import Path
from typing import Any


class WAClient:
    """Thin async wrapper around the Node.js Baileys bridge.

    The bridge is a subprocess that holds the Baileys socket and exposes
    a small HTTP API so Python can send messages without crossing the
    Node/Python boundary on every call.
    """

    def __init__(self, bot_type: str, sessions_dir: Path) -> None:
        if bot_type not in {"freezer", "academy"}:
            raise ValueError(f"unknown bot_type: {bot_type}")
        self.bot_type = bot_type
        self.auth_dir = sessions_dir / f"{bot_type}_auth"
        self.auth_dir.mkdir(parents=True, exist_ok=True)
        self._bridge_proc: Any = None

    async def start(self) -> None:
        """Spawn the Node.js bridge subprocess."""
        # TODO: implement — see bots/<bot>/main.py wiring
        raise NotImplementedError

    async def stop(self) -> None:
        if self._bridge_proc is not None:
            self._bridge_proc.terminate()
            self._bridge_proc = None

    async def send_text(self, wa_number: str, text: str) -> dict[str, Any]:
        """Send a plain text message. Returns bridge response payload."""
        # TODO: POST to bridge /send/text
        return {"to": wa_number, "text": text, "status": "pending"}

    async def send_document(self, wa_number: str, file_path: Path, caption: str = "") -> dict[str, Any]:
        """Send a PDF/document attachment (invoice, contract, certificate)."""
        return {"to": wa_number, "file": str(file_path), "caption": caption, "status": "pending"}