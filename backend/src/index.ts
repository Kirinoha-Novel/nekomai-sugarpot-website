import { Hono, type Context } from 'hono';
import type { ContentfulStatusCode } from 'hono/utils/http-status';

type Env = { Bindings: CloudflareBindings };
const app = new Hono<Env>();

/**
 * Fetch a page built by Astro (frontend/dist) from static assets
 * and return it with the given status code.
 */
const servePage = async (c: Context<Env>, path: string, status: ContentfulStatusCode): Promise<Response> => {
  const res = await c.env.ASSETS.fetch(new URL(path, c.req.url));
  if (!res.ok) return c.text(`${status}`, status);
  return new Response(res.body, { status, headers: res.headers });
};

// 418 I'm a teapot (RFC 2324 / RFC 7168)
// HTCPCP: a teapot refuses to brew coffee.
// (The BREW method itself is rejected by the Workers runtime with 501, so only GET/POST.)
app.on(['GET', 'POST'], '/teapot', (c) => servePage(c, '/teapot', 418));

// Paths that reach the worker but match no route
// (including direct access to /404 and /500, so they are never served as 200)
app.notFound((c) => servePage(c, '/404', 404));

// Unexpected exceptions
app.onError((err, c) => {
  console.error(err);
  return servePage(c, '/500', 500);
});

export default app;
