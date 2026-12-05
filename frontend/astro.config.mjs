// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Pages that should not be listed in sitemap.xml (all noindex)
const SITEMAP_EXCLUDE = ['/404', '/500', '/teapot'];

// https://astro.build/config
export default defineConfig({
  // Production URL: used for canonical / og:url / og:image in src/layouts/Layout.astro,
  // sitemap.xml and robots.txt. The sitemap is not generated until this is set.
  site: 'https://nekomai.kirinohanovel.com',
  // /teapot -> dist/teapot.html
  // (backend fetches it from static assets and returns it with status 418)
  build: { format: 'file' },
  integrations: [
    sitemap({
      filter: (page) => !SITEMAP_EXCLUDE.includes(new URL(page).pathname.replace(/\/$/, '')),
    }),
  ],
});
