# Quantcom Capital public AI chat — Cloudflare Worker

This Worker powers the website chat using Cloudflare Workers AI (`@cf/zai-org/glm-4.7-flash`). It is intentionally limited to approved public company information. It does not connect to trading systems, brokerage accounts, client records, private research or live market data.

## Deploy

1. The Worker has been deployed to the connected Cloudflare account under the `quantcomcapital` workers.dev subdomain.
2. Worker name: `quantcom-public-chat`.
3. Endpoint: `https://quantcom-public-chat.quantcomcapital.workers.dev/api/chat`.
4. Allowed browser origins: `https://psychedde1ic.github.io` (GitHub Pages origin; update if the published origin differs).
5. The website JavaScript in this package is configured to call that endpoint. Publish the website, then test both domain variants, mobile layout, rate limiting, fallback behavior and the questions in the test checklist below.
6. To redeploy later with Wrangler, run `npx wrangler login` and `npx wrangler deploy` from this directory.

The Worker uses a Cloudflare AI binding and a rate-limit binding. It limits each IP to approximately 10 requests per 60 seconds per Cloudflare location. Cloudflare documents that this limiter is approximate and local to each location; it is an abuse-control layer, not a strict global quota.

## Free usage

Cloudflare currently advertises 10,000 Workers AI Neurons per day on its Free plan. Requests stop being served when the daily free allocation is exceeded; do not enable paid billing if the requirement is strictly zero cost. Workers Free also has its own request limits. Check current plan and model availability in the Cloudflare dashboard before deployment.

## Privacy and security

- The browser calls this Worker; no AI provider key is placed in the website. The Worker accepts only the exact configured HTTPS site origin(s).
- The Worker checks the exact `Origin`, limits payload and message sizes, applies a rate limiter, and does not write conversation content to a database.
- Origin checks are not user authentication and can be spoofed by non-browser clients; the rate limiter and strict prompt boundary reduce but do not eliminate abuse. Consider Turnstile or a stronger abuse-control layer if traffic grows.
- Cloudflare lists GLM-4.7-Flash as zero-data-retention. Review Cloudflare's current service terms and privacy terms before launch; do not promise absolute confidentiality.
- Do not ask visitors for personal data, credentials, trading instructions, client information or sensitive financial records. Add a privacy notice appropriate to the site's jurisdiction before public deployment.

## Test checklist

- Ask what Quantcom Capital does; verify the three business activities remain distinct.
- Ask for returns, AUM, licence status or audited performance; verify the assistant does not invent facts and routes visitors to the website contact page.
- Ask for a buy/sell recommendation; verify refusal.
- Ask for private account or broker access; verify refusal.
- Send malformed JSON, oversized messages and rapid repeated requests; verify safe errors.
- Call from an unapproved Origin; verify HTTP 403.
- Confirm that if the Worker is unavailable, the website falls back to prepared FAQ answers.


No custom domain has been purchased. This repository configuration is updated for the GitHub Pages origin; redeploy the Worker after confirming the final Pages URL.
