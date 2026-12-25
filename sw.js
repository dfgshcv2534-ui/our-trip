/* Keeps every file of the app on the phone, so it opens without a connection. FILES is written by tools/offline-list.mjs. */
const FILES = {
 "css/app.css": "420f07372095e8a7129c",
 "data/map/alesund.json": "05b763f41ad2c40ee6cc",
 "data/map/bergen.json": "4292e75affd056c84fe0",
 "data/map/bodo.json": "1aecd7a8246204fbfc23",
 "data/map/bronnoysund.json": "4af8d7397e6bb8747889",
 "data/map/granada.json": "f8f419bac48ff6b471e1",
 "data/map/hammerfest.json": "74b7eb15aa7642af90bc",
 "data/map/kirkenes.json": "1d3d2b0d832963e1647e",
 "data/map/malaga.json": "fd4e4eae32bc8ded84eb",
 "data/map/oslo.json": "eadf62f536708a19a6e1",
 "data/map/overview.json": "4bd2cc4f9899dedcfb93",
 "data/map/stokmarknes.json": "2f439094a5e863b88729",
 "data/map/svolvaer.json": "a4d59ca9569a485aa7aa",
 "data/map/tromso.json": "10538981c9e2f0faed10",
 "data/map/trondheim.json": "ce96f1e4977ada103bdf",
 "data/poi/alesund.json": "3374f13d37ad9fb29faa",
 "data/poi/bergen.json": "785d42f734d51fe9a145",
 "data/poi/bodo.json": "34a53ce8179721ff0889",
 "data/poi/bronnoysund.json": "75baba288fa0c4e3988a",
 "data/poi/granada.json": "587f00248023f0ba5967",
 "data/poi/hammerfest.json": "74185c83bf6b07fe6675",
 "data/poi/kirkenes.json": "7faaf18848b4f5238fc0",
 "data/poi/malaga.json": "273b7d3db717a6358216",
 "data/poi/oslo.json": "5dfffea5be55c080f694",
 "data/poi/stokmarknes.json": "5d29a9583af73358b9b7",
 "data/poi/svolvaer.json": "8112d19965e7f48fa600",
 "data/poi/tromso.json": "7a8e64a53ecfcc9baee5",
 "data/poi/trondheim.json": "31f40ccc199d1032df7f",
 "fonts/OFL-GowunBatang.txt": "49a57cc769fa9affd6ee",
 "fonts/OFL-Pretendard.txt": "82e9c8a4b203261f10dd",
 "fonts/gowun-batang-bold.woff2": "94302a8febca541cbe98",
 "fonts/pretendard.woff2": "ddd2f8888cb9a30d45da",
 "icons/any-192.png": "7dc9e458826e64aa8c9f",
 "icons/any-512.png": "b6a026a263dc3e61701f",
 "icons/apple-180.png": "142f9e8ca02201141c05",
 "icons/mask-192.png": "2dad85e3da8b87d720e8",
 "icons/mask-512.png": "8723042b50fbaf0ee247",
 "icons/s-map.png": "5a1d07ea11a28387ddc0",
 "icons/s-money.png": "d08d2aee79dde1775431",
 "icons/s-plan.png": "744ecdead1ee290554eb",
 "icons/s-talk.png": "232e933e20a84550a2f0",
 "index.html": "cd3243ace40fb0541c71",
 "js/app.js": "d6e56faf4059db9d2f14",
 "js/astro.js": "c4c1f78c50e78764e35b",
 "js/core.js": "48e82460881dc3d9579c",
 "js/edit.js": "f6fdd61da602af8a8519",
 "js/guide.js": "4d28a80edc154d46056d",
 "js/io.js": "02ec86d9b2c5831ed839",
 "js/map.js": "5537a26b0b025c4a815d",
 "js/mapview.js": "eb8a2dbc29d7c0a9360c",
 "js/pages.js": "cfda6dfcb3bb5578b0de",
 "js/pano.js": "d003c0c62ec80508524d",
 "js/route.js": "7c7682bc335a5c9116c8",
 "js/trip.js": "4658f87edc66a49d5b3e",
 "js/ui.js": "3d356a91e8726a611ddf",
 "js/views.js": "22c6d603d1e797b6a88c",
 "js/web.js": "80ea5141d9c1a824031f",
 "manifest.webmanifest": "07bd4df30ae42a1c49f8",
 "vendor/maplibre-LICENSE.txt": "ee5fc05a0677eaf69601",
 "vendor/maplibre-gl.css": "ab1e70d59ec40465bae7",
 "vendor/maplibre-gl.js": "a9c9e2aa36d4d5b63b13"
};
const CACHE = 'trip-ef88497a0c', ROOT = new URL('./', self.location).href;

/* A file is taken only when its content matches the list, so two versions are never mixed. */
const one = async (now, olds, file, hash) => {
  const url = ROOT + file;
  if (await now.match(url)) return;
  for (const o of olds) { const r = await o.match(url); if (r?.headers.get('x-hash') === hash) return now.put(url, r); }
  const r = await fetch(url, { cache: 'reload' }); if (!r.ok) throw new Error(`${file} ${r.status}`);
  const body = await r.arrayBuffer(), got = [...new Uint8Array(await crypto.subtle.digest('SHA-256', body))].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 20);
  if (got !== hash) throw new Error(`${file} changed`);
  await now.put(url, new Response(body, { headers: { 'content-type': r.headers.get('content-type') || 'application/octet-stream', 'x-hash': hash } }));
};

self.addEventListener('install', e => e.waitUntil((async () => {
  const now = await caches.open(CACHE), olds = await Promise.all((await caches.keys()).filter(k => k.startsWith('trip-') && k !== CACHE).map(k => caches.open(k)));
  const todo = Object.entries(FILES); let i = 0;
  await Promise.all(Array.from({ length: 4 }, async () => { while (i < todo.length) { const [f, h] = todo[i++]; await one(now, olds, f, h); } }));
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('trip-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || !u.href.startsWith(ROOT)) return;
  const file = e.request.mode === 'navigate' ? 'index.html' : u.pathname.slice(new URL(ROOT).pathname.length);
  e.respondWith((async () => (await (await caches.open(CACHE)).match(ROOT + file)) || fetch(e.request))());
});
