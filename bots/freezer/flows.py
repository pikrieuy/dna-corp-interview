"""DNA Freezer flow stages: quote → contract → payment → delivery.

Stage transitions driven by AI intent + tool_calls output.
"""

from __future__ import annotations

# Stage constants (keep stable — persisted in conversation state)
STAGE_NEW = "new"
STAGE_CATALOG = "catalog"
STAGE_QUOTE = "quote"
STAGE_CONTRACT = "contract"
STAGE_PAYMENT = "payment"
STAGE_DELIVERY = "delivery"
STAGE_DONE = "done"

FLOW = [STAGE_NEW, STAGE_CATALOG, STAGE_QUOTE, STAGE_CONTRACT, STAGE_PAYMENT, STAGE_DELIVERY, STAGE_DONE]


def next_stage(current: str) -> str:
    """Return the next stage in the freezer rental flow."""
    if current not in FLOW:
        return STAGE_NEW
    idx = FLOW.index(current)
    return FLOW[min(idx + 1, len(FLOW) - 1)]