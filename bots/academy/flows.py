"""DNA Academy flow stages: course → schedule → register → certificate."""

from __future__ import annotations

STAGE_NEW = "new"
STAGE_COURSES = "courses"
STAGE_SCHEDULE = "schedule"
STAGE_REGISTER = "register"
STAGE_CERTIFICATE = "certificate"
STAGE_DONE = "done"

FLOW = [STAGE_NEW, STAGE_COURSES, STAGE_SCHEDULE, STAGE_REGISTER, STAGE_CERTIFICATE, STAGE_DONE]


def next_stage(current: str) -> str:
    if current not in FLOW:
        return STAGE_NEW
    idx = FLOW.index(current)
    return FLOW[min(idx + 1, len(FLOW) - 1)]