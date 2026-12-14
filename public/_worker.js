const pages = new Set(['/', '/index.html', '/en', '/en/', '/en/index.html'])
export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (!pages.has(url.pathname) || !['GET','HEAD'].includes(request.method)) return env.ASSETS.fetch(request)
    const page = await env.ASSETS.fetch(request)
    if (!page.ok || !page.headers.get('content-type')?.includes('text/html')) return page
    const html = (await page.text())
      .replace(/(<meta (?:property="og:(?:image|url)"|name="twitter:image") content=")(\/[^"]*)"/g, (_, first, path) => first+url.origin+path+'"')
      .replace(/(<link rel="(?:canonical|alternate)"[^>]*?href=")(\/[^"]*)"/g, (_, first, path) => first+url.origin+path+'"')
    const headers = new Headers(page.headers)
    for (const key of ['content-length','content-encoding','etag','last-modified']) headers.delete(key)
    headers.set('cache-control','public, max-age=180, must-revalidate')
    headers.set('content-type','text/html; charset=utf-8')
    headers.set('X-Content-Type-Options','nosniff')
    headers.set('Referrer-Policy','strict-origin-when-cross-origin')
    return new Response(request.method === 'HEAD' ? null : html,{headers})
  }
}
