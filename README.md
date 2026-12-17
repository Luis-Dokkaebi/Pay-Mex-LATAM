# Pay-Mex-LATAM

Investor application for **PAY MEX | LATAM DIGITAL INFRASTRUCTURE**: a proposal to develop, build and operate
modular data center capacity in Latin America, with power, cost and risk controls visible to investors.

> **Status: proposal.** No site, power allocation, permit, customer or capital commitment is claimed.
> Every figure on the site is labeled **FACT**, **HYPOTHESIS**, **SIMULATION**, **RISK** or **DEMO**.
> The dashboard project "LATAM DATA CENTER 01 — DEMONSTRATION PROJECT" is fictional.

## Pages

| Route | Content |
| --- | --- |
| `/` | Thesis, lifecycle, what PAY MEX is and is not, investor questions |
| `/platform` | Three platforms: development, EPC control, operations |
| `/product` | Modular data center product and phases |
| `/construction` | EPC budget board, change orders, evidence, approvals |
| `/energy` | Power ladder (requested to consumed), PUE, battery dispatch simulator |
| `/harness` | KIILONOVA Grid Harness: agents propose, humans approve |
| `/sites` | Site intelligence comparator with weighted criteria and hard gates |
| `/investment` | Monthly cash-flow model: NPV, IRR, DSCR, MOIC, delay sensitivity |
| `/capital` | SPV structure and revenue models (terms to be negotiated) |
| `/governance` | Risk register, controls, segregation of duties |
| `/investor-room` | Diligence checklist and what must be validated |
| `/contact` | Contact form (only active when a backend is configured) |
| `/dashboard` | Demo project dashboard with visible risk-score methodology |

## Stack

Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4, Recharts, Motion, Zod, Vitest.

## Run locally

```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000
```

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` (run `npx next typegen` first on a fresh clone) |
| `npm test` | Vitest unit tests for the finance, energy, site and contact logic |

## Models

All models live in `src/lib` and are pure functions with tests.

- `finance.ts`: monthly pre-tax cash flows over construction, ramp and operation. NPV, project and equity IRR
  (bisection), annuity debt, DSCR, MOIC, exit value, cost of interconnection delay, tornado sensitivity.
- `energy.ts`: eight-stage power ladder validation, PUE, battery dispatch heuristic (MW vs MWh, SoC limits, round-trip losses).
- `sites.ts`: 14 criteria in 6 weighted groups. Hard gates (insufficient scenario power, negative NPV) give NO-GO.
  The best outcome is "ADVANCE TO DILIGENCE", never GO, because no power is verified with documents.
- `demo/*`: fictional markets, project, budget and governance data. Replace with real records only after verification.

## Contact form

`/api/contact` validates input with Zod, checks origin, limits body size and rate (in memory, per instance),
then forwards JSON to `CONTACT_WEBHOOK_URL`. Without that variable it returns 503 and the form says so.
It never simulates success. For production, add a shared rate-limit store and bot protection.

## Environment variables

See `.env.example`. Only `NEXT_PUBLIC_*` values reach the browser. Never put secrets in them.

## Deploy to Vercel

The Vercel project is named after the repository: `pay-mex-latam` (Vercel names are lowercase).

1. Import the GitHub repository in Vercel, or run `npx vercel deploy --prod` from a linked checkout.
2. Framework preset: Next.js. Build command `npm run build`. No extra configuration.
3. Add `CONTACT_WEBHOOK_URL` (and optionally `NEXT_PUBLIC_CONTACT_EMAIL`) in Project Settings to enable the form.

Use a scoped Vercel token stored in your CI secrets or your local CLI login. Never commit a token.

## Connecting data later

- Database (Postgres/Supabase): store investor-room documents, pipeline, evidence and approval logs.
  Keep approvals append-only and enforce row-level security server side.
- BigQuery or similar: site-intelligence datasets (grid, fiber, water, permits).
- Maps: replace the schematic SVG in `src/components/site-comparator.tsx` with a map provider.

## Venture N4 embed

`public/n4/venture-n4.js` is a copy of the shared `venture-n4` web component from `pay-mex-deep-supplier`
(`n4/venture-n4.js`), embedded on the home page with `venture="21"`. This copy adds entry `21`
("Pay Mex LATAM"). Add the same entry to the canonical file so both copies stay identical.

## Brand assets

`public/brand/`: original isotype and "PAYMEX BTC" logotype (black on transparent, `.webp`) and white versions
for the dark theme (`.png`). App icons are generated in `src/app/icon.png` and `src/app/apple-icon.png`.
