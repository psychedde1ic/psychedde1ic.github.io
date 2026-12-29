# Provider instruction integration — candidate

Canonical entry: root AGENTS.md plus .governance/FOUNDATION.md, policy.json and OPERATING_PROTOCOL.md. Before installing adapters inspect existing files and preserve stronger controls.

| Client | Candidate entry point |
|---|---|
| Codex | AGENTS.md |
| Claude Code | CLAUDE.md |
| Gemini CLI | GEMINI.md |
| GitHub Copilot | .github/copilot-instructions.md |
| Cursor | .cursor/rules/ |

Confirm discovery behavior for the installed client version. Adapter content should direct the agent to the canonical entry and require reading it before work. Never embed credentials or grant authority. Do not overwrite existing provider files without semantic reconciliation. Record adapter hashes and canonical release identity once a trusted release exists. Test discovery in each actual client; this mapping is not proof of integration.
