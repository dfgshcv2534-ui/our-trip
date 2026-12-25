/* The map: whole journey on real coastlines, street maps per city, routes, nearby places, journey playback. */
(function () {
  const HM = (globalThis.HM = globalThis.HM || {});
  const { $, esc } = HM, FC = f => ({ type: 'FeatureCollection', features: f }), F = (g, p = {}) => ({ type: 'Feature', geometry: g, properties: p }), LS = c => ({ type: 'LineString', coordinates: c });
  const M = (HM.map = { view: 'journey', city: null, day: null, poi: new Set(), from: null, to: null, noSteps: false });
  let map, ov, ready, marks = [], poiMarks = [], mover, playing = 0, prog = 0;
  const cities = {}, pois = {};
  HM.POI = { mart: ['마트', 0], conv: ['편의점', 1], cafe: ['카페', 2], eat: ['식당', 3], bar: ['바', 4], pharm: ['약국', 5], wc: ['화장실', 6], atm: ['ATM', 7], stop: ['정류장', 8], view: ['전망', 9], bag: ['짐 보관', 10], wash: ['빨래방', 11], gift: ['기념품', 12], kfood: ['한식', 13], stay: ['숙소', 14], sight: ['볼거리', 15] };

  HM.isDark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };
  const PAL = () => (HM.isDark()
    ? { sea: '#0b2e3a', land: '#13262e', wood: '#15352f', park: '#1a3d35', sand: '#3b3524', plaza: '#1c323a', pier: '#24393f', bld: '#203a44', bldl: '#2c4b56', road: '#3a5963', big: '#587079', kase: '#0c1b21', path: '#5b7a7d', rail: '#53676e', text: '#dcebea', halo: '#0e2028', border: '#2b434c', ship: '#5fb8ea', fly: '#a9bcc2', way: '#ff7f9d', wayk: '#3a1220' }
    : { sea: '#a9d6dd', land: '#f8f7f2', wood: '#cfe3c8', park: '#dcedd1', sand: '#f5e4bb', plaza: '#efebe2', pier: '#ebe6da', bld: '#e6e0d5', bldl: '#d5cdbf', road: '#ffffff', big: '#fbe8b4', kase: '#d6cfc1', path: '#c2b393', rail: '#b0aaa0', text: '#1d3f48', halo: '#ffffff', border: '#d9d5cb', ship: '#1d62a8', fly: '#5b6670', way: '#d8345f', wayk: '#ffffff' });

  const json = async u => { const r = await fetch(u); if (!r.ok) throw new Error(u); return r.json(); };
  const built = {};
  M.cityData = id => (cities[id] ||= json(`data/map/${id}.json`).then(j => (built[id] = new HM.City(j))).catch(e => { delete cities[id]; throw e; }));
  M.cityNow = id => built[id];
  M.poiData = id => (pois[id] ||= json(`data/poi/${id}.json`).then(a => a.map(r => ({ k: r[0], at: [BB[id][0] + r[1] / 1e5, BB[id][1] + r[2] / 1e5], n: r[3], a: r[4], p: r[5] }))).catch(e => { delete pois[id]; throw e; }));
  M.overview = () => (ov ||= json('data/map/overview.json').then(o => { o.shipLL = HM.decodeLine(o.ship, o.ql); const c = [0]; for (let i = 1; i < o.shipLL.length; i++) c.push(c[i - 1] + HM.haversine(o.shipLL[i - 1], o.shipLL[i]) / 1000); o.shipKm = c; o.railLL = HM.decodeLine(o.rail, o.ql); o.roadLL = HM.decodeLine(o.road, o.ql); M.ov = o; return o; }));
  HM.cityOf = p => { if (!p || !HM.first()) return null; for (const k in BB) { const b = BB[k]; if (p[0] >= b[0] && p[0] <= b[2] && p[1] >= b[1] && p[1] <= b[3]) return k; } return null; };
  const BB = (HM.BB = { oslo: [10.64, 59.885, 10.805, 59.97], kirkenes: [29.85, 69.65, 30.14, 69.75], hammerfest: [23.6, 70.64, 23.76, 70.69], tromso: [18.88, 69.62, 19.05, 69.69], stokmarknes: [14.84, 68.54, 14.99, 68.59], svolvaer: [14.5, 68.21, 14.63, 68.26], bronnoysund: [12.05, 65.38, 12.27, 65.5], bodo: [14.32, 67.26, 14.47, 67.31], trondheim: [10.33, 63.4, 10.47, 63.46], alesund: [6.08, 62.45, 6.23, 62.49], bergen: [5.2, 60.285, 5.4, 60.415], malaga: [-4.515, 36.66, -4.345, 36.745], granada: [-3.65, 37.15, -3.55, 37.22] });

  /* ---- along the ship's track ---- */
  const kmOf = p => { const o = M.ov.ports[p]; let best = 0, bd = 1e9, near = o[2] / 1.0; for (let i = 0; i < M.ov.shipLL.length; i++) { if (Math.abs(M.ov.shipKm[i] - near) > 60) continue; const d = HM.haversine(M.ov.shipLL[i], o); if (d < bd) { bd = d; best = M.ov.shipKm[i]; } } return best; };
  M.pointAtKm = km => { const c = M.ov.shipKm, L = M.ov.shipLL; if (km <= 0) return L[0]; if (km >= c[c.length - 1]) return L[L.length - 1]; let a = 0, b = c.length - 1; while (b - a > 1) { const m = (a + b) >> 1; c[m] <= km ? (a = m) : (b = m); } const t = (km - c[a]) / (c[b] - c[a] || 1); return [L[a][0] + (L[b][0] - L[a][0]) * t, L[a][1] + (L[b][1] - L[a][1]) * t]; };
  M.shipTimes = () => { const L = HM.SHIP; if (M._line !== L) { M._line = L; M._st = L.map(p => ({ ...p, km: kmOf(p.local), a: p.arr && HM.tz.ms(p.arr, 'Europe/Oslo'), d: p.dep && HM.tz.ms(p.dep, 'Europe/Oslo') })); } return M._st; };
  M.shipAt = ms => { // where the ship should be by the timetable
    const T = M.shipTimes(); if (ms <= T[0].d) return { at: M.pointAtKm(T[0].km), port: T[0], km: T[0].km };
    for (let i = 0; i < T.length - 1; i++) { const p = T[i], q = T[i + 1]; if (p.a && ms >= p.a && ms <= p.d) return { at: M.pointAtKm(p.km), port: p, km: p.km }; if (ms > p.d && ms < q.a) { const t = (ms - p.d) / (q.a - p.d), km = p.km + (q.km - p.km) * t; return { at: M.pointAtKm(km), from: p, to: q, km }; } }
    const z = T[T.length - 1]; return { at: M.pointAtKm(z.km), port: z, km: z.km };
  };
  HM.arc = (a, b, n = 60) => { // great circle
    const R = Math.PI / 180, v = p => [Math.cos(p[1] * R) * Math.cos(p[0] * R), Math.cos(p[1] * R) * Math.sin(p[0] * R), Math.sin(p[1] * R)], A = v(a), B = v(b), w = Math.acos(Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2])); if (w < 1e-6) return [a, b];
    return Array.from({ length: n + 1 }, (_, i) => { const t = i / n, p = Math.sin((1 - t) * w) / Math.sin(w), q = Math.sin(t * w) / Math.sin(w), x = p * A[0] + q * B[0], y = p * A[1] + q * B[1], z = p * A[2] + q * B[2]; return [Math.atan2(y, x) / R, Math.atan2(z, Math.hypot(x, y)) / R]; });
  };

  /* ---- style ---- */
  const empty = FC([]);
  const data = { world: empty, norway: empty, borders: empty, legs: empty, ports: empty, cland: empty, cfill: empty, croad: empty, crail: empty, cbld: empty, route: empty, line: empty, poi: empty, me: empty };
  const W = (...z) => ['interpolate', ['exponential', 1.6], ['zoom'], ...z], cls = (...c) => ['in', ['get', 'c'], ['literal', c]];
  const FONT = ['Pretendard', 'Noto Sans KR', 'Apple SD Gothic Neo', 'sans-serif'];
  function style() {
    const p = PAL(), src = {}; for (const k in data) src[k] = { type: 'geojson', data: data[k], ...(k === 'croad' || k === 'cbld' || k === 'cfill' ? { tolerance: .2, maxzoom: 15 } : k === 'norway' ? { tolerance: .15, maxzoom: 11 } : {}) };
    src.world.attribution = '© OpenStreetMap 기여자, Overture Maps, Natural Earth';
    const fill = (id, s, c, x = {}) => ({ id, type: 'fill', source: s, paint: { 'fill-color': c, 'fill-antialias': true, ...x.paint }, ...(x.filter ? { filter: x.filter } : {}), ...(x.minzoom ? { minzoom: x.minzoom } : {}) });
    const line = (id, s, c, w, x = {}) => ({ id, type: 'line', source: s, layout: { 'line-cap': x.cap || 'round', 'line-join': 'round' }, paint: { 'line-color': c, 'line-width': w, ...x.paint }, ...(x.filter ? { filter: x.filter } : {}), ...(x.minzoom ? { minzoom: x.minzoom } : {}), ...(x.maxzoom ? { maxzoom: x.maxzoom } : {}) });
    const k = v => ['==', ['get', 'k'], v];
    return { version: 8, sources: src, layers: [
      { id: 'bg', type: 'background', paint: { 'background-color': p.sea } },
      fill('world', 'world', p.land), fill('norway', 'norway', p.land), line('borders', 'borders', p.border, 1),
      fill('c-land', 'cland', p.land), fill('c-wood', 'cfill', p.wood, { filter: k('wood') }), fill('c-park', 'cfill', p.park, { filter: k('park') }), fill('c-sand', 'cfill', p.sand, { filter: k('sand') }), fill('c-water', 'cfill', p.sea, { filter: k('water') }), line('c-stream', 'cfill', p.sea, W(12, .6, 17, 4), { filter: k('stream') }), fill('c-plaza', 'cfill', p.plaza, { filter: k('plaza') }), fill('c-pier', 'cfill', p.pier, { filter: k('pier') }),
      fill('c-bld', 'cbld', p.bld, { paint: { 'fill-outline-color': p.bldl, 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 13, 0, 13.8, 1] } }),
      line('c-path', 'croad', p.path, W(14, .7, 18, 3), { minzoom: 14, cap: 'butt', filter: cls('footway', 'path', 'track', 'bridleway', 'cycleway', 'unknown'), paint: { 'line-dasharray': [2.4, 1.4] } }),
      line('c-step', 'croad', p.path, W(14, 1.6, 18, 8), { minzoom: 14.4, cap: 'butt', filter: cls('steps'), paint: { 'line-dasharray': [.35, .3] } }),
      line('c-case', 'croad', p.kase, W(12, 1.4, 14, 3.4, 18, 24), { filter: cls('residential', 'living_street', 'unclassified', 'tertiary', 'secondary', 'primary', 'trunk', 'motorway', 'pedestrian') }),
      line('c-minor', 'croad', p.road, W(13, .5, 14, 1.3, 18, 9), { minzoom: 13, filter: cls('service') }),
      line('c-road', 'croad', p.road, W(12, .8, 14, 2.4, 18, 21), { filter: cls('residential', 'living_street', 'unclassified', 'tertiary', 'pedestrian') }),
      line('c-big', 'croad', p.big, W(11, 1.2, 14, 3.2, 18, 23), { filter: cls('secondary', 'primary', 'trunk', 'motorway') }),
      line('c-rail', 'crail', p.rail, W(11, 1, 16, 3), { cap: 'butt', paint: { 'line-dasharray': [3, 1.5] } }),
      { id: 'c-3d', type: 'fill-extrusion', source: 'cbld', minzoom: 14, layout: { visibility: M.tilt ? 'visible' : 'none' }, paint: { 'fill-extrusion-color': p.bld, 'fill-extrusion-height': ['case', ['>', ['get', 'h'], 0], ['get', 'h'], 9], 'fill-extrusion-opacity': .88 } },
      line('leg-fly', 'legs', p.fly, 2, { filter: k('flight'), cap: 'butt', paint: { 'line-dasharray': [2, 2] } }), line('leg-shipk', 'legs', p.halo, 6, { filter: k('ship'), paint: { 'line-opacity': .7 } }), line('leg-ship', 'legs', p.ship, 3.4, { filter: k('ship') }), line('leg-land', 'legs', p.way, 2.6, { filter: k('land') }),
      { id: 'c-name', type: 'symbol', source: 'croad', minzoom: 14.6, filter: ['all', ['!=', ['get', 'n'], ''], ['!', ['get', 'side']]], layout: { 'symbol-placement': 'line', 'text-field': ['get', 'n'], 'text-font': FONT, 'text-size': ['interpolate', ['linear'], ['zoom'], 14.6, 11, 18, 14], 'symbol-spacing': 320 }, paint: { 'text-color': p.text, 'text-opacity': .78, 'text-halo-color': p.halo, 'text-halo-width': 1.6 } },
      line('r-case', 'route', p.wayk, 9, { filter: ['!=', ['get', 'k'], 'air'] }), line('r-line', 'route', p.way, 5, { filter: k('walk') }), line('r-air', 'route', p.way, 3, { filter: k('air'), cap: 'butt', paint: { 'line-dasharray': [1.6, 1.6], 'line-opacity': .7 } }),
      { id: 'ports', type: 'circle', source: 'ports', minzoom: 2.9, paint: { 'circle-radius': ['case', ['get', 'big'], 5, 3], 'circle-color': p.halo, 'circle-stroke-color': p.ship, 'circle-stroke-width': 2 } },
      { id: 'port-big', type: 'symbol', source: 'ports', minzoom: 2.9, maxzoom: 5, filter: ['get', 'big'], layout: { 'text-field': ['get', 'n'], 'text-font': FONT, 'text-size': 13, 'text-offset': [-.7, -.2], 'text-anchor': 'right', 'text-optional': true }, paint: { 'text-color': p.text, 'text-halo-color': p.halo, 'text-halo-width': 1.8 } },
      { id: 'port-name', type: 'symbol', source: 'ports', minzoom: 5, layout: { 'text-field': ['get', 'n'], 'text-font': FONT, 'text-size': ['case', ['get', 'big'], 14, 12], 'text-offset': [.8, 0], 'text-anchor': 'left', 'text-optional': true, 'symbol-sort-key': ['case', ['get', 'big'], 0, 1] }, paint: { 'text-color': p.text, 'text-halo-color': p.halo, 'text-halo-width': 1.8 } },
      { id: 'poi', type: 'circle', source: 'poi', paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 13, 4, 16, 8], 'circle-color': p.way, 'circle-stroke-color': p.halo, 'circle-stroke-width': 2 } },
      { id: 'poi-name', type: 'symbol', source: 'poi', minzoom: 14.8, layout: { 'text-field': ['get', 'n'], 'text-font': FONT, 'text-size': 13, 'text-offset': [0, 1], 'text-anchor': 'top', 'text-optional': true, 'text-max-width': 9 }, paint: { 'text-color': p.text, 'text-halo-color': p.halo, 'text-halo-width': 1.8 } },
      { id: 'me-r', type: 'circle', source: 'me', paint: { 'circle-radius': 18, 'circle-color': '#1d62a8', 'circle-opacity': .18 } }, { id: 'me', type: 'circle', source: 'me', paint: { 'circle-radius': 7, 'circle-color': '#1d62a8', 'circle-stroke-color': '#fff', 'circle-stroke-width': 3 } },
    ] };
  }
  const set = (k, d) => { data[k] = d; map?.getSource(k)?.setData(d); };

  const script = u => new Promise((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = no; document.head.append(s); });
  M.init = () => (ready ||= (async () => {
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'vendor/maplibre-gl.css'; document.head.append(css);
    const [o] = await Promise.all([M.overview(), globalThis.maplibregl || script('vendor/maplibre-gl.js'), document.fonts?.load('16px Pretendard').catch(() => 0)]);
    data.world = FC([F(HM.decodePolys(o.world, o.qw, 0, 0))]); data.norway = FC(o.norway.map(p => F(HM.decodePolys([p], o.qn, 0, 0)))); data.borders = FC(o.borders.map(b => F(LS(HM.decodeLine(b, o.qw)))));
    data.ports = FC(M.shipTimes().map(p => F({ type: 'Point', coordinates: M.pointAtKm(p.km) }, { n: p.ko, big: !!p.city })));
    data.legs = legs();
    map = M.gl = new maplibregl.Map({ container: 'map', style: style(), center: [22, 50], zoom: 1.6, minZoom: .2, maxZoom: 18, maxPitch: 60, attributionControl: false, trackResize: false, dragRotate: false, pitchWithRotate: false, fadeDuration: 150 });
    map.addControl(new maplibregl.AttributionControl({ compact: true }), 'top-left'); setTimeout(() => { const a = $('#map .maplibregl-ctrl-attrib'); a?.removeAttribute('open'); a?.classList.remove('maplibregl-compact-show'); }, 7000); map.touchZoomRotate.disableRotation(); map.keyboard.disableRotation();
    map.on('click', e => { const f = map.queryRenderedFeatures([[e.point.x - 8, e.point.y - 8], [e.point.x + 8, e.point.y + 8]], { layers: ['poi', 'poi-name', 'ports'] })[0]; if (M.pick) { const x = f && f.layer.id !== 'ports' && JSON.parse(f.properties.j); return M.pick(x ? x.at : [e.lngLat.lng, e.lngLat.lat], x?.n); } if (f?.layer.id === 'ports') return HM.act.port?.({ n: f.properties.n }); if (f) HM.act.poi?.(JSON.parse(f.properties.j)); });
    map.on('dragstart', () => (M.follow = false)); map.on('moveend', () => tidyPins()); let zt = 0; map.on('zoom', () => { const n = performance.now(); if (n - zt > 160) { zt = n; tidyPins(); } }); map.on('error', e => console.warn('map', e.error?.message));
    await new Promise(r => (map.isStyleLoaded() ? r() : map.once('load', r)));
    const re = () => map.setStyle(style(), { diff: true }); matchMedia('(prefers-color-scheme: dark)').addEventListener('change', re); new MutationObserver(re).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    new ResizeObserver(() => { if ($('#map').clientWidth) map.resize(); else map.stop(); }).observe($('#map')); // while another tab is open the map keeps its size
    return map;
  })().catch(e => { ready = null; throw e; }));

  /* ---- the journey as a list of moves and stays, taken from the couple's own bookings ---- */
  M.journey = () => {
    const B = HM.store.all('bookings'), out = [];
    for (const b of B) {
      if (b.kind === 'flight' && b.from?.lat && b.to?.lat && b.dep && b.arr) out.push({ k: 'flight', a: HM.tz.ms(b.dep, b.from.tz || 'Europe/Oslo'), b: HM.tz.ms(b.arr, b.to.tz || 'Europe/Oslo'), n: `${b.title}편으로 ${b.from.name} → ${b.to.name}`, c: HM.arc([b.from.lon, b.from.lat], [b.to.lon, b.to.lat]), z: HM.haversine([b.from.lon, b.from.lat], [b.to.lon, b.to.lat]) > 3e6 ? 2.7 : 4.2 });
      if (b.kind === 'ship' && M.ov) { const T = M.shipTimes(); out.push({ k: 'ship', a: T[0].d, b: T[T.length - 1].a, n: '하빌라 키르케네스 → 베르겐', c: M.ov.shipLL, z: 5.3 }); }
    }
    return out.filter(s => s.b > s.a).sort((x, y) => x.a - y.a);
  };
  const legs = () => FC([...M.journey().map(s => F(LS(s.c), { k: s.k })), F(LS(M.ov.railLL), { k: 'land' }), F(LS(M.ov.roadLL), { k: 'land' })]);
  M.refreshLegs = () => { if (map) set('legs', legs()); };

  const clearMarks = () => { marks.forEach(m => m.remove()); marks = []; };
  const mark = (at, html, cl, click, anchor = 'center', offset = [0, 0]) => { const el = document.createElement(click ? 'button' : 'div'); el.className = cl; el.innerHTML = html; if (click) { el.type = 'button'; el.addEventListener('click', e => { e.stopPropagation(); click(); }); } const m = new maplibregl.Marker({ element: el, anchor, offset }).setLngLat(at).addTo(map); marks.push(m); return m; };
  const pad = (x = 34, top = 84, low = 0) => { const b = $('#mapPanel'), w = innerWidth >= 1000, H = $('#map').clientHeight; if (!w) return { top, left: x, right: x, bottom: Math.max(24, Math.min((b?.offsetHeight || 0) + 22 + low, H - top - 90)) }; const h = b?.offsetHeight || 0, X = $('#map').clientWidth, side = h && (X - 400 - x) * (H - top - 40) > (X - 2 * x) * (H - top - h - 50); return { top, right: x, left: side ? 396 + x : x, bottom: h && !side ? h + 50 : 40 }; };
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const box = pts => pts.reduce((b, p) => [[Math.min(b[0][0], p[0]), Math.min(b[0][1], p[1])], [Math.max(b[1][0], p[0]), Math.max(b[1][1], p[1])]], [[180, 90], [-180, -90]]);
  /* The panel covers part of the map, so the camera is always padded: the middle of the points lands in the middle of what can be seen. */
  const RAD = Math.PI / 180, merc = ([x, y]) => [(x + 180) / 360, .5 - Math.log(Math.tan(Math.PI / 4 + y * RAD / 2)) / (2 * Math.PI)], geo = (x, y) => [x * 360 - 180, Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) / RAD];
  const aim = (b, P, max = 16) => { const m = $('#map'), [x0, y1] = merc(b[0]), [x1, y0] = merc(b[1]), z = Math.log2(Math.min((m.clientWidth - P.left - P.right) / (x1 - x0 || 1e-9), (m.clientHeight - P.top - P.bottom) / (y1 - y0 || 1e-9)) / 512); return { center: geo((x0 + x1) / 2, (y0 + y1) / 2), zoom: Math.min(max, z), padding: P }; };
  const NOPAD = { top: 0, bottom: 0, left: 0, right: 0 }, room = () => { const p = pad(66, 112, 26); if (innerWidth < 1000) { p.left = 72; p.right = 84; } return p; };
  /* whole-world views: the same aim without lasting padding, because the map refuses to move past the poles */
  const wide = (b, P) => { const a = aim(b, P), [x, y] = merc(a.center), k = 512 * 2 ** a.zoom; return { center: geo(x - (P.left - P.right) / 2 / k, y - (P.top - P.bottom) / 2 / k), zoom: a.zoom, padding: NOPAD }; };
  const lean = () => ({ pitch: M.tilt && M.view === 'city' ? 52 : 0, bearing: M.tilt && M.view === 'city' ? -18 : 0 });
  // a hidden map has no size to fit anything into: remember that it still has to move
  const move = (M.move = o => { if ($('#map').clientWidth) map.easeTo(o); else M.missed = true; });
  M.fit = (pts, o = {}) => { M.last = pts; move({ ...(M.view === 'city' ? aim(box(pts), room(), o.maxZoom || 16) : wide(box(pts), pad(66, 112, 26))), ...lean(), duration: calm() ? 0 : 1100 }); };

  M.showJourney = async area => {
    await M.init(); M.stop(); M.view = 'journey'; M.city = null; map.setMaxBounds(null); set('route', empty); set('poi', empty); clearMarks();
    if (!M.moverOff) { mover?.remove(); mover = null; }
    const ship = area === 'ship', J = Object.entries(HM.LEGS).filter(([k]) => !ship && k !== 'havila');
    for (const [k, l] of J) { const side = { bergen: 'right', malaga: 'top', home: 'top' }[k] || 'left'; mark(l.at, `<i class="L-${k}"></i><b>${k === 'home' ? '인천' : l.ko}</b>`, `pin-city ${side[0]}`, k === 'home' ? null : () => HM.act.mapcity({ city: k }), side, side === 'top' ? [0, k === 'home' ? 26 : 10] : [0, 0]); }
    if (!area || area === 'all') mark([51.60131, 25.27081], '<i class="L-home"></i><b>도하</b>', 'pin-city t', null, 'top', [0, 8]);
    const B = { all: [[-20, 22], [130, 71.4]], norway: [[4.5, 58.8], [31.5, 71.2]], ship: [[3.4, 60], [31.6, 71.3]] }[area || 'all'];
    move({ ...wide(B, pad()), ...lean(), duration: calm() ? 0 : 1200 });
  };

  /* ---- city streets ---- */
  let shown;
  M.loadCity = async id => {
    const c = await M.cityData(id); await M.init(); if (shown === id) return c; shown = id;
    const j = c.j, q = j.q, O = [c.ox, c.oy], pl = (a, k) => (a?.length ? [F(HM.decodePolys(a, q, ...O), { k })] : []);
    const [w, s, e, n] = c.ext, x = .02;
    set('cland', FC([F({ type: 'Polygon', coordinates: [[[w - x, s - x], [e + x, s - x], [e + x, n + x], [w - x, n + x], [w - x, s - x]]] })]));
    set('cfill', FC([...pl(j.wood, 'wood'), ...pl(j.park, 'park'), ...pl(j.sand, 'sand'), ...pl(j.water, 'water'), ...pl(j.plaza, 'plaza'), ...pl(j.pier, 'pier'), ...(j.stream || []).map(l => F(LS(HM.decodeLine(l, q, ...O)), { k: 'stream' }))]));
    set('croad', FC(c.E.map(d => { const r = []; for (let i = 0; i < d.p.length; i += 2) r.push(c.toLL(d.p[i], d.p[i + 1])); return F(LS(r), { c: d.c, n: d.n, side: d.side }); })));
    set('crail', FC(j.rail.flatMap(r => r.slice(1).map(l => F(LS(HM.decodeLine(l, q, ...O)), { k: r[0] })))));
    set('cbld', FC(j.bld.map(b => F(HM.decodePolys([b.slice(1)], q, ...O), { h: b[0] }))));
    return c;
  };
  M.showCity = async (id, o = {}) => {
    M.busy?.(true); let c; try { c = await M.loadCity(id); } finally { M.busy?.(false); }
    M.stop(); M.view = 'city'; M.city = id; mover?.remove(); mover = null; clearMarks(); set('route', empty);
    const [w, s, e, n] = c.ext, far = map.getZoom() < 9 || HM.haversine(map.getCenter().toArray(), HM.CITY[id].c) > 3e4;
    map.setMaxBounds(null); M.panel?.(); const lock = () => { if (M.city === id && M.view === 'city') map.setMaxBounds([[w - .06, s - .05], [e + .06, n + .05]]); };
    const pts = o.pts?.length ? o.pts : null;
    if (far) map.jumpTo({ center: HM.CITY[id].c, zoom: HM.CITY[id].z - 1.4 });
    M.last = null; pts ? M.fit(pts) : move({ center: HM.CITY[id].c, zoom: HM.CITY[id].z, ...o.at, padding: pad(), ...lean(), duration: calm() ? 0 : 900 });
    map.once('moveend', lock); M.showPoi(); return c;
  };
  M.stops = (list, on) => { clearMarks(); list.forEach((s, i) => mark([s.lon, s.lat], `<b>${s.mark ?? s.no ?? i + 1}</b><span>${esc(s.name)}</span>`, `pin-stop${s.idea ? ' idea' : ''}${s.sel ? ' sel' : ''}`, () => (M.pick ? M.pick([s.lon, s.lat], s.name) : on(s)))); tidyPins(); };
  /* names that would sit on top of each other are hidden until there is room */
  const tidyPins = () => { if (!map) return; const P = marks.map(m => ({ el: m.getElement(), p: map.project(m.getLngLat()) })).filter(x => x.el.classList.contains('pin-stop')), hit = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1], used = P.map(({ p }) => [p.x - 15, p.y - 15, p.x + 15, p.y + 15]); P.map((x, i) => [x, i]).sort(([a], [b]) => (b.el.classList.contains('sel') - a.el.classList.contains('sel')) || (a.el.classList.contains('idea') - b.el.classList.contains('idea'))).forEach(([{ el, p }, i]) => { const s = el.querySelector('span'), w = (s.w ||= s.offsetWidth || 90) / 2, r = [p.x - w, p.y + 18, p.x + w, p.y + 42], bad = used.some((u, j) => j !== i && hit(r, u)); s.style.visibility = bad ? 'hidden' : ''; if (!bad) used.push(r); }); };
  /* the pin while a place is being chosen; it can be dragged */
  let pin; M.pin = at => { if (!at) { pin?.remove(); pin = null; return; } if (!pin) { const el = document.createElement('div'); el.className = 'pin-pick'; el.innerHTML = `<b>${HM.ic('map')}</b>`; pin = new maplibregl.Marker({ element: el, anchor: 'bottom', draggable: true }).setLngLat(at).addTo(map); pin.on('dragend', () => { const p = pin.getLngLat(); M.pick?.([p.lng, p.lat]); }); } pin.setLngLat(at); };
  M.lines = parts => set('route', FC(parts.map(p => F(LS(p.c), { k: p.k || 'walk' }))));
  M.showPoi = async () => {
    if (!M.city || !M.poi.size) return set('poi', empty); const id = M.city, a = await M.poiData(id); if (id !== M.city) return;
    const on = new Set([...M.poi].map(k => HM.POI[k][1])); set('poi', FC(a.filter(p => on.has(p.k)).map(p => F({ type: 'Point', coordinates: p.at }, { n: p.n || Object.values(HM.POI)[p.k][0], j: JSON.stringify(p) }))));
  };
  M.near = async (id, key, at) => (await M.poiData(id)).filter(p => p.k === HM.POI[key][1]).map(p => ({ ...p, d: HM.haversine(at, p.at) })).sort((a, b) => a.d - b.d);
  M.setTilt = on => { M.tilt = on; map.setLayoutProperty('c-3d', 'visibility', on ? 'visible' : 'none'); const C = HM.CITY[M.city], a = M.last ? aim(box(M.last), room()) : { center: C.c, zoom: C.z, padding: pad() }, near = on && a.zoom < 15; move({ ...a, ...(near ? { center: M.last?.[0] || C.c, zoom: 15.2 } : {}), ...lean(), duration: calm() ? 0 : 900 }); };

  /* ---- where am I (app only) ---- */
  M.meAt = at => { M.me = at; set('me', FC([F({ type: 'Point', coordinates: at })])); };
  M.locate = () => new Promise((ok, no) => { if (!HM.native && !navigator.geolocation) return no(); navigator.geolocation.getCurrentPosition(p => { const at = [p.coords.longitude, p.coords.latitude]; M.meAt(at); ok(at); }, no, { enableHighAccuracy: true, timeout: 15000, maximumAge: 20000 }); });

  /* ---- playback: one slider from the wedding weekend to home ---- */
  const ICON = { flight: '<svg viewBox="0 0 24 24"><path d="M12 2c1.2 0 1.8 1.4 1.8 3v4.3l7.2 4.6v2.2l-7.2-2.3v4.6l2.2 1.6V22L12 20.8 8 22v-2l2.2-1.6v-4.6L3 16.1v-2.2l7.2-4.6V5c0-1.6.6-3 1.8-3Z" fill="currentColor"/></svg>', ship: '<svg viewBox="0 0 24 24"><path d="M5 11V7h3V4h6v3h3l2 4 3 1-2.6 6.4c-1.2 0-2-.8-2.6-1.4-.8.8-1.7 1.4-2.9 1.4S11.8 17.8 11 17c-.8.8-1.7 1.4-2.9 1.4S6 17.8 5.2 17c-.5.5-1 1-1.7 1.3L1.5 12 5 11Zm2-2v1.4l5-1.4 4.6 1.3L16 9H7Z" fill="currentColor"/></svg>', stay: '<svg viewBox="0 0 24 24"><path d="M12 21S4 15.6 4 9.8A4.6 4.6 0 0 1 12 6.7 4.6 4.6 0 0 1 20 9.8C20 15.6 12 21 12 21Z" fill="currentColor"/></svg>' };
  const story = () => {
    const J = M.journey(); if (!J.length) return null; const out = []; let w = 0; const T = J[J.length - 1].b;
    J.forEach((s, i) => { const d = s.k === 'ship' ? 14 : Math.max(1.6, Math.min(3.4, (s.b - s.a) / 36e5 * .42)); out.push({ ...s, w0: w, w1: (w += d) }); const nx = J[i + 1]; if (nx) { const h = (nx.a - s.b) / 36e5, at = s.c[s.c.length - 1], leg = h > 9 ? Object.entries(HM.LEGS).filter(([k]) => k !== 'home' && k !== 'havila').map(([k, l]) => [HM.haversine(at, l.at), l.name]).sort((a, b) => a[0] - b[0])[0][1] : ''; out.push({ k: 'stay', a: s.b, b: nx.a, n: leg ? `${leg}에서 ${HM.dur(Math.round(h) * 60)}` : `환승 ${HM.dur((nx.a - s.b) / 6e4)}`, c: [at, nx.c[0]], z: leg ? 6.4 : 4, w0: w, w1: (w += leg ? 1.5 : .8) }); } });
    return { S: out, W: w, T };
  };
  const along = (s, t) => { // position on a polyline by length share
    if (s.k === 'ship') return M.shipAt(s.a + (s.b - s.a) * t).at; const c = s.c; if (s.k === 'stay') return [c[0][0] + (c[1][0] - c[0][0]) * t, c[0][1] + (c[1][1] - c[0][1]) * t];
    const x = t * (c.length - 1), i = Math.min(c.length - 2, Math.floor(x)); return [c[i][0] + (c[i + 1][0] - c[i][0]) * (x - i), c[i][1] + (c[i + 1][1] - c[i][1]) * (x - i)];
  };
  const moverEl = () => { if (!mover) { const el = document.createElement('div'); el.className = 'mover'; mover = new maplibregl.Marker({ element: el }).setLngLat([0, 0]).addTo(map); } return mover.getElement(); };
  M.shipMark = ms => { const el = moverEl(); if (el.dataset.m !== 'ship') { el.dataset.m = 'ship'; el.innerHTML = `<div>${ICON.ship}</div>`; } mover.setLngLat(M.shipAt(ms).at); };
  M.seek = (f, cam = true, dt = .016) => {
    const st = M._story ||= story(); if (!st) return; prog = Math.max(0, Math.min(1, f)); const w = prog * st.W, s = st.S.find(x => w <= x.w1) || st.S[st.S.length - 1], t = Math.max(0, Math.min(1, (w - s.w0) / (s.w1 - s.w0))), at = along(s, t), ms = s.a + (s.b - s.a) * t;
    const el = moverEl(); if (el.dataset.m !== s.k) { el.dataset.m = s.k; el.innerHTML = `<div>${ICON[s.k]}</div>`; }
    const nx = along(s, Math.min(1, t + .02)), a = map.project(at), b = map.project(nx); if (s.k === 'flight' && t < .98) el.firstChild.style.transform = `rotate(${Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI + 90}deg)`; else el.firstChild.style.transform = '';
    mover.setLngLat(at); const eu = HM.tz.at(ms, s.k === 'flight' && (at[0] > 60) ? 'Asia/Seoul' : 'Europe/Oslo'), sh = s.k === 'ship' ? M.shipAt(ms) : null;
    M.onseek?.({ p: prog, date: eu.date, time: eu.time, text: sh ? (sh.port ? `${sh.port.ko} 정박 중` : `${sh.from.ko} → ${sh.to.ko}`) : s.n, k: s.k });
    if (cam) { const c = map.getCenter(), z = map.getZoom(), k = playing ? 1 - Math.exp(-dt * 6) : 1; map.jumpTo({ center: [c.lng + (at[0] - c.lng) * k, c.lat + (at[1] - c.lat) * k], zoom: z + (s.z - z) * (playing ? 1 - Math.exp(-dt * 2.2) : 1), padding: pad() }); }
  };
  M.play = async () => {
    await M.init(); if (M.view !== 'journey') await M.showJourney(); M._story = story(); if (!M._story) return HM.toast('항공편이나 배 예약을 넣으면 여정을 볼 수 있어요'); if (prog >= 1) prog = 0; map.setMaxBounds(null); marks.forEach(m => m.getElement().classList.add('dim'));
    playing = 1; M.follow = true; let last = performance.now(); M.onplay?.(true);
    const tick = now => { if (!playing) return; const dt = Math.min(60, now - last) / 1000; last = now; M.seek(prog + dt / M._story.W, M.follow, dt); if (prog >= 1) return M.stop(); requestAnimationFrame(tick); }; requestAnimationFrame(tick);
  };
  M.stop = () => { if (!playing) return; playing = 0; marks.forEach(m => m.getElement().classList.remove('dim')); M.onplay?.(false); };
  M.isPlaying = () => !!playing; M.progress = () => prog; M.resetStory = () => (M._story = null);
  M.raw = () => map;
})();
