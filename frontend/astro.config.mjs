// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Pages that should not be listed in sitemap.xml (all noindex)
const SITEMAP_EXCLUDE = ['/404', '/500', '/teapot'];

// https://astro.build/config
export default defineConfig({
  // Production URL: canonical / og:url / og:image (src/layouts/Layout.astro),
  // sitemap.xml and robots.txt are built from it.
  site: 'https://nekomai.kirinohanovel.com',
  // /teapot -> dist/teapot.html
  // (backend fetches it from static assets and returns it with status 418)
  build: { format: 'file' },
  image: {
    responsiveStyles: true,
  },
  integrations: [
    react(),
    sitemap({
      filter: (page) => !SITEMAP_EXCLUDE.includes(new URL(page).pathname.replace(/\/$/, '')),
    }),
  ],
});
