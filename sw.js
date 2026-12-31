// My Farm service worker: lets the app open offline and always prefers the newest version when online.
const CACHE = 'myfarm-v12';
const FB = ['app','auth','firestore'].map(n => 'https://www.gstatic.com/firebasejs/10.14.1/firebase-' + n + '.js');
// Save Firebase code (and the files it imports) so the app can start with no internet.
async function cacheModule(cache, url, seen) {
  if (seen.has(url)) return; seen.add(url);
  try {
    const res = await fetch(url); if (!res.ok) return;
    await cache.put(url, res.clone());
    const txt = await res.text();
    const re = /(?:from|import)\s*["']([^"']+\.js)["']/g; let m;
    while ((m = re.exec(txt))) { const u = new URL(m[1], url).href; if (u.startsWith('https://www.gstatic.com/')) await cacheModule(cache, u, seen); }
  } catch (e) {}
}
const SHELL = ['./', './index.html', './firebase-config.js', './manifest.json', './icon-192.png', './icon-512.png', './assets/fonts/inter-latin.woff2', './assets/fonts/inter-latin-ext.woff2', './images/signin-cattle.svg'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all([...SHELL.map(u => c.add(u).catch(() => {})), ...(() => { const seen = new Set(); return FB.map(u => cacheModule(c, u, seen)); })()]))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Never touch live database / sign-in traffic: Firebase handles its own offline storage.
  if (/(googleapis\.com|firebaseio\.com|firebaseapp\.com)$/.test(url.hostname)) return;

  // Firebase code files from Google's CDN: keep a copy so the app can start offline.
  if (url.hostname === 'www.gstatic.com') {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
        return res;
      }))
    );
    return;
  }

  // Our own files: newest from the network, fall back to the saved copy when offline.
  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(req).then(res => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      }).catch(() =>
        caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match('./index.html'))
      )
    );
  }
});
