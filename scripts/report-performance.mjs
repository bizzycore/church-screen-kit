import performance from '../data/performance-snapshots.json' with { type: 'json' };

const metricNames = [
  'clicks',
  'referrals',
  'customers',
  'conversions',
  'commissionPendingUsd',
  'paidUsd',
];
const allowedStatuses = new Set(['verified', 'unavailable']);
const snapshots = performance.snapshots;

if (!Array.isArray(snapshots) || snapshots.length === 0) {
  throw new Error('Performance ledger must contain at least one snapshot.');
}

let previousTime = 0;
for (const snapshot of snapshots) {
  const observedTime = Date.parse(snapshot.observedAt);
  if (!Number.isFinite(observedTime) || observedTime <= previousTime) {
    throw new Error(`Invalid or unordered observedAt value: ${snapshot.observedAt}`);
  }
  previousTime = observedTime;

  for (const [merchant, metrics] of Object.entries(snapshot.merchants || {})) {
    if (!allowedStatuses.has(metrics.status)) {
      throw new Error(`${merchant} has unsupported status: ${metrics.status}`);
    }
    for (const metric of metricNames) {
      const value = metrics[metric];
      if (value !== null && (!Number.isFinite(value) || value < 0)) {
        throw new Error(`${merchant}.${metric} must be a non-negative number or null.`);
      }
    }
  }
}

const latest = snapshots.at(-1);
const maxAgeHours = Number(process.env.MAX_PERFORMANCE_AGE_HOURS || 168);
const ageHours = (Date.now() - Date.parse(latest.observedAt)) / 3_600_000;
if (!Number.isFinite(ageHours) || ageHours > maxAgeHours) {
  throw new Error(`Latest performance evidence is ${Math.floor(ageHours)} hours old; refresh authorized dashboards.`);
}

console.log(`Affiliate performance observed ${latest.observedAt}`);
for (const [merchant, metrics] of Object.entries(latest.merchants)) {
  const values = metricNames
    .filter((metric) => metrics[metric] !== null)
    .map((metric) => `${metric}=${metrics[metric]}`)
    .join(', ');
  console.log(`- ${merchant}: ${metrics.status}${values ? `; ${values}` : ''}`);
}

const knownPaid = Object.values(latest.merchants)
  .map((metrics) => metrics.paidUsd)
  .filter((value) => value !== null);
const paidTotal = knownPaid.reduce((sum, value) => sum + value, 0);
const unknownPaid = Object.keys(latest.merchants).length - knownPaid.length;
console.log(`Known paid commissions: $${paidTotal.toFixed(2)}; ${unknownPaid} merchant dashboard(s) have unavailable payout totals.`);

const search = latest.traffic.searchConsole;
console.log(`Search Console: ${search.status}; clicks=${search.clicks ?? 'unavailable'}; impressions=${search.impressions ?? 'unavailable'}.`);
