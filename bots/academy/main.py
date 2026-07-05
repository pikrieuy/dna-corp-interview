"""DNA Academy bot entry point.

Run: uvicorn bots.academy.main:app --port 8002
systemd: dna-academy.service
"""

from __future__ import annotations

import logging
from pathlib import Path

from fastapi import FastAPI

from core.wa_client import WAClient

log = logging.getLogger("dna.academy")
app = FastAPI(title="DNA Academy Bot", version="0.1.0")

REPO_ROOT = Path(__file__).resolve().parents[2]
SESSIONS = REPO_ROOT / "wa_sessions"

wa = WAClient(bot_type="academy", sessions_dir=SESSIONS)


@app.on_event("startup")
async def _startup() -> None:
    logging.basicConfig(level=logging.INFO)
    await wa.start()
    log.info("DNA Academy bot started")


@app.on_event("shutdown")
async def _shutdown() -> None:
    await wa.stop()


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok", "bot": "academy"}


@app.post("/webhook")
async def webhook(payload: dict) -> dict:
    """Incoming WA message webhook from Baileys bridge."""
    # TODO: route to ai.py → tools → reply
    log.info("webhook payload: %s", payload)
    return {"status": "received"}