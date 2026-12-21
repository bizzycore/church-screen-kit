import affiliates from '../src/data/affiliates.json' with { type: 'json' };
import deviceSupport from '../src/data/device-support.json' with { type: 'json' };
import freeOptions from '../src/data/free-options.json' with { type: 'json' };
import nonAffiliateProducts from '../src/data/non-affiliate-products.json' with { type: 'json' };

const maxAgeDays = Number(process.env.MAX_CONTENT_AGE_DAYS || 45);
const now = new Date();
let stale = 0;

function checkRecord(label, lastVerified, kind) {
  const checked = new Date(`${lastVerified}T12:00:00Z`);
  const ageDays = Math.floor((now - checked) / 86_400_000);
  const line = `${label}: verified ${lastVerified} (${ageDays} days ago)`;
  if (!Number.isFinite(ageDays) || ageDays > maxAgeDays) {
    console.error(`STALE ${line}`);
    stale += 1;
  } else {
    console.log(`OK ${kind} ${line}`);
  }
}

for (const item of Object.values(affiliates)) {
  checkRecord(item.merchant, item.lastVerified, 'affiliate');
}
for (const item of Object.values(nonAffiliateProducts)) {
  checkRecord(item.merchant, item.lastVerified, 'ordinary-link product');
}
checkRecord('device compatibility matrix', deviceSupport.lastVerified, 'hardware');
checkRecord('free church signage comparison', freeOptions.lastVerified, 'buyer guide');

if (stale) {
  console.error(`${stale} content record(s) exceed ${maxAgeDays} days. Recheck official pricing, terms, and compatibility sources.`);
  process.exit(1);
}
