/* 只缓存空壳页面本身。课程和进度不经过这里，令牌也不经过这里 */
const V = 'cpa-shell-1', FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png'];
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('cpa-shell-') && x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(registration.scope)) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(V).then(async c => { const old = await c.match(key), net = fetch(e.request).then(r => { if (r.ok) c.put(key, r.clone()); return r }); if (old) { e.waitUntil(net.catch(() => { })); return old } return net }))
});
