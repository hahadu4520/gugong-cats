export default {
 async fetch(request, env) {
  const u=new URL(request.url)
  if(!['/','/index.html'].includes(u.pathname)||!['GET','HEAD'].includes(request.method))
    return env.ASSETS.fetch(request)
  const page=await env.ASSETS.fetch(request)
  if(!page.ok||!page.headers.get('content-type')?.includes('text/html'))return page
  const root=u.origin+'/'
  const html=(await page.text())
    .replace('property="og:url" content="/"','property="og:url" content="'+root+'"')
    .replace('rel="canonical" href="/"','rel="canonical" href="'+root+'"')
    .replaceAll('content="/cover.jpg"','content="'+root+'cover.jpg"')
  const headers=new Headers(page.headers)
  for(const key of ['content-length','content-encoding','etag','last-modified'])headers.delete(key)
  headers.set('cache-control','public, max-age=180, must-revalidate')
  headers.set('content-type','text/html; charset=utf-8')
  headers.set('X-Content-Type-Options','nosniff')
  headers.set('Referrer-Policy','strict-origin-when-cross-origin')
  return new Response(request.method==='HEAD'?null:html,{headers})
 }
}