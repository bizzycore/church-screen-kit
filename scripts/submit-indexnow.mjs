const site = process.env.PUBLIC_SITE || 'https://bizzycore.github.io/church-screen-kit';
const host = new URL(site).host;
const key = 'c0b43dac8c1448e2883719b042df77e5';
const keyLocation = `${site}/${key}.txt`;

async function xml(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Could not read ${url}: HTTP ${response.status}`);
  return response.text();
}

const index = await xml(`${site}/sitemap-index.xml`);
const sitemapUrls = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const pageUrls = new Set();

for (const sitemapUrl of sitemapUrls) {
  const sitemap = await xml(sitemapUrl);
  for (const match of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) pageUrls.add(match[1]);
}

if (!pageUrls.size) throw new Error('No URLs found in the production sitemap.');

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation, urlList: [...pageUrls] }),
});

if (!response.ok) {
  const body = await response.text();
  throw new Error(`IndexNow rejected the submission: HTTP ${response.status} ${body}`);
}

console.log(`IndexNow accepted ${pageUrls.size} URLs (HTTP ${response.status}).`);
