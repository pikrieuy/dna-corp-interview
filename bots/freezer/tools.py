"""DNA Freezer tools — registered into core.tools.ToolRegistry.

- get_catalog()
- create_quote(customer, units, duration) → quote ID + PDF
- check_contract(customer_id)
- schedule_delivery(quote_id, date)
"""

from __future__ import annotations

from typing import Any

from core.tools import ToolRegistry


def build_registry() -> ToolRegistry:
    reg = ToolRegistry()
    reg.register("get_catalog", _get_catalog)
    reg.register("create_quote", _create_quote)
    reg.register("check_contract", _check_contract)
    reg.register("schedule_delivery", _schedule_delivery)
    return reg


def _get_catalog(_args: dict[str, Any]) -> dict[str, Any]:
    """List freezer types + harga."""
    # TODO: query Supabase freezer_units
    return {
        "units": [
            {"type": "chiller", "capacity": "200L", "daily_rate": 25000, "monthly_rate": 600000},
            {"type": "freezer", "capacity": "500L", "daily_rate": 40000, "monthly_rate": 1000000},
        ]
    }


def _create_quote(args: dict[str, Any]) -> dict[str, Any]:
    """Create quote → quote ID + PDF (GWS fire-and-forget)."""
    # TODO: insert Supabase quotes row, trigger PDF gen + GWS sync
    return {
        "quote_id": "Q-PENDING",
        "customer": args.get("customer"),
        "units": args.get("units"),
        "duration": args.get("duration"),
        "total": None,
        "pdf_url": None,
    }


def _check_contract(args: dict[str, Any]) -> dict[str, Any]:
    """Status kontrak by customer_id."""
    # TODO: query Supabase contracts
    return {"customer_id": args.get("customer_id"), "status": "unknown"}


def _schedule_delivery(args: dict[str, Any]) -> dict[str, Any]:
    """Book delivery for a quote."""
    # TODO: insert Supabase deliveries row
    return {"quote_id": args.get("quote_id"), "date": args.get("date"), "status": "pending"}