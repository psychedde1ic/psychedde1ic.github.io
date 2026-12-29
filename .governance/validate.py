"""Validate candidate governance configuration; never grant authority."""
import json
from pathlib import Path
import sys

REPOSITORY = "psychedde1ic.github.io"
ROOT = Path(__file__).resolve().parent
APPROVALS = {"protected_merge", "production_change", "credential_change",
             "destructive_action", "financial_execution", "new_expenditure",
             "policy_exception"}
EVIDENCE = {"task_id", "base_revision", "tested_revision", "commands",
            "exit_statuses", "limitations"}

def unique_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError("duplicate key: " + key)
        result[key] = value
    return result

def validate(policy, repository):
    if not isinstance(policy, dict):
        raise ValueError("policy must be an object")
    expected = {
        "schema_version": 1, "policy_version": "0.1.0-candidate",
        "repository": repository, "status": "advisory",
        "default_authority": "deny", "enforcement": "not_qualified",
        "independent_review_required": True, "open_source_first": True,
    }
    for key, value in expected.items():
        actual = policy.get(key)
        if type(actual) is not type(value) or actual != value:
            raise ValueError("invalid " + key)
    for key, values in {
        "controls": {"GOV-%02d" % i for i in range(1, 11)},
        "approval_required": APPROVALS, "evidence_required": EVIDENCE,
    }.items():
        actual = policy.get(key)
        if (not isinstance(actual, list)
                or not all(isinstance(x, str) for x in actual)
                or len(actual) != len(values) or set(actual) != values):
            raise ValueError("invalid " + key)
    risks = policy.get("risk_levels")
    if risks != {"R0": "read-only", "R1": "low-risk documentation",
                 "R2": "feature engineering", "R3": "sensitive changes",
                 "R4": "protected merge or production",
                 "R5": "critical or financial execution"}:
        raise ValueError("invalid risk levels")
    if set(policy) != set(expected) | {"controls", "approval_required",
                                      "evidence_required", "risk_levels"}:
        raise ValueError("unknown or missing policy keys")

def main():
    try:
        policy = json.loads((ROOT / "policy.json").read_text(encoding="utf-8"),
                            object_pairs_hook=unique_object)
        validate(policy, REPOSITORY)
    except (OSError, ValueError, TypeError) as exc:
        print("Governance validation failed:", exc, file=sys.stderr)
        return 1
    print("Candidate policy structure valid; no authority granted.")
    return 0

if __name__ == "__main__":
    sys.exit(main())
