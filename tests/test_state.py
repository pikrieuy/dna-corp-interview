"""Smoke tests for state store + tool registry wiring."""

from __future__ import annotations

from core.state import StateStore
from core.tools import ToolRegistry


def test_state_store_basic():
    store = StateStore()
    conv = store.get("62811", "freezer")
    assert conv.wa_number == "62811"
    assert conv.bot_type == "freezer"
    assert conv.stage == "new"

    store.set_stage("62811", "freezer", "quote", {"units": 1})
    conv = store.get("62811", "freezer")
    assert conv.stage == "quote"
    assert conv.data["units"] == 1


def test_tool_registry_unknown():
    reg = ToolRegistry()
    out = reg.call("nope", {})
    assert out["error"].startswith("unknown tool")


def test_tool_registry_error_isolated():
    reg = ToolRegistry()

    def boom(_args):
        raise ValueError("kaboom")

    reg.register("boom", boom)
    out = reg.call("boom", {})
    assert out["error"] == "tool_failed"
    assert out["tool"] == "boom"


def test_freezer_tools_register():
    from bots.freezer.tools import build_registry

    reg = build_registry()
    assert set(reg.names()) == {"get_catalog", "create_quote", "check_contract", "schedule_delivery"}


def test_academy_tools_register():
    from bots.academy.tools import build_registry

    reg = build_registry()
    assert set(reg.names()) == {"list_courses", "check_schedule", "register_participant", "get_certificate"}