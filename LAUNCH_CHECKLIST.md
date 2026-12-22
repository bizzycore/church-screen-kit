# Church Screen Kit launch checklist

The site is live at <https://bizzycore.github.io/church-screen-kit/>. All four configured programs are active as of December 21, 2026; reverify terms and tracking before later edits.

## 1. Apply to these affiliate programs

Apply with the finished site URL, explain that the audience is church administrators and volunteer communications teams, and disclose that the site uses independent comparisons and a cost calculator.

1. **Kitcast Partner Program** — <https://kitcast.tv/digital-signage-reseller>
   - **Active enrollment:** referral link installed December 21, 2026.
   - Dashboard terms verified December 21, 2026: 15% recurring commission, 60-day cookie, $300 payout threshold, no quota. Current dashboard: 0 clicks, 0 referrals, 0 customers, $0 unpaid, and $0 paid. Payout method is not yet configured.
2. **Display NOW Friend Referral Program** — <https://displaynow.io/referrals>
   - **Active enrollment:** friend-referral link installed December 21, 2026.
   - Portal terms verified December 21, 2026: one-time $20 for a qualifying annual-plan customer retained 30 days, or $5 for a monthly-plan customer retained 60 days; 30-day attribution. Current dashboard: $0 estimated next payment, $0 commission awaiting approval, and $0 previous payments. This is not the support-bearing recurring partner program.
3. **EasySignage Affiliate Program** — <https://easysignage.com/digital-signage-affiliate-program/>
   - **Active enrollment:** Rewardful link installed December 21, 2026.
   - Dashboard/public terms verified December 21, 2026: 30% of customer payments during the first 12 months, 60-day cookie, PayPal payout after a 60-day hold. Launch baseline: 0 visitors, 0 leads, 0 conversions.
4. **Yodeck Affiliate Program** — <https://www.yodeck.com/affiliate/>
   - **Active enrollment:** referral link installed December 21, 2026.
   - Agreement verified December 21, 2026: 20% of net collected subscription revenue for up to one year per referred customer and a $300 payout threshold. The controlling agreement applies; self-referrals are prohibited. Reporting remains unavailable because required address, additional-information, and payout onboarding must be completed by the account owner.

Program approval is not guaranteed. Re-read each agreement for paid-search, trademark, email, coupon, and disclosure restrictions.

## 2. Replace placeholder affiliate links

Open `src/data/affiliates.json`. For each approved merchant:

1. Replace `https://example.com/affiliate/...` in `affiliateUrl` with the exact tracked URL supplied by the merchant.
2. Change `status` from `placeholder` to `active`.
3. Update `commissionNotes`, `lastVerified`, pricing fields, and `billingNote` from the current official terms.
4. Run `npm run build`.
5. Open every generated `/go/[slug]/` page and confirm it redirects to the intended merchant using your tracking parameters.
6. Confirm the fallback link includes `rel="nofollow sponsored"` and that `/go/` pages remain excluded from the sitemap and blocked in `robots.txt`.

Never place affiliate credentials or private account data in this JSON file.

## 3. Verify prices and product claims

On launch day, verify every price and claim against these official pages:

- Yodeck pricing: <https://www.yodeck.com/pricing/>
- Kitcast pricing: <https://kitcast.tv/pricing>
- Display NOW pricing: <https://displaynow.io/pricing>
- EasySignage pricing: <https://easysignage.com/digital-signage-software-pricing/>

Update the visible “reviewed” date in the guides and calculator. Confirm nonprofit discounts directly with the vendor. Keep screenshots or notes showing the date checked.

## 4. Production URL and SEO settings

The initial no-cost production URL is `https://bizzycore.github.io/church-screen-kit/`.

1. `astro.config.mjs` uses the GitHub Pages site and repository base path by default.
2. `src/pages/robots.txt.ts` generates the production sitemap URL.
3. The default Open Graph preview is `public/og-default.png` at 1200×630, with explicit image type, dimensions, and alt text.
4. If a custom domain is added later, set `SITE_URL` and `BASE_PATH`, rebuild, and verify every canonical link.

## 5. Deploy for free

### Cloudflare Pages

1. Push this folder to a GitHub repository.
2. In Cloudflare Pages, import the repository.
3. Framework preset: **Astro**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Add `SITE_URL` as the final HTTPS site URL, then redeploy.

### Netlify

1. Import the Git repository into Netlify.
2. Build command: `npm run build`.
3. Publish directory: `dist`.
4. Add `SITE_URL` as the final HTTPS site URL, then redeploy.

### Current GitHub Pages deployment

The public repository is <https://github.com/bizzycore/church-screen-kit>. Pushes to `main` run the checked-in Pages workflow, including the full `npm run audit` gate, and deploy `dist`.

Free hosting does not include a custom domain purchase. A platform subdomain can be used initially.

## 6. Five non-spammy places to share the calculator first

Share the tool only where self-promotion is allowed, explain the methodology, and ask for feedback rather than dropping affiliate links.

1. **Church Communications Facebook groups** — ask moderators first; share the calculator as a budgeting resource for communications directors.
2. **The Church Network community or local chapter** — offer the calculator to administrators planning facilities or communications budgets; follow member promotion rules.
3. **r/churchtech on Reddit** — participate in existing digital-signage threads and disclose ownership; do not create repetitive promotional posts.
4. **Church IT Network community spaces** — request feedback from practitioners on missing hardware and support assumptions before promoting merchants.
5. **A local church administrator or communications peer group** — send a personal, non-automated note asking three to five peers to test the calculator and identify unclear assumptions.

Also submit the calculator to relevant resource roundups only when there is a real editorial submission process. Do not buy links, scrape emails, mass-message churches, or post identical text across communities.

## 7. Vetted zero-cost directory queue

Use one useful tool page as the destination, never an affiliate redirect. Each submission must disclose that Church Screen Kit is the publisher and must follow the directory's self-submission rules.

### Submitted and awaiting editorial review

1. **FreeNoSignup** — <https://freenosignup.com/submit/>
   - Submitted December 21, 2026. The form confirmed: `Your response has been recorded.` Editorial review remains pending; the directory states a typical three-to-five-business-day review window.
   - Explicit public submission form; no personal name or email is required.
   - Destination: <https://bizzycore.github.io/church-screen-kit/tools/cost-calculator/>
   - Title: `Church Screen Kit Cost Calculator`
   - Category: `Business / Calculators`
   - Description: `Free, no-login calculator for churches comparing digital signage software and player costs across one to 100 screens and one-, three-, or five-year planning horizons.`
   - Features: `Shareable scenarios; editable player costs; source-dated pricing; affiliate and non-affiliate options; mobile friendly; no data upload.`
   - Disclosure note: `Independent buyer-planning tool. Prices are labeled as estimates and must be verified with each vendor. Affiliate relationships are disclosed at the top of the page; Planning Center is included as an ordinary non-affiliate option.`
2. **Ignlab Launch** — <https://launch.ignlab.net/>
   - Submitted December 21, 2026. The site confirmed the tool is in its review queue. The private edit/recovery link is stored only in the local BizzyCore controller runtime, not in this public repository.
   - Explicitly accepts free, no-account tool submissions and human-reviews listings.
   - Use the same destination and factual copy above. Submission requires completing the site's arithmetic CAPTCHA immediately before sending.

### Eligible but lower priority

3. **Ultimate Free Tools** — <https://ultimatefreetools.com/submit-a-tool/>
   - Explicitly accepts genuinely free tools, but requires creating a publisher account. Do not create the account without owner confirmation.

### Rejected routes

- **SignageList** accepts actual digital-signage software products, CMS platforms, and players. Church Screen Kit is an independent buyer resource, not a signage product; do not submit it.
- Generic SaaS directories that require payment, reciprocal links, fabricated ratings, or thin duplicate descriptions are not eligible.
- Do not post through personal social accounts, Reddit, Facebook groups, or church communities without the owner's specific approval and the community's self-promotion permission.

## 8. Final launch QA

- [x] All four configured affiliate programs and URLs are active: Kitcast, EasySignage, Display NOW friend referrals, and Yodeck.
- [x] Every price and claim was rechecked on launch day and is covered by the freshness audit.
- [x] Production URL and repository base path are configured.
- [x] Homepage links to all comparison guides and the calculator.
- [x] Disclosure appears at the top of every guide and tool page.
- [x] Redirect pages work and carry the correct tracking parameters.
- [x] Mobile navigation, form inputs, calculator output, and 404 page work.
- [x] `dist/sitemap-index.xml` and `dist/robots.txt` use the production URL.
- [x] FTC disclosure, editorial policy, privacy, contact, and about pages are published.
- [x] A crawler-compatible 1200×630 PNG Open Graph image is published with explicit metadata.
- [x] Search Console and merchant dashboards provide free measurement; timestamped observations are documented in `data/performance-snapshots.json` without visitor-level data.
