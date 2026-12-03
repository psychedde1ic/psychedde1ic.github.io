# Contact delivery and public chat integrations

This is a static HTML/CSS/vanilla-JavaScript website. The owner's direct email and WhatsApp routes have been confirmed by the owner as working. The separate contact form is **not connected** to a delivery provider and does not send or store submissions. The website AI assistant calls a Cloudflare Worker and has a prepared FAQ fallback; the deployed Worker configuration and end-to-end behaviour must be verified independently.

## 1. Direct contact routes

- The direct email link and WhatsApp link on `contact.html` are owner-confirmed working routes.
- Do not change their destinations or describe the contact form as a substitute for them without the owner's approval.
- The branded display text `info@quantcomcapital.com` is not, by itself, proof of domain ownership, mailbox hosting or DNS forwarding. Do not infer infrastructure details from the visible label.

## 2. Contact form — inactive

Current state:
- `contact.html` has an empty `data-form-endpoint` on `#contact-form`.
- `assets/js/main.js` validates the fields and displays a clear message that the form is not connected and that the message has not been sent.
- No message is sent or stored when the endpoint is empty.

To activate later, only after the owner approves the provider and privacy implications:

1. Create a Formspree form and verify its destination address.
2. Review the provider's data-processing and privacy terms, retention, spam controls and applicable disclosure requirements.
3. Put the exact provider-generated public form endpoint in `data-form-endpoint`; never place a private API key in frontend code.
4. Test a real submission from the published site.
5. Confirm the notification reaches the intended inbox and the provider dashboard records the submission.
6. Verify success, validation, network failure and provider rejection states.

Until that end-to-end delivery test passes, keep the form status explicit and direct visitors to the owner's confirmed email or WhatsApp route.

Official Formspree guide: https://help.formspree.io/articles/building-your-form/building-an-html-form/

## 3. Public AI assistant — Cloudflare Workers AI

Deployment identity:
- Worker: `quantcom-public-chat`
- Endpoint: `https://quantcom-public-chat.quantcomcapital.workers.dev/api/chat`
- Model: `@cf/zai-org/glm-4.7-flash`
- Intended published origin: `https://psychedde1ic.github.io`
- Bindings: `AI`, `CHAT_LIMITER`, `ALLOWED_ORIGINS`
- Frontend file: `assets/js/main.js`
- Worker source/config: `cloudflare-ai-worker/src/index.js` and `cloudflare-ai-worker/wrangler.jsonc`

Security and behaviour:
- The Worker accepts only exact configured origins for browser requests. CORS is not authentication.
- Rate limiting is approximate and location-local, not a strict global quota.
- The request body is capped at 12,000 bytes; message count and per-message lengths are validated.
- The frontend has a 15-second request timeout and prepared FAQ fallback.
- The assistant is for general public information only. It must not provide personalised investment advice or request confidential, account-specific or sensitive financial information.
- No application-level conversation database is configured. Do not promise absolute confidentiality or zero provider-side retention.
- No human-operated Chatwoot inbox or live handoff is confirmed.

**Deployment verification is separate from repository configuration.** After a Worker deployment, read the deployed bindings and test a valid request from the live Pages origin, an unapproved origin, invalid input, oversized input and provider failure. See `cloudflare-ai-worker/README.md` for the detailed checklist.

Do not add a custom-domain origin until the domain and published site origin are actually configured and approved. Do not expose Cloudflare credentials in frontend files.

## 4. Optional human-operated chat — not deployed

Chatwoot may be considered if a human-operated inbox is required. It is not currently confirmed deployed or configured.

Before adding it:
1. Create a Chatwoot workspace and Website inbox.
2. Configure operators, greeting, business hours, privacy notice and retention.
3. Use only the exact provider-generated installation snippet and identifiers.
4. Test visitor messages, operator replies, offline behaviour, mobile layout and privacy disclosures.
5. Decide whether to retain the FAQ/AI launcher or replace it; avoid competing chat launchers.

Official guides: https://www.chatwoot.com/hc/user-guide/en/categories/website-live-chat and https://www.chatwoot.com/help-center

## 5. AI knowledge boundary

Do not connect a public-facing assistant directly to private trading systems, brokerage accounts, client records, strategy source code, execution infrastructure or non-public performance data.

Keep public answers limited to owner-approved information:
- firm overview and the three distinct activity types;
- research and technology areas that can be described publicly;
- contact and partnership routing;
- careful answers about performance, risk, capital and eligibility that do not invent figures or promises;
- refusal/escalation for personalised investment advice, account-specific questions, confidential information and unsupported claims.

## 6. Owner-supplied configuration still outstanding

- Formspree endpoint: not supplied; contact form remains inactive.
- Chatwoot website inbox snippet: not supplied; no human live-chat inbox is confirmed.
- Custom domain and DNS: not confirmed configured; keep GitHub Pages as the canonical live origin unless the owner explicitly changes this.
