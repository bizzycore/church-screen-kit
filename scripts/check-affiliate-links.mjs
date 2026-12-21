import affiliates from '../src/data/affiliates.json' with { type: 'json' };

let failures = 0;
for (const [key, item] of Object.entries(affiliates)) {
  const required = ['slug', 'merchant', 'affiliateUrl', 'merchantUrl', 'status', 'commissionNotes', 'applicationUrl', 'lastVerified'];
  for (const field of required) {
    if (!item[field]) {
      console.error(`${key}: missing ${field}`);
      failures += 1;
    }
  }
  for (const field of ['affiliateUrl', 'merchantUrl', 'applicationUrl']) {
    try { new URL(item[field]); } catch { console.error(`${key}: invalid ${field}`); failures += 1; }
  }
  const placeholder = item.affiliateUrl.includes('example.com');
  if (item.status === 'active' && placeholder) {
    console.error(`${key}: active link still uses example.com`);
    failures += 1;
  }
  if (item.status !== 'active' && !placeholder) {
    console.error(`${key}: tracked-looking URL is present but status is not active`);
    failures += 1;
  }
}

if (failures) process.exit(1);
console.log(`Affiliate configuration passed (${Object.keys(affiliates).length} merchants; placeholders remain safely disabled).`);
