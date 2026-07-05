"""DeepSeek AI — single-call intent + reply + tool_calls.

Pattern (teruji di Life Tracker ai_parser.py):
1. Build messages: system prompt (per bot_type) + conversation history.
2. Single DeepSeek call → returns JSON {intent, reply, tool_calls}.
3. If tool_calls present → execute tools (max 2 rounds) → re-call AI → reply.
4. Return final reply to WA client.

DeepSeek V4 Pro reached via opencode.go proxy.
"""

from __future__ import annotations

import json
from typing import Any, Protocol


class ToolRegistry(Protocol):
    def call(self, name: str, args: dict[str, Any]) -> dict[str, Any]: ...


async def ai_respond(
    bot_type: str,
    system_prompt: str,
    history: list[dict[str, str]],
    user_message: str,
    tools: ToolRegistry,
    *,
    max_rounds: int = 2,
) -> dict[str, Any]:
    """Single-call DeepSeek with multi-step tool use.

    Returns {"reply": str, "tool_calls": list, "intent": str}.
    """
    # TODO: wire opencode.go / DeepSeek client here
    raise NotImplementedError


def parse_ai_response(raw: str) -> dict[str, Any]:
    """Parse nested-JSON DeepSeek response (Life Tracker pattern).

    Handles cases where the model wraps JSON in prose or markdown fences.
    """
    # TODO: port nested JSON parser from ai_parser.py
    try:
        return json.loads(raw)
    except json.JSONDecodeError:
        return {"raw": raw, "reply": raw, "tool_calls": [], "intent": "unknown"}