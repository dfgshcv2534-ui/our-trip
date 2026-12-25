/* Keeps every file of the app on the phone, so it opens without a connection. FILES is written by tools/offline-list.mjs. */
const FILES = {
 "css/app.css": "65f6921d2bcec70b304d",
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
 "data/poi/alesund.json": "dac0a86432a29a06926a",
 "data/poi/bergen.json": "fa80d8431587c6af79c6",
 "data/poi/bodo.json": "cd3d7c9fc931ccd2ffab",
 "data/poi/bronnoysund.json": "4d87b6caaaac5ced15a6",
 "data/poi/granada.json": "3d910086108f44d97f8e",
 "data/poi/hammerfest.json": "b27cd11f033f2a5b5417",
 "data/poi/kirkenes.json": "eaecc8a5f2ae013c2f55",
 "data/poi/malaga.json": "59222bfd883450f0457b",
 "data/poi/oslo.json": "cceeb365fb09cec68092",
 "data/poi/stokmarknes.json": "5d1528631fb838cc41d3",
 "data/poi/svolvaer.json": "12270f818980dbd316ac",
 "data/poi/tromso.json": "89ebf3879c8e2bda5977",
 "data/poi/trondheim.json": "61e6ad10ccb15d02dc3c",
 "fonts/OFL-GowunBatang.txt": "49a57cc769fa9affd6ee",
 "fonts/OFL-Pretendard.txt": "82e9c8a4b203261f10dd",
 "fonts/gowun-batang-bold.woff2": "a0e5c67d91cc4023bc2f",
 "fonts/pretendard.woff2": "72ccdff938d2f059b7ae",
 "icons/any-192.png": "7dc9e458826e64aa8c9f",
 "icons/any-512.png": "b6a026a263dc3e61701f",
 "icons/apple-180.png": "142f9e8ca02201141c05",
 "icons/mask-192.png": "2dad85e3da8b87d720e8",
 "icons/mask-512.png": "8723042b50fbaf0ee247",
 "icons/s-map.png": "5a1d07ea11a28387ddc0",
 "icons/s-money.png": "d08d2aee79dde1775431",
 "icons/s-plan.png": "744ecdead1ee290554eb",
 "icons/s-talk.png": "232e933e20a84550a2f0",
 "index.html": "31a5717e043e8bbf79c6",
 "js/app.js": "8b44f2c1dc26fec7b0b5",
 "js/astro.js": "c4c1f78c50e78764e35b",
 "js/core.js": "b0097cca556175ef3600",
 "js/edit.js": "c8c104253ba96321499b",
 "js/find.js": "c3f692dd82be5ff1838f",
 "js/guide.js": "9ddaacb68ac3417ca76b",
 "js/io.js": "a1b3db4d62af1c1b2338",
 "js/map.js": "132ee005fb229002ae05",
 "js/mapview.js": "36eb51555582f9243afc",
 "js/mt-worker.js": "45e049b0ddf4a528c854",
 "js/mt.js": "6340887d7e42d0962164",
 "js/pages.js": "a57426d74d8eecb7adb1",
 "js/pano.js": "ffb960dc73c0c5c1fca4",
 "js/route.js": "7c7682bc335a5c9116c8",
 "js/say.js": "4f73ec22969726d35f46",
 "js/talk.js": "8180798835d6ccf6eb71",
 "js/trip.js": "4658f87edc66a49d5b3e",
 "js/ui.js": "252dc5eb1fffcc1472be",
 "js/us.js": "2e9b79bcc311504f2d2c",
 "js/views.js": "856f7e4938bf14e93149",
 "js/web.js": "3454bcef0fcdf0852314",
 "manifest.webmanifest": "07bd4df30ae42a1c49f8",
 "vendor/bergamot-LICENSE.txt": "1f256ecad192880510e8",
 "vendor/bergamot-translator-worker.js": "748b2418418a2ffc6e70",
 "vendor/maplibre-LICENSE.txt": "ee5fc05a0677eaf69601",
 "vendor/maplibre-gl.css": "ab1e70d59ec40465bae7",
 "vendor/maplibre-gl.js": "a9c9e2aa36d4d5b63b13"
};
const CACHE = 'trip-581baf564e', ROOT = new URL('./', self.location).href;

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
