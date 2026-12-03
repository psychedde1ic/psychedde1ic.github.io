# Contact delivery and live-chat integration

This website is a static HTML/CSS/JavaScript site. The contact form is not connected to a verified inbox yet and does not send submissions. The site chat is configured for a deployed Cloudflare Workers AI backend, with prepared FAQ responses as a fallback.

## 1. Enable direct contact-form delivery with Formspree

1. Create/sign in to a Formspree account and verify the destination email address.
2. Create a new form for the website and copy its unique endpoint from the form's Integration page. It will look like `https://formspree.io/f/xxxxxxxx`.
3. In `contact.html`, replace the empty `data-form-endpoint` value on `#contact-form` with that exact endpoint. Example:

   ```html
   <form class="contact-form" id="contact-form" data-form-endpoint="https://formspree.io/f/xxxxxxxx">
   ```

4. Submit a test enquiry from the deployed site. Confirm that the notification arrives, that the submission appears in the Formspree dashboard, and that the success/error message behaves correctly.
5. Review spam controls and the provider's data-processing/privacy terms before launch. Do not put private API keys in the website; the public form endpoint is intended to be used by the browser.

Official setup guide: https://help.formspree.io/articles/building-your-form/building-an-html-form/

Until a verified endpoint is configured and tested, the form explicitly tells visitors that their enquiry has not been sent. Do not describe the form as delivering directly to an inbox until the test succeeds.

## 2. Add a human-operated live-chat inbox with Chatwoot

Chatwoot is the recommended next step for real-time human conversations. It provides a website inbox and an embeddable widget; it can be hosted by Chatwoot or self-hosted.

1. Create a Chatwoot workspace and a Website inbox.
2. Set the display name to `Quantcom Capital`, choose a restrained dark/green theme, configure the greeting and business hours, and add the appropriate operator(s).
3. Copy the website installation snippet from that inbox's installation settings.
4. Add the exact provider-generated snippet to each public page immediately before `</body>`. Do not guess the website token, inbox identifier or base URL.
5. Test on desktop and mobile, including a visitor message, operator reply, offline state and privacy notice.
6. Once the live inbox is verified, decide whether to keep the current local FAQ launcher as a separate quick-help feature or replace it with the Chatwoot launcher. Avoid displaying two competing chat buttons.

Official guides: https://www.chatwoot.com/hc/user-guide/en/categories/website-live-chat and https://www.chatwoot.com/help-center

## 3. AI knowledge boundary

Do not connect a public-facing AI directly to private trading systems, brokerage accounts, client records, strategy source code, execution infrastructure or non-public performance data.

Before enabling AI, prepare a small approved public knowledge pack covering:
- firm overview and the three distinct activity types;
- research and technology areas that can be described publicly;
- contact and partnership routing;
- approved answers about performance, risk, capital and eligibility that do not invent figures or promises;
- explicit refusal/escalation rules for personalised investment advice, account-specific questions, confidential information and unsupported claims.

The current implementation uses automated answers only for low-risk public FAQs. It does not have a human handoff or a live operator inbox. Add Chatwoot separately if real-time human support is required.

## Outstanding configuration supplied by the site owner

- Formspree form endpoint: not yet supplied.
- Chatwoot website inbox installation snippet: not yet supplied.
- Cloudflare Workers AI: deployed and configured; website publication and end-to-end browser verification remain outstanding.


## 4. Free AI website chat — Cloudflare Workers AI (deployed)

The Worker is deployed at `https://quantcom-public-chat.quantcomcapital.workers.dev/api/chat`. The frontend endpoint is configured in `assets/js/main.js`. The Worker currently needs its origin allowlist set to the actual published GitHub Pages origin (`https://psychedde1ic.github.io`); no custom domain has been purchased, uses `@cf/zai-org/glm-4.7-flash`, limits requests and does not persist conversation content. The website must still be published on one of those origins before the full browser integration can be tested.

Deployment details and security boundaries are in [`cloudflare-ai-worker/README.md`](../cloudflare-ai-worker/README.md). Do not expose Cloudflare credentials in frontend files.

Cloudflare currently lists 10,000 Neurons/day at no charge on Workers Free, subject to model availability and plan terms. This is a capped free allowance, not unlimited usage. The rate limiter is approximate and location-local. Review current privacy terms and add an appropriate privacy notice before launch.
