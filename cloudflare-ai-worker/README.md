# Quantcom Capital public AI chat — Cloudflare Worker

The public website assistant uses Cloudflare Workers AI with `@cf/zai-org/glm-4.7-flash`. It is limited to approved public company information. It does not connect to trading systems, brokerage accounts, client records, private research or live market data.

## Deployment identity

- Worker: `quantcom-public-chat`
- Endpoint: `https://quantcom-public-chat.quantcomcapital.workers.dev/api/chat`
- Website origin currently intended to be allowed: `https://psychedde1ic.github.io`
- Model: `@cf/zai-org/glm-4.7-flash`
- Bindings: `AI`, `CHAT_LIMITER`, `ALLOWED_ORIGINS`
- Rate limiter: approximately 10 requests per 60 seconds per Cloudflare location; it is an abuse-control layer, not a strict global quota.

The repository configuration is in `wrangler.jsonc`. Cloudflare's deployed configuration must be checked independently after each deployment; repository values alone do not prove live settings.

## Request controls

- Only the exact configured `Origin` is accepted for browser requests. The current intended origin is the GitHub Pages origin above; do not add a custom domain until it is actually configured and approved.
- Only `POST /api/chat` is accepted for chat requests; preflight uses `OPTIONS`.
- Request bodies are read with a 12,000-byte cap. An oversized declared content length is rejected early; streamed bodies are also stopped once the cap is exceeded.
- The payload must contain 1–8 messages, each with a supported role and 1–1,200 characters. The latest message must be from the visitor.
- The frontend aborts a pending AI request after 15 seconds and displays a prepared FAQ response if the Worker request fails.
- No conversation database or application-level conversation persistence is configured in this Worker. Do not promise absolute confidentiality or zero provider-side retention.

Origin checks are not authentication and can be spoofed by non-browser clients. The rate limiter is approximate and local to Cloudflare locations. These controls reduce routine abuse but do not make a public endpoint private.

## Deploying with Wrangler

From this directory, after confirming the intended origin and Cloudflare account:

```bash
npx wrangler login
npx wrangler deploy
```

Keep `wrangler.jsonc` and the deployed `ALLOWED_ORIGINS` binding aligned. Do not add a custom-domain origin until DNS, TLS and the published site origin have actually been configured.

## Validation checklist

- [ ] Verify deployed `ALLOWED_ORIGINS` matches the live website origin.
- [ ] Send a valid request from the published site and confirm a non-empty assistant answer.
- [ ] Confirm an unapproved origin receives HTTP 403.
- [ ] Confirm malformed JSON receives HTTP 400.
- [ ] Confirm oversized bodies receive HTTP 413, including chunked requests without a useful `Content-Length`.
- [ ] Confirm invalid message counts, roles, lengths and final role are rejected.
- [ ] Confirm rate limiting returns HTTP 429 when the configured threshold is exceeded.
- [ ] Confirm AI/provider failure is handled by the frontend's prepared FAQ fallback after the 15-second timeout.
- [ ] Test approved questions about the firm and refusal/escalation for performance, investment advice, credentials and confidential information.
- [ ] Recheck Cloudflare plan, model availability, usage limits and privacy terms before changing billing or public claims.

## Privacy and knowledge boundary

- Do not connect this public assistant to private trading systems, brokerage accounts, client records, strategy source code, execution infrastructure or non-public performance data.
- Do not ask visitors for passwords, API keys, broker credentials, account numbers, identity documents, confidential trading instructions or sensitive financial records.
- The assistant is not a human support channel or an investment adviser.
- Review Cloudflare's current service terms and privacy terms; do not promise absolute confidentiality.
- The site has no confirmed human-operated Chatwoot inbox. Do not imply live human handoff exists.

The contact form is separately unconnected until a verified Formspree endpoint is configured and an actual inbox-delivery test succeeds. The owner's confirmed direct email and WhatsApp routes remain separate working contact methods.
