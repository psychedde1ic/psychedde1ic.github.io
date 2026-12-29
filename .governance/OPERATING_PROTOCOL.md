# Multi-agent operating protocol — candidate

Before edits, record task ID, agent identity, exact base commit, branch, allowed paths, acceptance criteria, risk class and lease expiry in an approved shared coordination store. Until such a store is qualified, coordinate with the owner and do not assume an exclusive lease. Use separate worktrees. Never take over an expired lease without checking remote changes and obtaining a new claim. Stop on overlapping paths, uncertain ownership or changed authority. Renew before expiry; publish handover and release on completion.

## Evidence and reconciliation

Record exact tested commit, commands, exit codes, skipped tests, artifact digests, limitations and independent reviewer identity. Distinguish exact, equivalent, superseded, partial, conflict, rejected and unverified changes. Do not close historical work on filename similarity. Require exact revision approval for protected merges. A digest alone does not establish signer identity or authorization.

## Agent adapters

All providers must read AGENTS.md and FOUNDATION.md plus policy.json. Provider-specific files may point to these sources but must not weaken existing instructions. Treat instructions as advisory until independent enforcement is qualified. Do not assume a provider automatically discovers a file.

## Local checks

Run from repository root: `python .governance/validate.py` and `python -m unittest discover -s .governance`. Record actual results. These checks do not prove branch protection, identity, lease exclusivity, policy provenance or authorization. No automatic merge or production action.
