# Project Roadmap

**Owner:** Minhajul Abedin  
**Portfolio:** https://psychedde1ic.github.io/  
**Website repository:** https://github.com/psychedde1ic/psychedde1ic.github.io  
**Last updated:** 2026-12-03

This roadmap is an execution guide, not a promise of delivery dates. Items are prioritised by dependencies and readiness. Do not mark an item complete without evidence in the repository or a verified external system.

## North-star outcomes

1. Maintain an accurate, professional public profile for Minhajul Abedin and Quantcom Capital.
2. Publish useful research and technical material rather than placeholder content.
3. Present related projects accurately without implying unverified maturity, results or production status.
4. Keep public contact and AI-assistant integrations safe, tested and transparent.
5. Make the project straightforward for another maintainer or AI agent to continue.

## Status key

- **Done** — implemented and committed; live behaviour may still need separate verification.
- **Next** — recommended next work, not yet completed.
- **Blocked** — requires an external account, decision, evidence or configuration.

## Phase 1 — Public foundation

- [x] Publish multi-page personal website on GitHub Pages from `main` / repository root.
- [x] Establish black, terminal-inspired visual system with restrained green accents.
- [x] Add Home, About, Quantcom Capital, Expertise, Projects, Research and Contact pages.
- [x] Add responsive navigation, accessibility basics and shared JavaScript.
- [x] Replace Research page placeholders with three substantive educational notes.
- [x] Add static-site metadata files (`.nojekyll`, `robots.txt`, `sitemap.xml`).
- [x] Add page-specific canonical URLs, Open Graph and Twitter/X card metadata across all seven pages.
- [x] Add verified-claim-only Person, WebSite and Organization JSON-LD to the relevant pages.
- [x] Add the sitemap declaration to robots.txt and make the sitemap homepage URL consistent with the root canonical.
- [x] Add a lightweight SVG favicon without changing the approved visual design.
- [ ] Verify Google Search Console ownership, sitemap processing and indexing after publication.
- [ ] Perform manual browser QA across desktop, iOS and Android, including navigation, layout, links, keyboard use and chat widget.
- [x] Owner confirmed the current direct email and WhatsApp routes work; preserve both destinations unless asked to change them.
- [ ] Review the remaining public social/profile links and confirm each destination is valid and intended.

## Phase 2 — Content and evidence

- [x] Publish introductory research notes on market structure, strategy evaluation and trading-system risk controls.
- [ ] Add dated research articles only when there is a complete, reviewed article to publish.
- [ ] Add sources, methodology, assumptions, limitations and publication/update dates to substantive research where relevant.
- [ ] Add project case studies with problem, scope, architecture, decisions, tests and verifiable outcomes.
- [ ] Add public screenshots or diagrams only when they accurately represent the actual systems and are safe to disclose.
- [ ] Review biography, firm descriptions and project statements for accuracy before each major content release.

## Phase 3 — Contact and public assistant

- [x] Add a site-wide public-information AI chat interface.
- [x] Add a Cloudflare Worker integration in the repository and document its endpoint/configuration.
- [x] Align the deployed Worker `ALLOWED_ORIGINS` binding with the actual GitHub Pages origin `https://psychedde1ic.github.io`; the live Cloudflare settings were read back and confirmed after deployment.
- [ ] Verify a successful HTTP preflight and AI chat response from the published site. A live browser test currently reaches the prepared FAQ fallback, so end-to-end AI success is not yet established.
- [ ] Complete the remaining Worker negative-path checks: unapproved origin, malformed/oversized input, invalid message schema, rate limiting and provider-failure handling.
- [ ] Confirm Cloudflare usage limits, billing/plan constraints and monitoring ownership.
- [ ] Configure a real contact-form delivery endpoint only after the destination, privacy notice and spam protection are confirmed.
- [ ] Test actual delivery to the intended inbox; do not infer delivery from a successful front-end submission.
- [ ] Decide whether a live-human chat channel is required; Chatwoot is optional and is not currently confirmed as deployed.

## Phase 4 — Project portfolio and technical credibility

- [ ] Create public project summaries for Quantcom Blackbox and Quantcom Sports Research OS using verified repository facts.
- [ ] Link architecture, test reports, security notes and release history where those materials are public and approved.
- [ ] Separate implemented features from proposals, experiments and future plans.
- [ ] Publish metrics or performance only when independently verified, clearly scoped and accompanied by methodology and limitations.

## Phase 5 — Domain and operational maturity

- [ ] Decide whether to purchase and use `quantcomcapital.com`; no ownership or DNS configuration is currently assumed.
- [ ] If acquired, configure DNS and TLS deliberately, verify redirects/canonical URLs and update sitemap and metadata.
- [ ] If the owner elects to change or formalise the branded domain/mail setup, verify domain ownership, DNS and mail routing before documenting infrastructure details. The current direct email route is owner-confirmed working; do not alter it as part of routine maintenance.
- [ ] Review privacy, cookies, data retention and jurisdiction-specific legal obligations before adding analytics, forms or user-data collection.
- [ ] Establish a lightweight release checklist and periodic link/security/content review.

## Latest reliability-audit update — 2026-12-03

- [x] Correct the contact-form JavaScript comment: an empty endpoint does not open an email application; it reports that no message was sent.
- [x] Add a 15-second abort timeout covering the AI fetch and response-body parsing so a stalled request does not leave chat input disabled indefinitely.
- [x] Change Worker request-body handling to enforce a 12,000-byte cap while streaming, including requests without a trustworthy `Content-Length`.
- [x] Deploy the Worker with `ALLOWED_ORIGINS=https://psychedde1ic.github.io`; read back the live binding and confirm the existing `AI` and `CHAT_LIMITER` bindings remain present.
- [ ] Resolve the remaining live chat failure: the browser interaction test displayed the prepared FAQ fallback after attempting a live question. The cause was not isolated; do not mark the AI integration end-to-end verified.
- [ ] Complete real-browser desktop/mobile, keyboard, accessibility and navigation regression testing. The browser check confirmed the contact page and chat UI render, but did not complete responsive/keyboard coverage.
- [x] Reconcile `docs/INTEGRATIONS.md` and `cloudflare-ai-worker/README.md` with the current form, Worker and human-chat status.
- [x] Run `node --check` on the updated frontend and Worker modules; both passed.
- [x] Run local Worker-handler logic tests with mocked AI/rate-limit bindings: approved-origin preflight (204), valid request (200), unapproved origin (403) and oversized body (413) all passed. These tests validate handler logic, not the live Cloudflare AI provider.

## Release acceptance checklist

- [ ] Changes are limited to the intended files and do not overwrite unrelated work.
- [ ] HTML parses; JavaScript passes `node --check`; `git diff --check` passes.
- [ ] Internal links and asset paths resolve.
- [ ] No secrets, private keys, credentials, personal client data or confidential trading information are committed.
- [ ] Public statements are factual, supportable and reviewed.
- [ ] Relevant pages are manually checked at mobile and desktop widths.
- [ ] GitHub Pages deployment is verified after push; do not equate a successful Git push with a successful Pages build.
- [ ] External integrations are tested independently; repository configuration alone does not prove deployment state.

## Explicit non-goals unless the owner approves

- Do not publish AUM, returns, audited performance, client names, mandates, licences or regulatory claims without verified evidence and explicit approval.
- Do not imply ownership or management of proprietary trading firms' capital.
- Do not expose private VPS services or change Nginx, DNS, firewall or production infrastructure as part of routine website work.
- Do not add analytics, tracking, cookies, mailing lists or third-party data collection without an explicit decision and appropriate disclosures.
