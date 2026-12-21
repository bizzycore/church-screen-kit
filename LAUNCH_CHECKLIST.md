# Church Screen Kit launch checklist

The site is technically complete, but the affiliate URLs and production domain are intentionally placeholders. Do not publish as-is.

## 1. Apply to these affiliate programs

Apply with the finished site URL, explain that the audience is church administrators and volunteer communications teams, and disclose that the site uses independent comparisons and a cost calculator.

1. **Kitcast Partner Program** — <https://kitcast.tv/digital-signage-reseller>
   - Public terms reviewed December 21, 2026: starts at 15% recurring commission, paid monthly, no quota, self-serve signup.
2. **Display NOW Referral Partner Program** — <https://displaynow.io/blog/digital-signage-affiliate-program-recurring-commission>
   - Public terms reviewed December 21, 2026: 30% recurring while the customer stays subscribed, 60-day tracking, reviewed application. Hardware is not commissionable and Edge hardware affects first-year commissions.
3. **EasySignage Affiliate Program** — <https://easysignage.com/digital-signage-affiliate-program/>
   - Public terms reviewed December 21, 2026: 30% of gross revenue for the first year, 60-day cookie, PayPal payouts after a hold, and a $2,000 per-customer cap.
4. **Yodeck Partner / Affiliate Program** — <https://www.yodeck.com/partners/>
   - Public pages describe recurring affiliate fees but do not publish the percentage. Yodeck says partners should be IT or digital-signage professionals serving organizations. Ask whether this editorial site qualifies before relying on it.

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

## 4. Choose a domain and update SEO settings

`churchscreenkit.example` is a non-publishable placeholder.

1. Set the real URL in `astro.config.mjs`, or provide it at build time as `SITE_URL=https://your-domain.example npm run build`.
2. Replace the sitemap URL in `public/robots.txt`.
3. Replace `public/og-default.svg` with a PNG or JPG social image if the final host or social channel does not preview SVG files.
4. Rebuild and confirm canonical and Open Graph URLs in `dist/index.html`.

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

### GitHub Pages

Use Astro's official GitHub Pages action. If publishing under `username.github.io/repository`, set Astro's `base` option and test all internal links. A custom domain avoids the subpath complication.

Free hosting does not include a custom domain purchase. A platform subdomain can be used initially.

## 6. Five non-spammy places to share the calculator first

Share the tool only where self-promotion is allowed, explain the methodology, and ask for feedback rather than dropping affiliate links.

1. **Church Communications Facebook groups** — ask moderators first; share the calculator as a budgeting resource for communications directors.
2. **The Church Network community or local chapter** — offer the calculator to administrators planning facilities or communications budgets; follow member promotion rules.
3. **r/churchtech on Reddit** — participate in existing digital-signage threads and disclose ownership; do not create repetitive promotional posts.
4. **Church IT Network community spaces** — request feedback from practitioners on missing hardware and support assumptions before promoting merchants.
5. **A local church administrator or communications peer group** — send a personal, non-automated note asking three to five peers to test the calculator and identify unclear assumptions.

Also submit the calculator to relevant resource roundups only when there is a real editorial submission process. Do not buy links, scrape emails, mass-message churches, or post identical text across communities.

## 7. Final launch QA

- [ ] All affiliate applications and URLs are approved.
- [ ] Every price and claim was rechecked on launch day.
- [ ] Production domain replaces `.example` everywhere.
- [ ] Homepage links to all three guides and the calculator.
- [ ] Disclosure appears at the top of every guide and tool page.
- [ ] Redirect pages work and carry the correct tracking parameters.
- [ ] Mobile navigation, form inputs, calculator output, and 404 page work.
- [ ] `dist/sitemap-index.xml` and `dist/robots.txt` use the production URL.
- [ ] FTC disclosure and privacy/contact pages meet the launch jurisdiction's requirements.
- [ ] Analytics, if added, is privacy-conscious and documented.
