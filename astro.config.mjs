// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/** @returns {Map<string, Date>} */
function writingLastmods() {
  const dir = join(process.cwd(), 'src/content/writing');
  /** @type {Map<string, Date>} */
  const map = new Map();
  for (const file of readdirSync(dir)) {
    if (!file.endsWith('.mdx')) continue;
    const slug = file.replace(/\.mdx$/, '');
    const text = readFileSync(join(dir, file), 'utf8');
    const match = text.match(/^date:\s*(\d{4}-\d{2}-\d{2})/m);
    if (!match) continue;
    map.set(`/writing/${slug}/`, new Date(`${match[1]}T00:00:00.000Z`));
  }
  return map;
}

const postDates = writingLastmods();

// https://astro.build/config
export default defineConfig({
  site: 'https://lexwebb.co.uk',
  integrations: [
    mdx(),
    react(),
    sitemap({
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        const lastmod = postDates.get(pathname);
        if (lastmod) {
          item.lastmod = lastmod;
        }
        return item;
      },
    }),
  ],
});
