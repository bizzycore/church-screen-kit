import affiliates from '../src/data/affiliates.json' with { type: 'json' };

const maxAgeDays = Number(process.env.MAX_CONTENT_AGE_DAYS || 45);
const now = new Date();
let stale = 0;
for (const item of Object.values(affiliates)) {
  const checked = new Date(`${item.lastVerified}T12:00:00Z`);
  const ageDays = Math.floor((now - checked) / 86_400_000);
  const line = `${item.merchant}: verified ${item.lastVerified} (${ageDays} days ago)`;
  if (!Number.isFinite(ageDays) || ageDays > maxAgeDays) {
    console.error(`STALE ${line}`);
    stale += 1;
  } else {
    console.log(`OK ${line}`);
  }
}
if (stale) {
  console.error(`${stale} merchant record(s) exceed ${maxAgeDays} days. Recheck official pricing and terms.`);
  process.exit(1);
}
