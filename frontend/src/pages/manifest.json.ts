import type { APIRoute } from 'astro';
import { SITE_DESCRIPTION, SITE_NAME, THEME_COLOR } from '../lib/site';

// dist/manifest.json (the web app manifest), from the site's own constants.
// The icons are in public/ (see Layout.astro for how they are made).
export const GET: APIRoute = () =>
  Response.json({
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    lang: 'ja',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    theme_color: THEME_COLOR,
    background_color: '#ffffff',
    icons: [
      { src: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { src: '/icon-512.png', type: 'image/png', sizes: '512x512' },
      { src: '/icon-mask.png', type: 'image/png', sizes: '512x512', purpose: 'maskable' },
    ],
  });
