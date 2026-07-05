"""Supabase client wrapper.

Shared tables (see CLAUDE.md schema):
- customers
Freezer:
- freezer_units, quotes, contracts, deliveries
Academy:
- courses, schedules, registrations, certificates

Use service-role key server-side only. Row Level Security enforced in Supabase.
"""

from __future__ import annotations

import os
from typing import Any


class DB:
    """Supabase client. Lazy-initialized per bot process."""

    def __init__(self) -> None:
        self.url = os.environ.get("SUPABASE_URL")
        self.service_key = os.environ.get("SUPABASE_SERVICE_ROLE_KEY")
        if not self.url or not self.service_key:
            raise RuntimeError("SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY required")
        self._client: Any = None

    @property
    def client(self) -> Any:
        if self._client is None:
            from supabase import create_client  # local import — heavy

            self._client = create_client(self.url, self.service_key)
        return self._client

    # --- shared ---
    async def upsert_customer(self, wa_number: str, name: str, company: str, type_: str) -> dict[str, Any]:
        # TODO: implement upsert keyed on wa_number
        raise NotImplementedError

    async def get_customer(self, wa_number: str) -> dict[str, Any] | None:
        raise NotImplementedError