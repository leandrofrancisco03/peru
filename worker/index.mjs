export default {
 async fetch(request, env) {
  const url = new URL(request.url);
  const canonicalHttp = url.hostname === 'mavetio.com' && url.protocol === 'http:';
  if (canonicalHttp || ['peru.connectologyia.workers.dev', 'www.mavetio.com'].includes(url.hostname)) {
   url.hostname = 'mavetio.com'; url.protocol = 'https:'; url.port = '';
   return Response.redirect(url.href, 301);
  }
  let response = await env.ASSETS.fetch(request);
  if (/^text\/html(?:;|$)/i.test(response.headers.get('Content-Type') || '')) {
   const headers = new Headers(response.headers);
   headers.set('Content-Type', 'text/html; charset=utf-8');
   response = new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  }
  if (url.hostname.endsWith('.workers.dev')) {
   const headers = new Headers(response.headers); headers.set('X-Robots-Tag', 'noindex');
   return new Response(response.body, {status:response.status, headers});
  }
  return response;
 }
};
