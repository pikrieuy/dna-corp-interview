"""Conversation state machine — per-wa_number state.

Lightweight in-memory store for MVP (Supabase persistence TODO).
Tracks conversation stage for multi-step flows:
- Freezer: catalog → quote → contract → payment → delivery
- Academy: course → schedule → register → certificate
"""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any


@dataclass
class Conversation:
    wa_number: str
    bot_type: str
    stage: str = "new"
    data: dict[str, Any] = field(default_factory=dict)


class StateStore:
    """In-memory conversation store. Replace with Supabase for production."""

    def __init__(self) -> None:
        self._convs: dict[str, Conversation] = {}

    def get(self, wa_number: str, bot_type: str) -> Conversation:
        key = f"{bot_type}:{wa_number}"
        if key not in self._convs:
            self._convs[key] = Conversation(wa_number=wa_number, bot_type=bot_type)
        return self._convs[key]

    def set_stage(self, wa_number: str, bot_type: str, stage: str, data: dict[str, Any] | None = None) -> Conversation:
        conv = self.get(wa_number, bot_type)
        conv.stage = stage
        if data:
            conv.data.update(data)
        return conv