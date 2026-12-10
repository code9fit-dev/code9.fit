/* Code9 offline (service worker).
   Once a client has opened their program while logged in, the program page, the exercise demos and their full
   program keep working without signal. Sessions they log offline are queued by the page (window.c9Outbox) and sent
   as soon as the phone is back online, so nothing is lost and nothing is sent twice (each session has an eventId).
   Only Code9 files are touched: /code9-*.html|js|json, /api/c9/access and the Google fonts. Everything else on the
   site passes straight through. Saved programs expire after 14 days without a fresh online check. */
const V = 'v1';
const SHELL = 'c9-shell-' + V, DATA = 'c9-data-' + V;
const MAX_AGE = 14 * 864e5;
const PRECACHE = ['/code9-anim.js', '/code9-exercise-info.js', '/code9-catalogue.js'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(PRECACHE)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith('c9-') && k !== SHELL && k !== DATA).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Call on logout: navigator.serviceWorker.controller?.postMessage('c9-clear')  (or window.c9ClearOffline())
self.addEventListener('message', (e) => { if (e.data === 'c9-clear') e.waitUntil(caches.delete(DATA)); });

self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === self.location.origin) {
    if (u.pathname === '/api/c9/access') return e.respondWith(access(r));
    if (/^\/code9-[\w-]+\.(html|js|json)$/.test(u.pathname)) return e.respondWith(networkFirst(r, 3500));
    return;
  }
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(cacheFirst(r));
});

// Network with a time limit, but only when there's a saved copy to fall back on (bad gym wifi = use the copy).
function race(p, ms) { return Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('timeout')), ms))]); }

async function networkFirst(r, ms) {
  const c = await caches.open(SHELL);
  const hit = await c.match(r, { ignoreSearch: true });
  const net = fetch(r).then((res) => { if (res.ok) c.put(r.url.split('?')[0], res.clone()); return res; });
  if (!hit) return net;
  net.catch(() => {});
  try { return await race(net, ms); } catch { return hit; }
}

async function cacheFirst(r) {
  const c = await caches.open(SHELL);
  const hit = await c.match(r);
  if (hit) return hit;
  const res = await fetch(r);
  if (res.ok || res.type === 'opaque') c.put(r, res.clone());
  return res;
}

// The full program: saved for members/admin, dropped as soon as the server says "preview" (logged out / plan ended).
async function access(r) {
  const c = await caches.open(DATA);
  const hit = await c.match(r);
  const fresh = hit && Date.now() - Number(hit.headers.get('x-c9-saved') || 0) < MAX_AGE ? hit : null;
  const net = fetch(r).then(async (res) => {
    if (res.ok) {
      const j = await res.clone().json().catch(() => null);
      if (j && (j.role === 'member' || j.role === 'admin')) {
        await c.put(r, new Response(JSON.stringify(j), { headers: { 'Content-Type': 'application/json', 'x-c9-saved': String(Date.now()) } }));
      } else if (j) {
        await c.delete(r);
      }
    }
    return res;
  });
  if (!fresh) return net;
  net.catch(() => {});
  try { return await race(net, 2500); } catch { return fresh; }
}
