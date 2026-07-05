"""Flow stage progression tests."""

from __future__ import annotations

from bots.freezer.flows import FLOW as FREEZER_FLOW
from bots.academy.flows import FLOW as ACADEMY_FLOW


def test_freezer_flow_order():
    assert FREEZER_FLOW[0] == "new"
    assert FREEZER_FLOW[-1] == "done"
    assert "quote" in FREEZER_FLOW
    assert "contract" in FREEZER_FLOW
    assert "payment" in FREEZER_FLOW
    assert "delivery" in FREEZER_FLOW


def test_academy_flow_order():
    assert ACADEMY_FLOW[0] == "new"
    assert ACADEMY_FLOW[-1] == "done"
    assert "register" in ACADEMY_FLOW
    assert "certificate" in ACADEMY_FLOW


def test_freezer_next_stage():
    from bots.freezer.flows import next_stage

    assert next_stage("new") == "catalog"
    assert next_stage("quote") == "contract"
    assert next_stage("done") == "done"
    assert next_stage("bogus") == "new"