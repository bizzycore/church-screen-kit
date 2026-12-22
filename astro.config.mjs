import { writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const site = process.env.SITE_URL || 'https://bizzycore.github.io';
const base = process.env.BASE_PATH || '/church-screen-kit';
const sitemapUrls = new Set();

export default defineConfig({
  site,
  base,
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/go/'),
      serialize(item) {
        sitemapUrls.add(item.url);
        return item;
      },
    }),
    {
      name: 'text-sitemap',
      hooks: {
        async 'astro:build:done'({ dir }) {
          if (!sitemapUrls.size) throw new Error('No canonical URLs for the text sitemap.');
          await writeFile(new URL('sitemap.txt', dir), [...sitemapUrls].join('\n') + '\n', 'utf8');
        },
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
