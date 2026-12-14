"""Tenant-isolated concierge policy retrieval and approval-first execution."""
from dataclasses import dataclass
from enum import Enum
import re

class Decision(str, Enum):
    ANSWER = "answer"
    REVIEW = "human_review"
    ABSTAIN = "abstain"

@dataclass(frozen=True)
class Policy:
    tenant_id: str
    policy_id: str
    text: str
    active: bool = True

@dataclass(frozen=True)
class Reply:
    decision: Decision
    answer: str
    citations: tuple[str, ...]

SENSITIVE_ACTIONS = frozenset(("cancel", "refund", "charge", "book", "unlock", "change"))
def _words(text: str) -> set[str]:
    return set(re.findall(r"[\w]+", text.casefold(), flags=re.UNICODE))

def respond(tenant_id: str, question: str, policies: tuple[Policy, ...]) -> Reply:
    if not tenant_id.strip() or not question.strip() or len(question) > 2000:
        raise ValueError("Invalid tenant or question")
    words = _words(question)
    if words & SENSITIVE_ACTIONS:
        return Reply(Decision.REVIEW, "An authorized staff member must approve this request.", ())
    matched = sorted(
        ((len(words & _words(p.text)), p) for p in policies
         if p.tenant_id == tenant_id and p.active),
        key=lambda row: (-row[0], row[1].policy_id))
    if not matched or matched[0][0] == 0:
        return Reply(Decision.ABSTAIN, "I don't have a verified property policy for that request.", ())
    policy = matched[0][1]
    return Reply(Decision.ANSWER, policy.text, (policy.policy_id,))
