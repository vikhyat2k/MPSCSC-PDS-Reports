// PDS Portal Service Worker for PWABuilder & Native App Support
const CACHE_NAME = 'pds-portal-v2';

self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
            .then(() => clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;

    let url;
    try {
        url = new URL(req.url);
    } catch (_) {
        return;
    }

    if (url.origin !== self.location.origin) return;
    if (
        url.pathname.startsWith('/api/') ||
        url.pathname.startsWith('/captcha/') ||
        url.pathname.startsWith('/stock-position/') ||
        url.pathname.startsWith('/reports/')
    ) {
        return;
    }

    // Forward static navigation/asset requests to network first
    event.respondWith(
        fetch(req).catch(() => caches.match(req))
    );
});
