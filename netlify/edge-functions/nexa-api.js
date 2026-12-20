const upstreamOrigin = 'https://language-practice-20261211.snugcargo16.chatgpt.site';
const hosts = new Set(['https://edunexaaqtau.netlify.app', 'https://as-70wk.netlify.app']);
const readMethods = new Set(['GET', 'HEAD', 'OPTIONS']);

export default async function handler(request) {
  const incoming = new URL(request.url);
  const origin = request.headers.get('origin');
  if (!hosts.has(incoming.origin) || (!readMethods.has(request.method) && origin !== incoming.origin)) {
    return Response.json({ error: 'Недопустимый источник запроса.' }, { status: 403, headers: { 'Cache-Control': 'no-store' } });
  }
  const headers = new Headers();
  for (const name of ['accept', 'content-type', 'cookie']) {
    const value = request.headers.get(name);
    if (value !== null) headers.set(name, value);
  }
  if (origin === incoming.origin) headers.set('origin', upstreamOrigin);
  const upstream = new URL(upstreamOrigin);
  upstream.pathname = incoming.pathname;
  upstream.search = incoming.search;
  try {
    return await fetch(upstream, {
      method: request.method,
      headers,
      body: readMethods.has(request.method) ? undefined : await request.arrayBuffer(),
      redirect: 'manual',
    });
  } catch {
    return Response.json({ error: 'Сервис временно недоступен.' }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
}
export const config = { path: '/api/*' };
