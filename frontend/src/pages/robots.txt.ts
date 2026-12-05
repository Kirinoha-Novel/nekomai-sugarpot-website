import type { APIRoute } from 'astro'

// dist/robots.txt. The Sitemap line needs an absolute URL, so it is only emitted once `site` is set.
export const GET: APIRoute = ({ site }) => {
  const lines = ['User-agent: *', 'Allow: /']
  if (site) lines.push('', `Sitemap: ${new URL('sitemap-index.xml', site)}`)
  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
