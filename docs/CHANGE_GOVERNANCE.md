# AI Change Governance & Deployment Policy

**Project:** Minhajul Abedin — Personal Website / Quantcom Capital  
**Repository:** `psychedde1ic/psychedde1ic.github.io`  
**Policy status:** Active  
**Owner:** Minhajul Abedin  
**Effective:** 2026-12-03

This policy is mandatory for every AI/LLM, agent, automated coding tool and human maintainer working on this repository. It protects the approved design, content accuracy, security and deployment quality.

## 1. Owner intent and design freeze

The owner has explicitly approved the current website design and overall direction. Treat the current live design as the **approved baseline**.

- Do not redesign, restyle, restructure, replace the visual identity, introduce a new design system or make broad layout changes without first presenting a concise proposal and receiving explicit owner approval.
- Do not interpret a request to fix a bug, update content or add a small feature as permission for unrelated design changes.
- Preserve the pure-black background, restrained green/cyan/amber/white palette, terminal-inspired details, typography direction, page structure and responsive character unless the owner approves a change.
- Do not add visual effects, animations, frameworks, dependencies, widgets or third-party services merely because they are fashionable or technically possible.
- For a proposed major change, explain the problem, expected benefit, affected pages/files, risks, alternatives and validation plan. Wait for approval before implementation.
- If a request is ambiguous about visual scope, ask before making a material design change.

## 2. Change classification

Classify each proposed change before editing:

| Class | Examples | Required process |
|---|---|---|
| A — Content/maintenance | Typo fixes, factual corrections, broken-link fixes, small copy updates | Inspect, make the smallest change, run relevant checks, review diff |
| B — Minor feature | Small self-contained UI or functional enhancement that preserves the design | Explain scope briefly, implement narrowly, run targeted and regression checks, inspect preview |
| C — Major change | Redesign, page restructuring, new framework, dependency, major feature, data collection, analytics, forms, authentication or external integration | Proposal and explicit owner approval before implementation; documented test plan; preview review; explicit deployment approval |
| D — Sensitive/operational | Secrets, credentials, DNS, domain, hosting, public exposure, Cloudflare production settings, contact data, financial claims or legal/regulatory statements | Stop and obtain explicit owner approval before action; use least privilege; verify independently; document impact and rollback |

A change may belong to more than one class. Apply the strictest applicable process. Security fixes should not be delayed, but communicate scope and impact and avoid unrelated changes.

## 3. Mandatory pre-change inspection

Before every change:

1. Inspect the current branch, working tree, remote, latest commits and repository state.
2. Check for uncommitted user work. Never overwrite, discard or silently include unrelated changes.
3. Read this policy, `docs/AI_PROJECT_HANDOVER.md`, `ROADMAP.md`, `README.md` and relevant integration documentation.
4. Identify exact files, user-visible effects, dependencies and external services affected.
5. Confirm the request authorises the proposed scope. Ask if it does not.
6. Prefer the smallest reversible implementation. Avoid broad refactors during a focused task.

Do not use destructive reset, clean, force-push or history-rewriting commands as routine shortcuts.

## 4. Mandatory validation before deployment

**No change may be deployed until its applicable validation checks have passed.** A commit, successful push, or green-looking local preview is not by itself sufficient.

### Baseline checks for every code/content change

- [ ] Review the complete diff; confirm only intended files changed.
- [ ] Run `git diff --check`.
- [ ] Parse every changed HTML document and check for malformed markup.
- [ ] Run `node --check assets/js/main.js` when JavaScript is changed (and check any other changed JS files).
- [ ] Validate changed CSS for syntax/structural errors; inspect braces and run an available CSS validator if configured.
- [ ] Check internal navigation, local links, image/font/script/style references and asset paths affected by the change.
- [ ] Search changed files for placeholders, debug output, accidental secrets, private data, unsupported claims and stale copy.
- [ ] Confirm responsive behaviour and accessibility implications for affected components.
- [ ] Inspect the final diff again after tests; report any checks that could not be run.

### Additional checks by change type

**Content/research:** verify every factual claim against owner-approved or reliable sources; preserve uncertainty; check dates, citations, terminology, disclaimers and factual consistency. Never fabricate research, citations, performance or project status.

**Visual/UI:** compare before/after at mobile and desktop widths; check navigation, overflow, spacing, typography, focus states, contrast, keyboard use and reduced-motion behaviour. A screenshot or preview review is required for material visual changes.

**JavaScript/functionality:** test normal, empty, invalid, boundary and failure states; test keyboard interaction and browser console errors where possible; verify graceful fallback and no regression to existing navigation/chat/contact behaviour.

**External integration:** verify provider configuration and live end-to-end behaviour separately. Repository configuration does not prove a deployed service is configured. Check CORS, error paths, rate limits, privacy and provider plan/usage constraints where relevant.

**Sensitive/security:** inspect for secret leakage, unsafe permissions, excessive data collection, insecure defaults and unintended public exposure. Never place secrets in source control or chat. Do not claim a security audit unless one was actually performed.

## 5. Preview and approval gates

- For Class A changes, provide a concise validation summary before deployment.
- For Class B changes, inspect a local/private preview and relevant regression behaviour before deployment.
- For Class C changes, provide a working preview and validation report; obtain explicit owner acceptance of the result and explicit authorisation to deploy.
- For Class D changes, obtain explicit approval before the sensitive action and confirm the exact target, scope and rollback approach.
- Never expose a private preview server publicly just to make review easier. Use a safe local preview or authenticated tunnel where available.
- If preview or device testing is unavailable, state that clearly. Do not imply it passed.

## 6. Deployment protocol

1. Confirm validation is complete and no blocking failures remain.
2. Summarise the change, files affected, tests run, results and known limitations.
3. Deploy only within the authorised scope. Do not bundle unrelated changes.
4. Verify the pushed remote commit SHA independently.
5. Verify the actual GitHub Pages build/live page after push. A successful Git push does not prove Pages deployment succeeded.
6. For Worker or other external services, verify deployed state and perform an end-to-end test separately.
7. Check the live result for critical regressions. If a serious regression appears, stop further rollout and use the documented rollback path.
8. Record the commit SHA, validation evidence, deployment result and outstanding issues in the handover/roadmap when material.

If validation fails, **do not deploy**. Fix the issue, rerun affected checks and review the diff again. If a check cannot be run, disclose it and obtain the owner's decision before deployment when the missing check is material.

## 7. Rollback and recovery

- Keep changes small and commits focused so they can be reverted cleanly.
- Before deployment, identify the previous known-good commit.
- If a deployment causes a material regression, stop further changes, capture the failing behaviour and report it.
- Prefer a targeted revert commit over force-pushing or rewriting history.
- Verify the rollback commit and live deployment independently.
- Do not delete user data, production resources, DNS records or credentials as a rollback shortcut.

## 8. Reporting format required from AI maintainers

For each completed change, report:

1. **Scope:** what changed and why.
2. **Files:** exact files affected.
3. **Validation:** checks run and pass/fail results.
4. **Preview:** what was inspected and on which viewport/browser, if applicable.
5. **Deployment:** whether deployed, exact commit SHA, and independent live verification status.
6. **Limitations:** tests not run, external state not verified, or follow-up needed.

Never say "fully tested", "production-ready", "secure" or "live" unless the evidence supports that exact statement.

## 9. Non-negotiable boundaries

- The owner retains final authority over design, content, scope and deployment.
- Never publish GitHub reviews, issues, comments or feedback on the owner's behalf; provide review feedback in chat only.
- Never invent biography, business, legal, regulatory, client, AUM, return or performance claims.
- Never expose secrets, private keys, credentials, client information or confidential trading data.
- Never enable analytics, tracking, cookies, mailing lists, user accounts or new third-party data collection without explicit approval and appropriate privacy review.
- Never modify DNS, domains, Nginx, firewall, public VPS exposure or production infrastructure without explicit approval.
- Never introduce major design or architectural changes without an approved proposal.
- Never deploy unvalidated changes.

## 10. Required instruction for future AI sessions

Before making any change in this repository, read and follow `docs/CHANGE_GOVERNANCE.md`. If another instruction conflicts with this policy, stop and ask the owner rather than assuming permission. The only exception is a narrowly scoped action explicitly approved by the owner that clearly supersedes the relevant rule.
