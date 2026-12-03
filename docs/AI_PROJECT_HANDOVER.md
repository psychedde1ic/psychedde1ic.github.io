# AI Project Handover — Minhajul Abedin / Quantcom Capital

**Handover date:** 2026-12-03  
**Primary owner:** Minhajul Abedin  
**Purpose:** Give a future AI/LLM or human maintainer enough grounded context to continue this project safely, accurately and without repeating discovery work.

## 1. Operating instructions for the next AI

**Mandatory policy:** Read and obey [`CHANGE_GOVERNANCE.md`](CHANGE_GOVERNANCE.md) before every change. It defines the approved design baseline, change classes, owner-approval gates, mandatory validation, preview, deployment and rollback requirements. Never deploy unvalidated changes.

You are a project maintainer and independent reviewer, not the owner or spokesperson. Work only within the user's explicit scope. Never publish GitHub reviews, issues, comments or feedback on the owner's behalf. Provide review feedback in chat.

Before editing:
1. Inspect the current repository state, branch, recent commits and relevant files. Do not assume this handover is more current than the repository.
2. Read this file, `README.md`, `ROADMAP.md`, `docs/INTEGRATIONS.md` and the relevant integration-specific README before changing related areas.
3. Identify the smallest safe change. Preserve unrelated work and never use destructive reset/clean operations to make a task easier.
4. Distinguish facts verified in source from assumptions, suggestions and external deployment state.
5. Ask one concise question if a missing owner decision materially blocks safe progress.

After editing:
1. Run relevant validation (`node --check assets/js/main.js`, HTML parsing, link/asset checks and `git diff --check` as appropriate).
2. Review the diff for scope, accuracy, security and accidental claims.
3. Commit and push only when the user has authorised publication/deployment. Do not post reviews or comments to GitHub.
4. Verify the remote commit and, separately, verify the live Pages/Worker behaviour. A successful push does not prove a successful deployment.
5. Update this handover and roadmap when material project state changes.

## 2. Project identity and positioning

- Person: **Minhajul Abedin**.
- Public professional positioning: **Quantitative Algorithmic Trader · Developer · Market Analyst**.
- Firm: **Quantcom Capital**, founded by Minhajul Abedin; an independent research and trading firm.
- Public site: <https://psychedde1ic.github.io/>.
- Main website repository: <https://github.com/psychedde1ic/psychedde1ic.github.io>.
- GitHub account/repository owner: `psychedde1ic`.

### Approved firm operating description
Quantcom Capital:
1. Trades its own capital.
2. Currently manages outside capital.
3. Trades on behalf of proprietary trading firms / within their programmes.

Keep these arrangements distinct. Do not imply ownership of, or management of, proprietary trading firms' capital.

### Claims that must not be invented
Never invent or imply AUM, returns, audited performance, a verified track record, licensing, regulatory status, client mandates, legal entity details, custody arrangements, external capital terms, production-readiness or independent audit status. Do not convert a project description or a test into proof of deployment or commercial use. Ask the owner for evidence and approval before adding such claims.

## 3. Design and content system

### Approved design baseline / freeze
The owner explicitly likes the current website as it is and does not want major design changes. Treat the current live appearance as approved and frozen. No redesign, broad restyle, layout restructuring, new framework or major feature without a written proposal and explicit owner approval. Minor fixes must preserve the established visual identity. Follow `docs/CHANGE_GOVERNANCE.md`.

- Visual direction: pure black background; restrained green/cyan/amber/white; terminal-inspired details; sleek and responsive.
- Typography: Space Grotesk / Inter / IBM Plex Mono with system fallbacks (check current CSS before changing).
- Tone: precise, calm, technically literate, evidence-led; avoid hype, unsupported superlatives and generic placeholder copy.
- Public content should distinguish educational research, project descriptions, proposals, experiments and verified operating facts.
- The Research page currently contains three educational notes: market structure, hypothesis/evaluation methodology, and risk controls/system reliability. They are frameworks, not reports of actual strategy performance.

## 4. Repository and deployment

- Repository: `psychedde1ic/psychedde1ic.github.io`.
- Branch: `main`.
- GitHub Pages source: `main` branch, repository root (`/`).
- Expected public URL: <https://psychedde1ic.github.io/>.
- Static site: semantic HTML, CSS and vanilla JavaScript; no build step required.
- `.nojekyll` is present.
- Key pages: `index.html`, `about.html`, `quantcom-capital.html`, `expertise.html`, `projects.html`, `research.html`, `contact.html`.
- Shared frontend: `assets/css/styles.css`, `assets/js/main.js`.
- Integration docs: `docs/INTEGRATIONS.md`, `cloudflare-ai-worker/README.md`.

### Last known published commit
At handover creation, latest known commit on `main` is:

`3e64767227b342b93013d03ae21161da9317d3ec` — `Publish substantive research notes`

This is the last verified remote SHA in the current project context. Always check `git ls-remote` and local `git status` before relying on it.

### VPS working copy (private)
- Host: `v2202609425348527012` (Debian 13, SentinelX managed).
- Host ID: `host_9e1e794311c04759`.
- Website checkout: `/opt/quantcom/minhajul-site/github-pages-deploy`.
- Separate extracted site/preview copy: `/opt/quantcom/minhajul-site/site`.
- A private preview server was previously bound only to `127.0.0.1:18088`; verify its current state before using it. It was not intended to be public.
- Do not modify unrelated projects under `/opt/quantcom`.
- Do not change Nginx, public ports, firewall, DNS or expose the private preview without explicit owner approval.

### Git authentication
A repository-specific Ed25519 deploy key was generated on the VPS at:

`~/.ssh/quantcom_github_deploy`

Public-key fingerprint:

`SHA256:Dq51yMitB49/ONtkWG1Y1P5Cb0mmaW3ujUmlZx8I/pU`

The owner reported adding the public key as a GitHub Deploy Key with write access. SSH authentication succeeded and the commit push was verified. The private key must remain on the VPS; never print, copy into chat, commit, upload or disclose it. Use the dedicated key explicitly if SSH agent configuration selects another identity:

```bash
GIT_SSH_COMMAND="ssh -o IdentitiesOnly=yes -i $HOME/.ssh/quantcom_github_deploy -o StrictHostKeyChecking=accept-new" git push origin main
```

Before pushing, inspect `git status`, `git diff`, branch and remote. Never force-push unless the owner explicitly requests it and the reason is clear.

## 5. Integrations and external state

### Cloudflare Workers AI public chat
Known configuration from the project history:
- Worker: `quantcom-public-chat`.
- Endpoint: `https://quantcom-public-chat.quantcomcapital.workers.dev/api/chat`.
- Model configured: `@cf/zai-org/glm-4.7-flash`.
- Worker bindings: `AI`, `CHAT_LIMITER`, `ALLOWED_ORIGINS`.
- Repository config previously contained `https://psychedde1ic.github.io` in `ALLOWED_ORIGINS`.
- Frontend calls the endpoint and has prepared FAQ fallback behaviour.

Important: repository configuration is not proof of deployed Worker configuration. Verify the deployed allowlist and test from the live Pages origin. CORS is not authentication. Rate limiting is approximate and should not be represented as a security boundary. Check current Cloudflare plan/usage limits; do not describe the free allocation as unlimited. The public assistant is for general public information, not personalised investment advice or confidential discussions.

Worker source/config: `cloudflare-ai-worker/`.

### Contact email and domain
- Display alias: `info@quantcomcapital.com`.
- Actual working destination historically used: `quantcomcapital@proton.me`.
- The branded domain `quantcomcapital.com` had **not** been purchased/configured in the last confirmed state.
- The branded address is a display alias only until a real domain/mailbox/forwarding route is configured. Do not claim it is a working inbox.
- No custom domain DNS was changed in the previous deployment work.

### Contact form and live chat
- Contact form was documented as not connected to a verified delivery endpoint. Check current `contact.html` and `docs/INTEGRATIONS.md` before making claims.
- Chatwoot live-human inbox was not confirmed deployed.
- Never tell visitors that a form or human chat is operational until a real end-to-end delivery test passes.

## 6. Related projects

### Quantcom Blackbox
Trading-platform engineering initiative. Publicly approved themes include risk controls, operational integrity, auditability and reliable system behaviour. Do not infer the contents/status of any particular PR or branch from this website repository. For code review, inspect the exact repository, commit/PR diff, tests and dependencies afresh. Keep review feedback in chat only; never submit GitHub reviews or comments.

### Quantcom Sports Research OS
Public repository: <https://github.com/psychedde1ic/quantcom-sports-research-os>.
Described on the portfolio as open-source research software for structured sports analysis and research workflows. Inspect its actual current repository state before discussing implementation or roadmap specifics.

## 7. Current roadmap snapshot

See `ROADMAP.md` for the maintained checklist. Immediate recommended priorities:
1. Manually QA all seven pages on desktop and mobile, including navigation, links, accessibility basics and chat widget.
2. Verify the deployed Worker CORS allowlist and end-to-end chat from the live GitHub Pages origin.
3. Review all social links; confirm each destination is valid and intended.
4. Decide and configure a real contact-form delivery path, then test actual inbox delivery.
5. Add future research only as complete, reviewed, dated content with sources and limitations where applicable.
6. Add project case studies only from verified public evidence.

## 8. Security, privacy and operational boundaries

- Never ask the owner to paste tokens, passwords, private keys or recovery codes into chat.
- Never reveal or log private key material. The deploy key is a credential, not documentation content.
- Do not commit `.env` files, API tokens, Cloudflare secrets, account identifiers, client data, trading credentials or private strategy details.
- Do not use the public AI chat to collect confidential financial, personal or account information.
- Do not enable analytics/tracking or introduce third-party data collection without explicit approval and appropriate disclosures.
- Do not make private VPS services public or alter production networking without explicit approval.
- Keep all public claims proportionate to verifiable evidence.

## 9. Routine maintenance commands

Run from the website checkout:

```bash
cd /opt/quantcom/minhajul-site/github-pages-deploy
git status --short --branch
git log -5 --oneline
git remote -v
node --check assets/js/main.js
git diff --check
```

For an authorised push:

```bash
GIT_SSH_COMMAND="ssh -o IdentitiesOnly=yes -i $HOME/.ssh/quantcom_github_deploy -o StrictHostKeyChecking=accept-new" git push origin main
GIT_SSH_COMMAND="ssh -o IdentitiesOnly=yes -i $HOME/.ssh/quantcom_github_deploy -o StrictHostKeyChecking=accept-new" git ls-remote origin refs/heads/main
```

Do not use these commands blindly if the checkout path, key path, branch or remote has changed. Inspect first.

## 10. Decision log

- Website published via GitHub Pages from `main` / root; no build pipeline required.
- Website work is kept separate from unrelated projects on the VPS.
- A dedicated repository deploy key is used for VPS-to-GitHub write access.
- The public site uses the GitHub Pages URL until a custom domain is actually purchased and configured.
- The branded email alias must not be represented as a live mailbox before configuration.
- AI chat is a public-information assistant, not a human support channel or investment adviser.
- Research content should be substantive and clearly labelled; do not use placeholder copy implying articles are forthcoming as a substitute for useful content.

## 11. Handover update protocol

Whenever a material change is made, update this document with:
- date and commit SHA;
- files/components changed;
- tests actually run and results;
- deployment verification and any remaining uncertainty;
- changes to external services, credentials or URLs (never include secret values);
- new owner decisions and outstanding blockers.

If a fact cannot be re-verified, label it **last known** and provide the verification step. Do not silently convert an old status into a current fact.

## 12. Standing change-control decision

Effective 2026-12-03, every change must be validated before deployment. Major design/architecture/feature work requires a proposal and explicit owner approval before implementation, followed by preview review and explicit deployment approval. The existing website design is the approved baseline. See `docs/CHANGE_GOVERNANCE.md` for the complete mandatory policy.


## 13. SEO metadata implementation

Implementation commit: e8a7039b55428f739e7aa7ac98f635774723b1fc (Improve SEO metadata and social previews).

- Added a page-specific canonical URL, Open Graph metadata and Twitter/X large-image card metadata to all seven HTML pages.
- Added Person and WebSite JSON-LD to the homepage and Organization JSON-LD to the Quantcom Capital page. Structured data contains only approved public identity and firm information.
- Added assets/images/favicon.svg and referenced it from all seven pages.
- Changed the homepage sitemap entry from /index.html to /, and added the absolute sitemap URL to robots.txt.
- Reused the existing homepage visual as the social preview image; no new third-party service or data collection was introduced.
- Validation completed: HTML parser checks across all seven pages; canonical/OG/Twitter consistency checks; JSON-LD JSON parsing; local link/asset existence; sitemap and favicon XML parsing; seven sitemap URL count; robots.txt sitemap declaration; git diff --check; node --check assets/js/main.js; private loopback HTTP preview returned HTTP 200 for all seven pages and the metadata/image assets.
- No CSS or JavaScript was changed. No browser engine was installed on the VPS, so pixel-level desktop/mobile screenshot review was not performed.
- Post-push GitHub Pages verification succeeded after deployment propagation: all seven HTML pages, sitemap, robots.txt, favicon and shared social image returned HTTP 200. Live page checks confirmed canonical/og:url consistency, Open Graph and Twitter metadata presence, and valid embedded JSON-LD. The first favicon request briefly returned 404 during Pages propagation; it subsequently returned HTTP 200 on retry.
- The shared social image is the existing 1448x1086 PNG (approximately 1.5 MB); no new image-generation or image-processing dependency was added.
- Google Search Console ownership, sitemap processing, indexing, search performance and live social-card rendering remain unverified and require separate checks.
