"""DNA Academy tools:

- list_courses()
- check_schedule(course_id)
- register_participant(course, name, company)
- get_certificate(participant_id)
"""

from __future__ import annotations

from typing import Any

from core.tools import ToolRegistry


def build_registry() -> ToolRegistry:
    reg = ToolRegistry()
    reg.register("list_courses", _list_courses)
    reg.register("check_schedule", _check_schedule)
    reg.register("register_participant", _register_participant)
    reg.register("get_certificate", _get_certificate)
    return reg


def _list_courses(_args: dict[str, Any]) -> dict[str, Any]:
    # TODO: query Supabase courses
    return {
        "courses": [
            {"id": "C01", "name": "Freezer Maintenance Basic", "duration_days": 2, "price": 1500000},
            {"id": "C02", "name": "Chiller Ops Pro", "duration_days": 3, "price": 2500000},
        ]
    }


def _check_schedule(args: dict[str, Any]) -> dict[str, Any]:
    # TODO: query Supabase schedules
    return {"course_id": args.get("course_id"), "schedules": []}


def _register_participant(args: dict[str, Any]) -> dict[str, Any]:
    # TODO: insert Supabase registrations
    return {
        "registration_id": "R-PENDING",
        "course": args.get("course"),
        "participant_name": args.get("name"),
        "company": args.get("company"),
        "status": "pending",
    }


def _get_certificate(args: dict[str, Any]) -> dict[str, Any]:
    # TODO: query certificates + fire-and-forget GWS sync
    return {"participant_id": args.get("participant_id"), "certificate_url": None}