# Veyroniq

Website and product workspace for **Veyroniq**, predictive maintenance software for industrial equipment. Live at https://www.veyroniq.site.

Stage: **building the initial product**. The live demo uses fictional sample data; detection and forecasting models and the AWS pipeline are proposed, not deployed.

## Stack

Vite 5 · React 18 · JavaScript · Tailwind CSS 4 · React Router 6 · Lucide icons. Hosted on Vercel.

## Quick start

```bash
npm install
cp .env.example .env.local   # optional — everything works with no keys
npm run dev                  # http://localhost:5173
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Client build → SSR build → prerenders every marketing page to static HTML |
| `npm run preview` | Serve the production build |
| `npm run assets` | Re-renders the logo PNG and OG image |

## Routes

| Route | Purpose |
|---|---|
| `/` | Home: the full story in summary (prerendered) |
| `/product`, `/how-it-works`, `/solutions`, `/technology`, `/security`, `/pricing`, `/about`, `/contact` | Marketing pages (prerendered) |
| `/demo` | Live demo workspace on a fictional plant: overview, assets, alerts, work orders, inspections, reports, activity, settings. Runs in the browser; data is kept in `localStorage`; no accounts |
| `/privacy`, `/terms` | Legal (prerendered) |
| `/dashboard`, `/login`, `/signup`, `/forgot-password`, `/onboarding` | Redirect to `/demo` or `/contact` (see `vercel.json`) |
| anything else | 404 |

## Single source of truth

`src/data/business.js` holds every business fact with a status (`verified` / `assumed` / `missing`), the feature classification and the AWS service classification. The website, SEO, team section and `docs/aws-architecture.md` read from it. Change facts there.

## What is real

| Area | Status |
|---|---|
| Marketing site: product, how it works, solutions, technology, security, pricing, team, roadmap, FAQ, legal | Done |
| Live demo (CRUD, search, filters, sorting, CSV export, print-to-PDF, reset) | Done: fictional data, stored in the visitor's browser only, nothing sent to a server |
| Contact form | Done: opens the visitor's email app pre-filled. Set `VITE_LEAD_ENDPOINT` to POST JSON to a real endpoint instead |
| Accounts, server persistence, models, data pipeline | Not built. All AWS services are proposed, not deployed |
| Payments | Not configured. Pricing shows proposed prices; CTAs go to the contact form |

Industry figures on the home page link to their sources (Siemens True Cost of Downtime 2024; US DOE FEMP O&M Best Practices Guide). Re-check them before changing the copy.

## SEO

Unique titles, descriptions, canonical URLs, Open Graph and Twitter cards per route; JSON-LD Organization and SoftwareApplication; `robots.txt`; `sitemap.xml` listing every route; a `<noscript>` fallback with the business email. Public pages are prerendered so content is in the HTML.

## Deployment (Vercel)

`vercel.json` sets the Vite build, output `dist`, an SPA fallback to `200.html` for client routes, and security headers. Pushing to `main` deploys production. See `docs/deployment-checklist.md`.

Browser support: current Chrome, Edge, Firefox and Safari (ES2020+).

© 2026 Veyroniq
