# AWS Activate readiness — Veyroniq

Checked against the website prompt, Part I. "Pass" means the live site meets it once this build is deployed to https://www.veyroniq.site.

## Website signals

| Check | Status |
|---|---|
| Corporate website: names the company, what it does, who runs it, how to reach it | Pass |
| Contact email on the same domain (`fawaz@veyroniq.site`) shown on the site and in Organization JSON-LD | Pass |
| HTTPS, `www` host, no placeholders, no broken links, working mobile layout | Pass (verify HTTPS/redirect on Vercel after deploy) |
| Separate pages: product, how it works, solutions, technology, security, pricing, about/team, contact, privacy, terms | Pass |
| Live demo reachable from the main nav, labelled sample data, no login | Pass (`/demo`) |
| Named founder with title and bio | Pass |
| Stage stated honestly ("Early access open", "These services are proposed, not yet deployed") | Pass |
| AWS section and `/technology` page naming each service and its job | Pass |
| Sourced industry figures, comparison table, roadmap, FAQ, proposed pricing | Pass |
| `robots.txt`, `sitemap.xml`, canonical, Open Graph, Organization JSON-LD, `<noscript>` fallback | Pass |

## Needs founder action

- [ ] Use `fawaz@veyroniq.site` for the AWS account root user, the AWS Builder ID and the Activate application (no Gmail/Outlook).
- [ ] Upgrade the AWS account to a paid plan before applying.
- [ ] One AWS account per startup; one application at a time; applications cannot be edited after submission.
- [ ] Enter `https://www.veyroniq.site` as the company website.
- [ ] Make sure the company name, founder name, founding year (2026) and description in the application match the site exactly.
- [ ] Portfolio tier: an Org ID or email invite from your Activate Provider, within 12 months of your latest funding. Otherwise apply to Activate Founders.

## Facts still to confirm (see `src/data/business.js`)

- Headquarters city/country (not shown until confirmed)
- Team size (currently 1)
- Founder bio wording

## Buyer and reviewer checks added (Dec 2026)

Based on what predictive-maintenance buyers compare (sensor/protocol support, CMMS hand-off, ROI evidence, false-alert rate) and common Activate rejection reasons (thin or mismatched website, no public profile, email/domain mismatch):

- Downtime cost calculator (home, solutions, pricing): user's own figures, method shown, no claimed results.
- Integrations section (home, product, technology): MQTT/OPC UA/Modbus via gateway, CSV/historian import, CMMS export and webhook; marked in development.
- Pilot measures (home, how it works): lead time, false-alert rate, confirmed findings, downtime vs baseline; 12-week pilot plan.
- LinkedIn company page linked in footer, contact page and structured data.
- Still on the founder: apply with the fawaz@veyroniq.site address on the AWS account, Builder ID and application.
