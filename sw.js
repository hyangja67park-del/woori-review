/* ==========================================================================
   우리그룹 AI 체험담 — Service Worker
   · 범위(scope)는 /woori-review/ 안으로만 한정됩니다.
   · 전략: network-first — 인터넷이 있으면 항상 새 파일을 받고,
     없을 때만 캐시로 엽니다.
   · 파일을 고쳐 배포할 때는 아래 VERSION 날짜만 바꾸면 옛 캐시가 지워집니다.
   ========================================================================== */

const VERSION = 'woori-review-2026-12-05-1';
const CACHE_NAME = VERSION;

const CORE = [
  './',
  './index.html',
  './style.css?v=20261203c',
  './app.js?v=20261203b',
  './pwa-install.css?v=1',
  './pwa-install.js?v=1',
  './manifest.webmanifest',
  './data/reviews.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.allSettled(
      CORE.map((url) => cache.add(new Request(url, { cache: 'reload' })))
    );
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter((k) => k.startsWith('woori-review-') && k !== CACHE_NAME)
          .map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  event.respondWith(networkFirst(req));
});

async function networkFirst(req) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const fresh = await fetch(req, { cache: 'no-store' });
    if (fresh && fresh.status === 200 && fresh.type === 'basic') {
      cache.put(req, fresh.clone()).catch(() => {});
    }
    return fresh;
  } catch (err) {
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;

    if (req.mode === 'navigate') {
      const shell = (await cache.match('./index.html')) || (await cache.match('./'));
      if (shell) return shell;
    }

    return new Response('오프라인입니다. 인터넷에 연결한 뒤 다시 열어 주세요.', {
      status: 503,
      statusText: 'Offline',
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  }
}
