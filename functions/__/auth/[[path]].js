const ALLOWED_METHODS = new Set(['GET', 'HEAD', 'POST', 'OPTIONS']);
const TARGET_ORIGIN = 'https://maeri102-schedule.firebaseapp.com';
const TARGET_HOST = 'maeri102-schedule.firebaseapp.com';

export async function onRequest(context) {
  const { request } = context;
  if (!ALLOWED_METHODS.has(request.method)) {
    return new Response('Method Not Allowed', { status: 405 });
  }

  const url = new URL(request.url);
  const rawPathLower = url.pathname.toLowerCase();
  if (!url.pathname.startsWith('/__/auth/') || rawPathLower.includes('..') || rawPathLower.includes('%2e') || rawPathLower.includes('\\') || rawPathLower.includes('%5c')) {
    return new Response('Not Found', { status: 404 });
  }

  const targetUrl = new URL(url.pathname + url.search, TARGET_ORIGIN);
  if (targetUrl.origin !== TARGET_ORIGIN) {
    return new Response('Forbidden', { status: 403 });
  }

  const headers = new Headers(request.headers);
  headers.set('host', TARGET_HOST);
  headers.delete('x-forwarded-host');
  headers.delete('x-forwarded-proto');
  headers.delete('cf-connecting-ip');

  const init = {
    method: request.method,
    headers,
    redirect: 'manual'
  };

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    init.body = request.body;
  }

  try {
    return await fetch(targetUrl.toString(), init);
  } catch (_) {
    return new Response('Bad Gateway', { status: 502 });
  }
}
