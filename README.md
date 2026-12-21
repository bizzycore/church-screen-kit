# Church Screen Kit

A static Astro + Tailwind CSS affiliate website for church digital-signage buyers. It includes five original guides, a unified comparison hub, a cost calculator, a device compatibility picker, a vendor-neutral RFP builder, centralized affiliate-link configuration, static redirect pages, automatic disclosures, sitemap generation, robots rules, and Open Graph metadata.

Production: <https://bizzycore.github.io/church-screen-kit/>

## Local development

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
```

The deployable static site is written to `dist/`.

## Affiliate configuration

Four tracked programs are active as of December 21, 2026. Current terms, pricing, tracking links, and payout onboarding must be reverified before later changes. Follow `LAUNCH_CHECKLIST.md`; never self-refer or claim a conversion that is not shown in the merchant dashboard.

Authorized traffic and affiliate-dashboard observations are stored as timestamped evidence in `data/performance-snapshots.json`. Run `npm run report:performance` for the latest actual metrics. A `null` value means the metric was unavailable; it must never be treated as zero. The full audit rejects malformed or older-than-seven-days performance evidence.
