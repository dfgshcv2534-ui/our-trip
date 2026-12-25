/* Where the two of us have been: names of places, and two drawn maps to colour in, Korea by 시·군 and the world by country. All offline. */
(function () {
  const HM = (globalThis.HM = globalThis.HM || {});
  const { $, $$, esc } = HM, D = HM.date, S = HM.store, ic = HM.ic, ui = HM.ui, A = HM.act;
  const json = async u => { const r = await fetch(u); if (!r.ok) throw new Error(u); return r.json(); }, once = f => { let p; return () => (p ||= f().catch(e => { p = null; throw e; })); };

  /* ---------- names ---------- */
  const bare = s => String(s || '').normalize('NFC').toLowerCase().replace(/[\s·.,'"’()\-]/g, ''), cut = n => n.replace(/^(강원|경남) (?=고성)/, '');
  const names = once(async () => {
    const p = await json('data/places.json'), L = [], U = p.u, C = p.c, add = (n, o, w, ...more) => L.push({ n, ...o, w, _k: [n, ...more].map(x => bare(cut(x))) });
    add('제주도', { c: 'KR', u: '제주시|서귀포시', lat: 33.38, lon: 126.55, sub: '섬 전체' }, 9);
    U.forEach(([r, n, lon, lat]) => add(n, { c: 'KR', u: n, lat, lon, sub: r === n ? '한국' : r }, 8));
    for (let i = 0; i < p.s.length; i += 4) add(p.s[i], { c: 'KR', u: U[p.s[i + 1]][1], lat: p.s[i + 2], lon: p.s[i + 3], sub: cut(U[p.s[i + 1]][1]) }, 6);
    for (const [c, L2] of Object.entries(p.w)) for (let i = 0, k = 0; i < L2.length; i += 3, k++) { const [n, ...alt] = L2[i].split(','); add(n, { c, lat: L2[i + 1], lon: L2[i + 2], sub: C[c]?.[0] || '' }, Math.max(3, 7 - k * .1), ...alt); }
    for (const [c, [n, lat, lon]] of Object.entries(C)) if (c !== 'KR') add(n, { c, lat, lon, sub: '나라' }, 7.5);
    for (let i = 0; i < p.t.length; i += 4) { const [r, n] = U[p.t[i + 1]]; add(p.t[i], { c: 'KR', u: n, lat: p.t[i + 2], lon: p.t[i + 3], sub: `${r === n ? '' : r + ' '}${cut(n)}` }, 1); }
    HM.countries = Object.fromEntries(Object.entries(C).map(([c, x]) => [c, x[0]])); return (list = L);
  });
  let list = null; HM.countries = {};
  HM.placeNames = names;
  // typed letter by letter: the start of a name first, then anywhere inside it; "osaka" is matched by its sound
  HM.placeFind = (q, max = 8) => {
    const k = bare(q); if (!list || !k) return []; const out = [], snd = /^[a-z]{3,}$/.test(k) ? HM.sound(k) : '';
    for (const x of list) { let s = 0; for (const n of x._k) s = Math.max(s, n === k ? 40 : n.startsWith(k) ? 20 - Math.min(9, n.length - k.length) : k.length > 1 && n.includes(k) ? 6 : k.length > 2 && k.startsWith(n) && n.length > 1 ? 4 : 0); if (!s && snd && x.c !== 'KR') { const t = (x._d ||= HM.sound(x.n)); if (t === snd) s = 30; else if (snd.length > 3 && t.startsWith(snd)) s = 12; } if (s) out.push([s + x.w, x]); }
    const seen = new Set(); return out.sort((a, b) => b[0] - a[0]).map(o => o[1]).filter(x => { const id = x.n + x.sub; return !seen.has(id) && seen.add(id); }).slice(0, max);
  };
  HM.placeKeep = x => ({ n: x.n, c: x.c || null, ...(x.u ? { u: x.u } : {}), ...(x.lat != null ? { lat: x.lat, lon: x.lon } : {}) });

  /* ---------- the two maps ---------- */
  const cos = Math.cos(36 * Math.PI / 180), mil = la => 1.25 * Math.log(Math.tan(Math.PI / 4 + .4 * la * Math.PI / 180)), T0 = mil(83);
  const PJ = { kr: ([x, y]) => (x > 130.3 ? [(x - 130.3) * cos * 62 + 384, (38.65 - y) * 62 + 12] : [(x - 124.55) * cos * 100, (38.65 - y) * 100]), world: ([x, y]) => [(x + 31) / 360 * 1000, (T0 - mil(Math.max(-60, Math.min(83, y)))) / (2 * Math.PI) * 1000] };
  const BOX = { kr: [0, 0, 462, 560], world: [12, 28, 1040, 560] };
  const open = (rows, q, ox, oy, pj, id) => rows.map(r => {
    const [id2, name, lon, lat, polys] = id(r), rings = polys.flatMap(P => P.map(a => { const o = []; let x = 0, y = 0; for (let i = 0; i < a.length; i += 2) { x += a[i]; y += a[i + 1]; o.push([ox + x / q, oy + y / q]); } return o; }));
    const R = rings.map(o => o.map(pj)), b = [1e9, 1e9, -1e9, -1e9]; for (const o of R) for (const [x, y] of o) { if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (x > b[2]) b[2] = x; if (y > b[3]) b[3] = y; }
    return { id: id2, name, at: pj([lon, lat]), rings, R, b, d: R.map(o => 'M' + o.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z').join('') };
  });
  let maps = null;
  const load = (HM.atlasLoad = once(async () => { const [k, w] = await Promise.all([json('data/map/korea.json'), json('data/map/world.json')]); return (maps = { kr: open(k.u, k.q, ...k.o, PJ.kr, r => [r[1], cut(r[1]), r[2], r[3], r[4]]), world: open(w.c, w.q, 0, 0, PJ.world, r => r) }); }));
  const has = (rings, x, y) => { let c = false; for (const r of rings) for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [a, b] = r[i], [p, q] = r[j]; if (b > y !== q > y && x < (p - a) * (y - b) / (q - b) + a) c = !c; } return c; };
  const far = (rings, x, y, k = 1) => { let m = 1e9; for (const r of rings) for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [a, b] = r[i], [p, q] = r[j], dx = (p - a) * k, dy = q - b, t = Math.max(0, Math.min(1, ((x - a) * k * dx + (y - b) * dy) / (dx * dx + dy * dy || 1))); m = Math.min(m, Math.hypot((x - a) * k - t * dx, y - b - t * dy)); } return m; };
  // where a photo was taken: the 시·군 in Korea, the country elsewhere; a spot just off the coast still counts
  HM.placeAt = async (lon, lat) => {
    const m = await load(); await names().catch(() => 0); const k = Math.cos(lat * Math.PI / 180), near = (L, x, y, max) => { const hit = L.find(u => has(u.rings, x, y)); if (hit) return hit; let b = null, d = max; for (const u of L) { const z = far(u.rings, x, y, k); if (z < d) { d = z; b = u; } } return b; };
    if (lon > 124 && lon < 132 && lat > 32.9 && lat < 38.7) { const u = near(m.kr, lon, lat, .12); if (u && !(lat > 37.95 && lon < 126.6 && !has(u.rings, lon, lat))) return { n: u.name, c: 'KR', u: u.id, lat, lon }; }
    const c = near(m.world, lon < -31 ? lon + 360 : lon, lat, .5); if (!c || c.id === 'KR') return null;
    let best = null, bd = 60; for (const x of list || []) if (x.c === c.id && x.sub !== '나라') { const d = HM.haversine([lon, lat], [x.lon, x.lat]) / 1000; if (d < bd) { bd = d; best = x; } }
    return best ? HM.placeKeep(best) : { n: c.name, c: c.id, lat, lon };
  };

  /* ---------- how often, and with which trip ---------- */
  const unitsOf = (w, side) => (side === 'kr' ? (w.c === 'KR' && w.u ? w.u.split('|') : []) : w.c ? [w.c] : []);
  HM.been = side => { // id -> {n: visits, plan, trips: newest first}
    const now = D.today(), m = new Map(); for (const t of S.trips().filter(t => t.start).sort((a, b) => (a.start < b.start ? 1 : -1))) for (const id of new Set(HM.whereOf(t).flatMap(w => unitsOf(w, side)))) { const e = m.get(id) || { n: 0, trips: [] }; if (t.start <= now) e.n++; e.trips.push(t); m.set(id, e); }
    if (side === 'world') m.delete('KR'); return m;
  };

  /* ---------- the picture: placed by `<div data-atlas>`, drawn and redrawn here ---------- */
  const V = {}; let shots = {};
  const vb = (side, W, H) => { const v = (V[side] ||= { k: 1, x: 0, y: 0 }), [bx, by, bw, bh] = v.box || BOX[side], s = Math.max(bw / W, bh / H) / v.k, w = W * s, h = H * s, mx = bx + bw / 2 + v.x, my = by + bh / 2 + v.y; return { x: mx - w / 2, y: my - h / 2, w, h, s }; };
  const level = n => (n > 2 ? 3 : n);
  const paint = e => {
    const { side, only } = e.dataset, W = e.clientWidth, H = e.clientHeight; if (!maps || !W) return; const M = maps[side], B = HM.been(side), svg = e.querySelector('svg'), fill = ui.atPhoto && !only, box = vb(side, W, H);
    // colours
    let clip = '', pics = ''; for (const p of $$('path[data-u]', svg)) { const b = B.get(p.dataset.u), c = b ? (b.n ? 'v' + level(b.n) : 'pl') : ''; if (p.getAttribute('class') !== c) p.setAttribute('class', c); }
    if (fill) for (const u of M) { const b = B.get(u.id), key = b?.n && HM.tripShot(b.trips.find(t => t.start <= D.today())); if (!key) continue; const src = shots[key]; if (src === undefined) { shots[key] = ''; HM.photo?.thumb(key).then(x => { if (x) { shots[key] = x; HM.atlasDraw(); } }).catch(() => 0); } if (!src) continue; const i = M.indexOf(u), pad = side === 'kr' ? 0 : .5; clip += `<clipPath id="k${side}${i}"><path d="${u.d}"/></clipPath>`; pics += `<image href="${esc(src)}" x="${(u.b[0] - pad).toFixed(1)}" y="${(u.b[1] - pad).toFixed(1)}" width="${(u.b[2] - u.b[0] + 2 * pad).toFixed(1)}" height="${(u.b[3] - u.b[1] + 2 * pad).toFixed(1)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#k${side}${i})"/>`; }
    const P = svg.querySelector('.ph'); if (P.dataset.s !== clip.length + pics) { P.dataset.s = clip.length + pics; P.innerHTML = clip + pics; }
    draw(e, box, B, M);
  };
  /* names and dots keep their size on the screen whatever the zoom, and give way to each other */
  const draw = (e, box, B, M) => {
    const { side, only } = e.dataset, svg = e.querySelector('svg'), s = box.s, W = e.clientWidth, H = e.clientHeight; svg.setAttribute('viewBox', [box.x, box.y, box.w, box.h].map(n => n.toFixed(2)).join(' ')); svg.style.setProperty('--s', s.toFixed(4)); e.style.touchAction = V[side].k > 1.02 ? 'none' : 'pan-y';
    const X = p => [(p[0] - box.x) / s, (p[1] - box.y) / s], used = [], fits = (x, y, w, h) => { if (x < 2 || y < 8 || x + w > W - 2 || y + h > H - 2 || used.some(r => x < r[2] && x + w > r[0] && y < r[3] && y + h > r[1])) return false; used.push([x, y, x + w, y + h]); return true; };
    let dots = '', labs = ''; const now = D.today(), trips = only ? S.trips().filter(t => t.id === only) : S.trips(), pts = new Map();
    for (const t of trips) for (const w of HM.whereOf(t)) if (w.lat != null && (side === 'kr') === (w.c === 'KR')) { const old = pts.get(w.n); if (!old || (old.plan && t.start <= now)) pts.set(w.n, { ...w, plan: t.start > now }); }
    const near = V[side].k >= (side === 'world' ? 3 : 1.8) || only, r = side === 'world' && !only ? 3.2 : 4.2; const D2 = [...pts.values()].map(w => ({ w, p: PJ[side]([side === 'world' && w.lon < -31 ? w.lon + 360 : w.lon, w.lat]) }));
    if (near) for (const { w, p } of D2) { const [x, y] = X(p); if (x > 0 && y > 0 && x < W && y < H) dots += `<circle cx="${p[0].toFixed(2)}" cy="${p[1].toFixed(2)}" r="${(r * s).toFixed(3)}"${w.plan ? ' class="pl"' : ''}/>`; }
    const say = (t, p, dy) => { const f = 11.5, w = t.length * f * .96 + 4, [x, y] = X(p); if (!fits(x - w / 2, y + dy - f * .8, w, f * 1.25)) return false; labs += `<text x="${p[0].toFixed(2)}" y="${(p[1] + dy * s).toFixed(2)}" font-size="${(f * s).toFixed(3)}" stroke-width="${(3 * s).toFixed(3)}">${esc(t)}</text>`; return true; };
    // a name wider than its place goes below or above it, so that the colour can be seen
    const name = (u, t) => { const [x0, y0, x1, y1] = u.b, c = [(x0 + x1) / 2, u.at[1]]; if ((x1 - x0) / s > t.length * 11 + 16) say(t, u.at, 4); else say(t, c, (y1 - c[1]) / s + 12) || say(t, c, (y0 - c[1]) / s - 4) || say(t, u.at, 4); };
    const V2 = M.filter(u => B.has(u.id) && (!only || B.get(u.id).trips.some(t => t.id === only))).sort((a, b) => B.get(b.id).n - B.get(a.id).n || (a.id === '서귀포시') - (b.id === '서귀포시'));
    if (side === 'kr' && !(only || V[side].k >= 3)) for (const u of V2) name(u, HM.shortPlace(u.name)); else if (near) for (const { w, p } of D2) say(HM.shortPlace(w.n), p, 16);
    if (side === 'world' && !only) for (const u of V2) near ? say(u.name, u.at, -10) : name(u, u.name);
    const g = svg.querySelector('.tp'); g.innerHTML = dots + labs; const z = e.querySelector('[data-z="0"]'); if (z) z.hidden = V[side].k <= 1.02;
  };
  const clamp = side => { const v = V[side], [, , bw, bh] = v.box || BOX[side], m = 1 - 1 / v.k; v.k = Math.min(14, Math.max(1, v.k)); if (v.k <= 1.001) v.k = 1; v.x = Math.max(-bw / 2 * m - (v.k > 1 ? 10 : 0), Math.min(bw / 2 * m + (v.k > 1 ? 10 : 0), v.x)); v.y = Math.max(-bh / 2 * m - (v.k > 1 ? 10 : 0), Math.min(bh / 2 * m + (v.k > 1 ? 10 : 0), v.y)); };
  const build = e => {
    const { side, only } = e.dataset, M = maps[side]; e.innerHTML = `<svg preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><g class="ld">${M.map(u => `<path data-u="${esc(u.id)}" d="${u.d}"/>`).join('')}</g><g class="ph"></g><g class="ln">${side === 'kr' ? '<path d="M372 100V130M372 100H440" class="ins"/>' : ''}</g><g class="tp"></g></svg>${only ? '' : `<div class="atz"><button type="button" data-z="1" aria-label="지도 크게">${ic('plus')}</button><button type="button" data-z="-1" aria-label="지도 작게"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg></button><button type="button" data-z="0" aria-label="처음 크기로" hidden>${ic('target')}</button></div>`}`;
    const v = (V[side] ||= { k: 1, x: 0, y: 0 }); if (only) { const t = S.trips().find(x => x.id === only), P = t ? HM.whereOf(t).filter(w => w.lat != null && (side === 'kr') === (w.c === 'KR')).map(w => PJ[side]([side === 'world' && w.lon < -31 ? w.lon + 360 : w.lon, w.lat])) : []; const least = side === 'kr' ? 150 : 90; V[side] = { k: 1, x: 0, y: 0 }; if (P.length) { const a = [0, 1].map(i => Math.min(...P.map(p => p[i]))), b = [0, 1].map(i => Math.max(...P.map(p => p[i]))), w = Math.max(least, (b[0] - a[0]) * 1.45), h = Math.max(least * .62, (b[1] - a[1]) * 1.6); V[side].box = [(a[0] + b[0] - w) / 2, (a[1] + b[1] - h) / 2, w, h]; } return; }
    delete v.box; const at = new Map(); let moved = 0, queued = 0; const again = () => { clamp(side); if (queued) return; queued = requestAnimationFrame(() => { queued = 0; draw(e, vb(side, e.clientWidth, e.clientHeight), HM.been(side), M); }); };
    const zoom = (f, cx = e.clientWidth / 2, cy = e.clientHeight / 2) => { const a = vb(side, e.clientWidth, e.clientHeight), px = a.x + cx * a.s, py = a.y + cy * a.s; v.k = Math.min(14, Math.max(1, v.k * f)); const b = vb(side, e.clientWidth, e.clientHeight); v.x += px - (b.x + cx * b.s); v.y += py - (b.y + cy * b.s); again(); };
    // a step in by the button goes to where most of the trips are, as long as nobody has moved the map by hand
    const aim = f => { if (v.own) return; const P = S.trips().flatMap(t => HM.whereOf(t)).filter(w => w.lat != null && (side === 'kr') === (w.c === 'KR')).map(w => PJ[side]([side === 'world' && w.lon < -31 ? w.lon + 360 : w.lon, w.lat])); if (!P.length) return; const [x, y, w, h] = BOX[side], b = vb(side, e.clientWidth, e.clientHeight), c = [b.x + b.w / 2, b.y + b.h / 2], by = p => P.filter(q => Math.abs(q[0] - p[0]) < b.w / f * .4 && Math.abs(q[1] - p[1]) < b.h / f * .4), L = P.map(p => [by(p), Math.hypot(p[0] - c[0], p[1] - c[1])]).sort((a, z) => z[0].length - a[0].length || a[1] - z[1])[0][0], m = i => (Math.min(...L.map(p => p[i])) + Math.max(...L.map(p => p[i]))) / 2; v.x = m(0) - x - w / 2; v.y = m(1) - y - h / 2; };
    const mid = () => { const [a, b] = [...at.values()], r = e.getBoundingClientRect(); return [Math.hypot(a.x - b.x, a.y - b.y) || 1, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top]; }, svg = e.querySelector('svg');
    svg.onpointerdown = ev => { at.set(ev.pointerId, { x: ev.clientX, y: ev.clientY }); if (at.size === 1) moved = 0; if (at.size > 1 || v.k > 1) try { svg.setPointerCapture(ev.pointerId); } catch { } };
    svg.onpointermove = ev => { const p = at.get(ev.pointerId); if (!p) return; const two = at.size === 2, m = two && mid(), dx = ev.clientX - p.x, dy = ev.clientY - p.y; p.x = ev.clientX; p.y = ev.clientY; moved += Math.abs(dx) + Math.abs(dy); const s = vb(side, e.clientWidth, e.clientHeight).s; if (two) { moved += 99; v.own = true; const n = mid(); v.x -= (n[1] - m[1]) * s; v.y -= (n[2] - m[2]) * s; zoom(n[0] / m[0], n[1], n[2]); } else if (v.k > 1) { v.own = true; v.x -= dx * s; v.y -= dy * s; again(); } };
    // a tap counts at the click, not when the finger lifts: otherwise that same click closes the sheet it just opened
    svg.onpointerup = ev => at.delete(ev.pointerId); svg.onclick = ev => { if (moved > 9) return; const r = e.getBoundingClientRect(), b = vb(side, e.clientWidth, e.clientHeight), x = b.x + (ev.clientX - r.left) * b.s, y = b.y + (ev.clientY - r.top) * b.s; let u = M.find(z => has(z.R, x, y)), d = 16 * b.s; if (!u || (side === 'world' && !HM.been(side).has(u.id))) for (const z of M) { if (x < z.b[0] - d || x > z.b[2] + d || y < z.b[1] - d || y > z.b[3] + d) continue; const small = (z.b[2] - z.b[0]) / b.s < 14, f = small ? far(z.R, x, y) : u ? 1e9 : far(z.R, x, y); if (f < d) { d = f; u = z; } } if (u) A.atpick({ side, id: u.id }); };
    svg.onpointercancel = ev => { moved += 99; at.delete(ev.pointerId); }; svg.addEventListener('wheel', ev => { if (!ev.ctrlKey && v.k === 1 && ev.deltaY > 0) return; ev.preventDefault(); v.own = true; const r = e.getBoundingClientRect(); zoom(ev.deltaY < 0 ? 1.18 : .85, ev.clientX - r.left, ev.clientY - r.top); }, { passive: false });
    e.querySelector('.atz').onclick = ev => { const b = ev.target.closest('[data-z]'); if (!b) return; ev.stopPropagation(); const z = +b.dataset.z; if (!z) { v.k = 1; v.x = v.y = 0; v.own = false; again(); } else { if (z > 0) aim(1.7); zoom(z > 0 ? 1.7 : 1 / 1.7); } };
  };
  HM.atlasDraw = () => { for (const e of $$('[data-atlas]')) { if (!maps) { load().then(() => HM.atlasDraw(), () => { e.textContent = '지도를 불러오지 못했어요'; }); return; } if (!e.querySelector('svg')) { e.textContent = ''; build(e); } paint(e); } };
  addEventListener('resize', () => { if ($('[data-atlas]')) requestAnimationFrame(HM.atlasDraw); });

  const side = () => ui.atSide || (HM.been('kr').size || !HM.been('world').size ? 'kr' : 'world');
  HM.atlasCard = () => {
    const s = side(), B = HM.been(s), n = [...B.values()].filter(x => x.n).length, plan = [...B.values()].some(x => !x.n), shot = [...B.values()].some(x => x.n && x.trips.some(t => t.start <= D.today() && HM.tripShot(t))), max = Math.max(0, ...[...B.values()].map(x => x.n));
    return `<section class="sec atl" data-k="atl"><header><h2 class="t">다녀온 곳</h2><div class="seg sm" role="tablist" aria-label="지도 고르기"><button role="tab" data-act="atside" data-s="kr" aria-selected="${s === 'kr'}">국내</button><button role="tab" data-act="atside" data-s="world" aria-selected="${s === 'world'}">해외</button></div></header>
<div class="atw ${s}" data-atlas data-side="${s}" data-keep data-k="at${s}" role="img" aria-label="${s === 'kr' ? `우리나라 지도, 다녀온 시군 ${n}곳` : `세계 지도, 다녀온 나라 ${n}곳`}"><p class="sub sm" style="padding:40px 0;text-align:center">지도를 그리고 있어요</p></div>
<div class="atf"><p class="nk">${n && !ui.atPhoto ? `<span class="v1"><i></i>${max > 1 ? '한 번' : '다녀온 곳'}</span>${max > 1 ? '<span class="v2"><i></i>두 번</span>' : ''}${max > 2 ? '<span class="v3"><i></i>세 번부터</span>' : ''}` : ''}${plan ? '<span class="pl"><i></i>갈 곳</span>' : ''}${n || plan ? '' : '<span>다녀온 곳을 누르면 바로 넣을 수 있어요</span>'}</p>${shot && HM.photo ? `<button class="chip" data-act="atphoto" aria-pressed="${!!ui.atPhoto}">${ic('cam')}사진으로</button>` : ''}</div></section>`;
  };
  A.atside = ({ s }) => { ui.atSide = s; HM.draw(); };
  A.atphoto = () => { ui.atPhoto = !ui.atPhoto; HM.draw(); HM.atlasDraw(); };
  // a tap on the map: the trips there, or a first one
  A.atpick = ({ side: s, id }) => {
    const u = maps?.[s].find(x => x.id === id), b = HM.been(s).get(id); if (!u) return; if (s === 'world' && id === 'KR') { ui.atSide = 'kr'; HM.draw(); return; }
    const c = s === 'kr' ? PJinv(u.at) : null, put = s === 'kr' ? { n: u.name, c: 'KR', u: id, lat: c[1], lon: c[0] } : { n: u.name, c: id, lat: +lat(u, 1).toFixed(2), lon: +lat(u, 0).toFixed(2) };
    HM.sheet(u.name, `${b ? `<p class="sub">${b.n ? `${b.n}번 다녀왔어요` : '곧 가요'}</p><div class="rows">${b.trips.map(HM.tripRow).join('')}</div>` : `<p>아직 넣은 여행이 없어요. 여기에 다녀온 적이 있나요?</p>`}<button class="btn full" style="margin-top:16px" id="atN">${ic('plus')}여기 다녀온 여행 넣기</button>`);
    $('#atN').onclick = () => A.tripnew({}, null, { where: JSON.stringify([put]) });
  };
  const PJinv = ([x, y]) => (x > 370 && y < 130 ? [(x - 384) / (cos * 62) + 130.3, 38.65 - (y - 12) / 62] : [x / (cos * 100) + 124.55, 38.65 - y / 100]).map(n => +n.toFixed(3)), lat = (u, i) => { const L = i ? u.at[1] : u.at[0]; if (!i) { const x = L / 1000 * 360 - 31; return x > 180 ? x - 360 : x; } const m = T0 - L / 1000 * 2 * Math.PI; return (Math.atan(Math.exp(m / 1.25)) - Math.PI / 4) / .4 * 180 / Math.PI; };
})();
