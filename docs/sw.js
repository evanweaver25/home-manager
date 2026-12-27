/* Keeps the whole app on the device. build.mjs fills in the list of files, each with its
   fingerprint, so a copy is only ever complete and from one version: a file that does not match fails the download, and the
   old copy carries on. Files that did not change are taken from the old copy, so most updates are small. */
const FILES = {
 "app.css": "sha256-aG4QMsGiUbM2e7IxSsW8WQDdVLPR1iKQtvNJsdHflHE=",
 "art/amphora.png": "sha256-wPE9g3QAWLGlPL3FOG00HHL7ZlkqxFkQCFWQc6k/FAY=",
 "art/boating.jpg": "sha256-/Pp3+UVo2e5nozY0n7lMKJsnZ4ybvflXa9Q1pKfUsm4=",
 "art/cypress.jpg": "sha256-lpm85RTHN25P1sTxsN2lpsQU2QCrqAeVIJ5ST+gPHDY=",
 "art/dance.jpg": "sha256-uH+bBn1zcxiS5sw8m/E0axf/YSdDm7DD9X7u4MN4qF0=",
 "art/dragonjar.png": "sha256-wsNHiQyC1PU2H/eKIv9bpzXv7Og6mn7zmP5l4+CE8mU=",
 "art/gulf.jpg": "sha256-S9YiOOvrjNwmfnOTy8D8nWQZfcGGEA17QMaVanb2CYI=",
 "art/harpist.png": "sha256-yLvOdCdbx+Z/8TA4RXJ0CVsS83C2rkja/kDD5mzOzwo=",
 "art/hippo.png": "sha256-XzvUGSs0mh8SPnAVltOpuGVmwYeYBLjHcw2+vWR/gZM=",
 "art/irises.jpg": "sha256-ct5X+tvtA0ptanjcZn17MjaUIPM+GTdfHT1dE5BRZF8=",
 "art/madame.jpg": "sha256-/sU1dYIG47QzDWOTra5uUF+pts1bJpIECx9vNqYMprU=",
 "art/oxbow.jpg": "sha256-35QKo7tYqRi5vIWhxT0WykYf2lWj9lkYCp0oaLLcDKY=",
 "art/peony.png": "sha256-m6ivZ7HRx0obKeiKgxlGrh3DENNZbmXZgXpSLOdMIDU=",
 "art/pitcher.jpg": "sha256-YSrSJ55OYH+chxWPH+4geg/2RxavJfRk7WL/MFrfqvk=",
 "art/rocky.jpg": "sha256-XLxQEwS7G+tuemhtmsR4FkFx2xrMCCYezvGF34BWWQs=",
 "art/sabine.png": "sha256-OeiBd7sYXy+GLSqL2JYAgjC5Fm/gh2L1TnAHGtWwlZY=",
 "art/wave.jpg": "sha256-OUF87imyFgzkmpuxp+x76Nk+pRvdmIqXBhEnmcQQ4BY=",
 "art/wheat.jpg": "sha256-NVhjT9KdYzAETzuBpFZrIoMJsacogKmj+I3Juqj9VG0=",
 "dates.js": "sha256-+DQP/caQE84wphiKmY4PqBjBGjeh8qLm3hVm0KckemE=",
 "draw.js": "sha256-1XA3228384plqp17lARfoHlnPvFj8vUrSh7n+1RRBD4=",
 "draw/home_aspen.svg": "sha256-2owUQAVgp2BVgH4sZi3mOzgRQct5QbR3+j1RPRDywdo=",
 "draw/home_aspen_dark.svg": "sha256-Pv0ppw6xTXHvSdLBmd8hvV86QeoJytDrlWhGCa7eN8c=",
 "draw/home_city.svg": "sha256-nQr72Phym1ZU+DMdpjt8ZDoDM6JJdHXWg5OTberE7uM=",
 "draw/home_city_dark.svg": "sha256-4zgrEHNXqb31hQ9qZ3ckpbjd33VwkJAMLAzBFQekTFg=",
 "draw/home_palm.svg": "sha256-PgqF0MKMEp9Wso9b60hYPixTtzJeohlcAlP4Lo8qEJg=",
 "draw/home_palm_dark.svg": "sha256-n5m6Fa/oiUSohx627kXxTgN/drq5+YYQZ1VPqoPJ4Ms=",
 "draw/home_rye.svg": "sha256-SIQ9ILG0YZ5TknhoVfubAdwGrsG6EcZTpMyiMSu7vp0=",
 "draw/home_rye_dark.svg": "sha256-4YyAQu4YLPRkSQaiIw/0ERPnIpCFjkMccz6Vq9H/pSY=",
 "fonts/jost-latin-300-normal.woff2": "sha256-s32uxChDHhKNS/FwaXY+qRTkitEkvpgIWv7xyioZnPc=",
 "fonts/jost-latin-400-normal.woff2": "sha256-ng+43OEIyyWxtMZQ8wvVDZyt6YPf+4RecDUh1Z1q24E=",
 "fonts/jost-latin-500-normal.woff2": "sha256-byVjtfQlhWYPhHfhXVn7A7LliQjcMSF5+OYw2KGZ/KQ=",
 "icons/apple-touch-icon.png": "sha256-8ohhhABFsPI5Owbvclel7H6rdnSJ8bN5S6mSuE1J9uc=",
 "icons/icon-192.png": "sha256-zDSey29bHUrUVHMdk98Fpi/o6poK8UySNmqUICXfP2I=",
 "icons/icon-512.png": "sha256-srHqP3WuhK5voyAI/5iYf7J7nufXggIFvkOVYMvvCng=",
 "icons/maskable-512.png": "sha256-0nQvyDFOx5igN2+0rk6qFWGZ4Ujma6+rbWs3U1so3+A=",
 "index.html": "sha256-FbB4tCCKZCcoDMyqP3eL48EXB0pqC4dwcUlAqb1K9PI=",
 "main.js": "sha256-2AsjcNRaqibeSUs/5oGloo4z/pQ7O8ruJHjfmp7gM8E=",
 "manifest.webmanifest": "sha256-RNlVt4fKpMeb2wARF7XLjnIndRh3Mn2r6nEJnFQ980s=",
 "offline.js": "sha256-9DMk9qBFrmc2Os+Rr2QpxWCiEKIKzf47jbfuaXVoBYQ=",
 "sample.js": "sha256-KCh1E/5MtNoYCHCIWSfKrgPW20jLhYnLcMKLDxDaybY=",
 "store.js": "sha256-Acpp8sKm3O5hvJ8Y+7Nzy+AsXDHwCFSAmsMnBM9ZuVU=",
 "vendor/preact.js": "sha256-kvVj0wcV1CBD1CRrBdYfBmCj5LdihgZAXsCREV29Mh8=",
 "view.js": "sha256-tVcODr+yTe1sZKwkdvBj29M0vMI+l+Sd9nWup/6ZUxc="
};
const PREFIX = 'home-manager-',
  CACHE = PREFIX + '1.0.0-0b1a8537ef',
  full = path => new URL(path, self.registration.scope).href,
  LIST = full('__files');

self.addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE), old = [];
  for (const name of await caches.keys()) if (name.startsWith(PREFIX) && name !== CACHE) {
    const c = await caches.open(name), list = await (await c.match(LIST))?.json(); if (list) old.push([c, list]);
  }
  try {
    await Promise.all(Object.entries(FILES).map(async ([path, integrity]) => {
      for (const [c, list] of old) if (list[path] === integrity) { const r = await c.match(full(path)); if (r) return cache.put(full(path), r); }
      const r = await fetch(full(path) + '?v=1.0.0-0b1a8537ef', { cache: 'reload', integrity });
      if (!r.ok) throw new Error(path);
      await cache.put(full(path), r);
    }));
    await cache.put(LIST, new Response(JSON.stringify(FILES)));
  } catch (err) { await caches.delete(CACHE); throw err; }
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const name of await caches.keys()) if (name.startsWith(PREFIX) && name !== CACHE) await caches.delete(name);
  await self.clients.claim();
})()));

self.addEventListener('message', e => e.data === 'take over' && self.skipWaiting());

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url), root = self.registration.scope;
  if (e.request.method !== 'GET' || !url.href.startsWith(root)) return;
  const home = e.request.mode === 'navigate' && [root, root + 'index.html'].includes(url.origin + url.pathname);
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(home ? full('index.html') : url.origin + url.pathname)) || fetch(e.request);
  })());
});
