# Minhajul Abedin — personal website

A multi-page personal website for Minhajul Abedin, a Quantitative Algorithmic Trader, Developer and Market Analyst, and founder of Quantcom Capital. The visual system uses a pure-black background, restrained muted-green accents and subtle terminal details.

## Project continuity and roadmap
- [`ROADMAP.md`](ROADMAP.md) — prioritised project roadmap and release acceptance checklist.
- [`docs/AI_PROJECT_HANDOVER.md`](docs/AI_PROJECT_HANDOVER.md) — operational handover for future AI/LLM and human maintainers.
- [`docs/CHANGE_GOVERNANCE.md`](docs/CHANGE_GOVERNANCE.md) — mandatory AI change-control, validation, preview, approval and deployment policy.
- [`PROFILE_README.md`](PROFILE_README.md) — prepared GitHub profile README content; copy it to the separate `psychedde1ic/psychedde1ic` profile repository if that repository is used for the public profile.

## Pages
- `index.html` — homepage
- `about.html` — background and approach
- `expertise.html` — areas of work
- `projects.html` — selected initiatives
- `quantcom-capital.html` — dedicated overview of the quantitative trading and research firm engaged in proprietary trading, external capital management and trading for proprietary trading firms
- `research.html` — research and writing landing page
- `contact.html` — contact and professional profile links

## Run locally
Open `index.html` in a browser, or serve this folder with `python -m http.server 8000`.

## Quantcom Capital page
The firm page is intentionally concise and founder-led. It explains the research focus, working methodology, risk considerations, related projects and how people in the founder's network can make contact. It is not written as a public fundraising pitch.

## Publishing on GitHub Pages
- Repository: `psychedde1ic/psychedde1ic.github.io` (user site repository).
- Publish source: `main` branch, repository root (`/`).
- The site is static HTML/CSS/JavaScript and requires no build command.
- `.nojekyll` is included so GitHub Pages serves the static tree without Jekyll processing.
- Expected site URL: `https://psychedde1ic.github.io/`.

## Before publishing
1. Confirm all biography and firm descriptions.
2. Add only real research papers, methodology notes and project evidence.
3. Publish performance only when it is verified and clearly labelled live, simulated or backtested, with relevant assumptions, dates, costs and limitations.
4. Do not imply audited returns, AUM, client mandates, regulatory authorisation or external capital unless accurate and documented.
5. Confirm email and social links.
6. Obtain jurisdiction-specific legal advice before offering investment services, accepting capital or communicating investment opportunities.

## Search and social metadata

- Each public page has a page-specific title, meta description and canonical URL.
- Open Graph and Twitter/X large-image card metadata are provided on all seven pages.
- The homepage publishes Person and WebSite JSON-LD; the Quantcom Capital page publishes Organization JSON-LD. Structured data is limited to verified public identity and firm descriptions.
- robots.txt advertises the sitemap at https://psychedde1ic.github.io/sitemap.xml; the sitemap uses the root URL as the homepage canonical.
- The shared social preview image reuses assets/images/home-quant-visual.png; the SVG favicon is assets/images/favicon.svg.
- Search Console ownership, indexing and search performance must be verified separately; repository metadata does not prove that pages are indexed.

## Implementation
- Semantic HTML, responsive CSS and vanilla JavaScript; no build step required.
- Keyboard skip link, focus styles, mobile navigation and reduced-motion support.
- Pure-black page background with muted-green accents. Google Fonts load remotely; system fallbacks are provided.


## Quantcom Capital operating model
The Quantcom Capital page distinguishes proprietary trading, external capital management and prop-firm trading arrangements. It intentionally does not publish confidential account/client details or assert licences, regulatory permissions, AUM or performance figures that have not been independently confirmed. Specific operating details should be disclosed privately and accurately during due diligence.


## Contact and chat
- A dedicated contact page provides a structured enquiry form and professional profile links.
- The form is not connected to a verified inbox yet; it clearly tells visitors that submissions are not sent. Add a verified Formspree endpoint or confirmed email destination before launch.
- To enable direct form delivery, configure the `data-form-endpoint` attribute on `#contact-form` in `contact.html` with a verified Formspree endpoint. Test delivery, spam controls and privacy disclosures before launch.
- A site-wide chat widget connects to the deployed Cloudflare Workers AI assistant for public firm FAQs, with prepared FAQ responses as a fallback. It is not a live operator and does not provide personalised investment advice.
- Do not collect account credentials, trading instructions, sensitive financial documents or confidential client data through the public chat.


## Integration runbook
See [`docs/INTEGRATIONS.md`](docs/INTEGRATIONS.md) for the setup and maintenance notes for Formspree contact delivery, optional Chatwoot live chat and the deployed AI assistant. Formspree and Chatwoot still require their own provider-generated configuration.


## Free AI chat integration
- The Cloudflare Workers AI backend has been deployed as `quantcom-public-chat` on the `quantcomcapital` workers.dev subdomain.
- AI model: `@cf/zai-org/glm-4.7-flash`; Cloudflare lists it among models available on Workers Free. The free allocation is capped and subject to current Cloudflare plan terms.
- Endpoint: `https://quantcom-public-chat.quantcomcapital.workers.dev/api/chat`.
- The repository Worker configuration includes `https://psychedde1ic.github.io` in its origin allowlist, with payload checks and an approximate per-IP rate limit. Verify the deployed Worker allowlist and test the chat from the live Pages origin after publication.
- `assets/js/main.js` is configured to call the deployed endpoint and falls back to prepared FAQ responses if AI is unavailable.
- Worker deployment details and maintenance instructions: `cloudflare-ai-worker/README.md`.
- The Worker is deployed. After publication, complete end-to-end browser testing of the chat and confirm the live Worker CORS allowlist accepts the GitHub Pages origin.


**Domain status:** No custom domain is assumed or configured. Use the GitHub Pages address until a domain is purchased and connected. The deployed Worker must allow the GitHub Pages origin for browser chat requests to work.


### Contact email
The website displays `info@quantcomcapital.com` as its branded email link. Until that domain and mailbox are purchased/configured, the link uses `mailto:quantcomcapital@proton.me` so enquiries reach the currently working mailbox.
