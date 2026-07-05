"""B2B tools registry — base interface shared by freezer + academy bots.

Each bot registers its own tool map in bots/<bot>/tools.py. The AI layer
calls tool by name; the registry dispatches and returns JSON-serializable
output that is fed back into the next AI round.
"""

from __future__ import annotations

import logging
from typing import Any, Callable

log = logging.getLogger(__name__)

ToolFn = Callable[[dict[str, Any]], dict[str, Any]]


class ToolRegistry:
    def __init__(self) -> None:
        self._tools: dict[str, ToolFn] = {}

    def register(self, name: str, fn: ToolFn) -> None:
        if name in self._tools:
            log.warning("overwriting tool %s", name)
        self._tools[name] = fn

    def names(self) -> list[str]:
        return list(self._tools)

    def call(self, name: str, args: dict[str, Any]) -> dict[str, Any]:
        fn = self._tools.get(name)
        if fn is None:
            return {"error": f"unknown tool: {name}"}
        try:
            return fn(args)
        except Exception as exc:  # noqa: BLE001 — surface to AI, not crash bot
            log.exception("tool %s failed", name)
            return {"error": "tool_failed", "tool": name, "detail": str(exc)}