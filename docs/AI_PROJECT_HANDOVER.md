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

`80cdaa23db6ad85f892d7c7dfb6421fc7170a704` — `Keep handover aligned with latest roadmap decisions` (last verified handover commit before the final timeout-scope correction).

Subsequent commits refine the AI timeout and roadmap wording: `3826e1f875c175e5775ec1fa36e5aaf7ba497eef` and `061c5845ed3cea931683c556138eb5489026ca7a7`. This handover follow-up creates a subsequent commit; re-read `main` / `git ls-remote` before relying on a SHA or making further changes.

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
Verified deployment state as of 2026-12-03:
- Worker: `quantcom-public-chat`.
- Endpoint: `https://quantcom-public-chat.quantcomcapital.workers.dev/api/chat`.
- Model configured: `@cf/zai-org/glm-4.7-flash`.
- Live bindings read back from Cloudflare after deployment: `AI`, `CHAT_LIMITER` (10 requests / 60 seconds / location), and `ALLOWED_ORIGINS=https://psychedde1ic.github.io`.
- Worker deployment ID returned by Cloudflare: `adbacff8b99247e19e2b34748530b984`.
- Repository `wrangler.jsonc` and deployed allowlist are now aligned to the actual GitHub Pages origin. No custom-domain origin was added.
- Worker source now enforces a 12,000-byte streamed request-body cap, including bodies without a reliable `Content-Length`.
- Frontend now aborts a pending AI request after 15 seconds and uses the prepared FAQ fallback on failure.

**End-to-end status: NOT VERIFIED / currently failing in the browser test.** A live browser interaction submitted a general firm-overview question but displayed the prepared FAQ fallback with the message that the AI assistant was temporarily unavailable. The root cause was not isolated. Attempts to probe the Worker with direct HTTP from the available external test environments were blocked by Cloudflare/network error responses (1010/1042), which are not evidence of the Worker's own HTTP status. Do not report the AI chat as working end-to-end until a valid-origin preflight and successful non-fallback answer are confirmed.

CORS is not authentication. Rate limiting is approximate and local to Cloudflare locations, not a strict global quota. Do not describe the free allocation as unlimited. The public assistant is for general public information, not personalised investment advice or confidential discussions.

Worker source/config: `cloudflare-ai-worker/`.

### Contact email and domain
- The owner explicitly confirmed that the current direct email route works correctly. Treat this as owner-verified and do not question, change or reconfigure it without a new request.
- The visible contact label is `info@quantcomcapital.com`; its link currently opens the owner's working contact destination. Do not infer or document DNS/mail-forwarding internals unless independently verified.
- No custom-domain DNS change was made as part of this reliability work.

### Contact form, WhatsApp and human chat
- The owner explicitly confirmed that the existing WhatsApp route works correctly. Do not change or question its destination without a new request.
- The separate contact form remains inactive: its `data-form-endpoint` is empty, it sends/stores nothing, and its status text directs visitors to the direct contact link. No Formspree endpoint has been supplied or tested.
- Chatwoot live-human inbox is not confirmed deployed; there is no verified human handoff.

## 6. Related projects

### Quantcom Blackbox
Trading-platform engineering initiative. Publicly approved themes include risk controls, operational integrity, auditability and reliable system behaviour. Do not infer the contents/status of any particular PR or branch from this website repository. For code review, inspect the exact repository, commit/PR diff, tests and dependencies afresh. Keep review feedback in chat only; never submit GitHub reviews or comments.

### Quantcom Sports Research OS
Public repository: <https://github.com/psychedde1ic/quantcom-sports-research-os>.
Described on the portfolio as open-source research software for structured sports analysis and research workflows. Inspect its actual current repository state before discussing implementation or roadmap specifics.

## 7. Current roadmap snapshot

See `ROADMAP.md` for the maintained checklist. Immediate recommended priorities:
1. Diagnose and resolve the remaining AI chat request failure; confirm successful preflight and a live AI answer from the GitHub Pages origin.
2. Complete desktop/mobile browser QA across all seven pages, including responsive overflow, keyboard navigation, focus, accessibility and chat interactions.
3. Review social links and destinations; do not alter owner-confirmed email or WhatsApp routes.
4. Keep the contact form explicitly inactive until the owner supplies and approves a provider endpoint and privacy handling; then test actual inbox delivery.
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


## 14. Reliability audit and remediation record — 2026-12-03

Owner authorised the reliability recommendations and the narrowly scoped Cloudflare production configuration correction.

### Changes committed to the website repository
- `assets/js/main.js`: corrected the stale contact-form comment (an empty endpoint does not open an email client) and added a 15-second abort timeout to AI fetches. The prepared FAQ fallback remains the failure path.
- `cloudflare-ai-worker/src/index.js`: replaced unbounded `request.text()` buffering with a streamed 12,000-byte request-body limit; rejects oversized declared lengths early and cancels a stream that exceeds the cap.
- `cloudflare-ai-worker/README.md` and `docs/INTEGRATIONS.md`: reconciled deployed identity, request limits, form status, owner-confirmed direct routes, and the absence of a human Chatwoot inbox.
- `ROADMAP.md`: records what was completed and what remains blocked.

### Cloudflare production configuration
- Deployed the updated Worker module through the Cloudflare API.
- Read back the live settings and confirmed the `AI` and `CHAT_LIMITER` bindings remained present and the live `ALLOWED_ORIGINS` value is exactly `https://psychedde1ic.github.io`.
- Deployment ID: `adbacff8b99247e19e2b34748530b984`.
- No other origin, domain, DNS, route, secret, billing or rate-limit setting was changed.

### Validation and outstanding issue
- Live browser interaction opened the public contact page, opened the AI chat and submitted a general firm-overview question. The widget rendered and returned its prepared FAQ fallback, not a live AI answer. This confirms the fallback path but means end-to-end AI success remains unverified and needs diagnosis.
- Direct HTTP probes from the available test environments were blocked by Cloudflare/network responses 1010/1042; those responses cannot be attributed to Worker application logic.
- Local validation on the VPS passed `node --check` for both updated `assets/js/main.js` and `cloudflare-ai-worker/src/index.js`.
- Local Worker-handler tests with mocked AI/rate-limit bindings passed: approved-origin preflight 204, valid request 200, unapproved origin 403 and oversized body 413. These are isolated handler tests and do not prove the live Cloudflare AI provider is responding.
- The browser automation runtime lacked Playwright for scripted viewport/console testing. Browser interaction was limited to the public contact page and chat UI; complete responsive, keyboard and accessibility QA remains open.
- Contact form was not submitted; its inactive status was verified from the live page. No contact routes were changed.
- No GitHub review, issue or comment was posted.

### Relevant repository commits in this remediation sequence
- `505af80150dcd4dc99052c6cc31e786f74ecb66f` — bound public chat request-body reads.
- `5c3ebc757dad18150b8930be6ed7dcc5e7ca4c51` — add timeout and correct contact form fallback comment.
- `3826e1f875c175e5775ec1fa36e5aaf7ba497eef` — keep the AI timeout active through response-body parsing.
- `df9518b9c71da54dd009060f9b9e4b5840840c18` — document public chat limits and verification steps.
- `15df4ffaf42fea1cc6239ed7954cea69fa928588` — reconcile contact and AI integration documentation.
- `7d402ce26b79886918e30307e5dd1b14cabe97c6` — update roadmap with verified integration audit status.
- `4260b36b069c6376569e86afa8783ec4d2ddb721` — record reliability remediation validation results.
- `8253e36d72ef57454ce81b44703c77c02e9e09d4` — record owner-confirmed working contact routes.
- `061c5845ed3cea931683c556138eb5489026ca7a7` — clarify that the timeout covers response-body parsing.
- The present handover follow-up is committed separately; verify the final remote `main` SHA before future work.
