/* Finding a place by name without a connection: plan, saved places, city lists and streets, typed in Korean or in local letters. */
(function () {
  const HM = (globalThis.HM = globalThis.HM || {});
  const { $, esc } = HM, D = HM.date, S = HM.store, ic = HM.ic, M = HM.map;

  /* ---- "스칸딕" finds Scandic: both are written down by sound first ---- */
  // consonants become classes (P T K L S M N), vowels stay as a e i o u, words stay apart
  const CHO = 'K,K,N,T,T,L,M,P,P,S,S,,S,S,S,K,T,P,'.split(','), JUNG = 'a,e,a,e,o,e,o,e,o,a,e,e,o,u,o,e,i,u,,i,i'.split(','), JONG = ',K,K,K,N,N,N,T,L,L,L,L,L,L,L,L,M,P,P,T,S,N,S,S,K,T,P,'.split(',');
  const plain = s => String(s || '').normalize('NFC').toLowerCase().replace(/[øœ]/g, 'o').replace(/æ/g, 'e').replace(/ß/g, 'ss').replace(/đ|ð/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');
  const ko = s => /[가-힣]/.test(s);
  const TOK = [[/^(skj|sch|sj|ch|sh|tz|ts|z|s)/, 'S'], [/^x/, 'KS'], [/^c(?=[eiy])/, 'S'], [/^(ck|qu|[ckqg])/, 'K'], [/^(th|[td])/, 'T'], [/^(ph|[bpfv])/, 'P'], [/^ng(?![aeiouy])/, 'N'], [/^m(?=[pbfv])/, 'N'], [/^m/, 'M'], [/^n/, 'N'], [/^[lr]/, 'L'], [/^(oo|ou)/, 'u'], [/^ee/, 'i'], [/^y/, 'i'], [/^[aeiou]/, 0]];
  const sound = (s, soft) => {
    s = plain(String(s || '').replace(/[øØöÖ]/g, 'e').replace(/[åÅ]/g, 'o')); let o = '';
    for (let i = 0; i < s.length;) {
      const u = s.charCodeAt(i) - 44032;
      if (u >= 0 && u < 11172) { const z = JONG[u % 28], nx = CHO[Math.floor((s.charCodeAt(i + 1) - 44032) / 588)]; o += CHO[Math.floor(u / 588)] + JUNG[Math.floor((u % 588) / 28)] + (z === 'M' && nx === 'P' ? 'N' : z); i++; continue; }
      const r = s.slice(i); if (/^[^a-z]/.test(r)) { o += /^['’.]/.test(r) ? '' : ' '; i++; continue; }
      if (soft && /^r(?![aeiouyr])/.test(r)) { i++; continue; } // "Comfort" is written without its r in Korean
      const t = TOK.find(([re]) => re.test(r)); if (t) { const m = r.match(t[0])[0]; o += t[1] || m; i += m.length; } else i++; // h, j, w are not heard
    }
    return o.replace(/ +/g, ' ').trim().replace(/([A-Z])\1+/g, '$1');
  };
  HM.sound = sound;
  // how alike two vowels sound; a Korean "ㅡ" writes a vowel that is hardly there
  const vow = (a, b) => (a === b ? 1 : !a || !b ? .55 : a.includes(b) || b.includes(a) ? .8 : ['ae', 'ea', 'ei', 'ie', 'oa', 'ao', 'uo', 'ou', 'oe', 'eo'].includes(a[0] + b[0]) || a[0] === b[0] ? .5 : -.6);
  const pieces = s => { s = s.replace(/ /g, '|').replace(/([A-Z])\|?\1/g, '$1'); const v = s.match(/^[a-z|]*/)[0]; return [v, ...(s.slice(v.length).match(/[A-Z][a-z|]*/g) || [])].map((p, i) => [i ? p[0] : '', p.slice(i ? 1 : 0).replace(/\|/g, '').replace(/(.)\1+/g, '$1'), p.includes('|')]); };
  const heads = s => { const o = []; for (let i = 0; i < s.length; i++) if (!i || s[i - 1] === ' ') o.push(pieces(s.slice(i))); return o; };
  // how close the start of any word in a name sounds to what was typed, 0 to 1
  const heard = (Q, H) => {
    if (Q.length < 3) return 0; let best = 0; // the first piece is a leading vowel, often empty
    for (const W of H) {
      if (W.length < Q.length) continue; let sum = !Q[0][1] === !W[0][1] ? vow(Q[0][1], W[0][1]) : .1, k = 1;
      for (; k < Q.length && Q[k][0] === W[k][0]; k++) sum += k === Q.length - 1 && !Q[k][1] ? 1 : vow(Q[k][1], W[k][1]);
      if (k === Q.length) best = Math.max(best, sum / k + (k === W.length || W[k - 1][2] ? .03 : 0));
    }
    return best;
  };
  // names that are translated rather than spelled out, and very short ones
  const SAY = [['톤|손', 'thon'], ['에이씨', 'ac'], ['뭉크', 'munch'], ['국립 ?미술관|내셔널|내셔날', 'nasjonalmuseet|national museum'], ['오페라 ?하우스', 'opera'], ['왕궁|궁전', 'royal palace|palacio real|slottsparken|palacio'], ['노벨', 'nobel'], ['민속', 'folk|cultural history'], ['바이킹', 'viking'], ['시청', 'radhus|rathus|city hall|ayuntamiento'], ['대성당', 'cathedral|catedral|domkirke'], ['성당|교회', 'church|kirke|iglesia|cathedral|catedral|parroquia'], ['북극 ?(대)?성당', 'arctic cathedral|ishavskatedralen'], ['식물원', 'botanic|botanisk|palmehuset'], ['수족관|아쿠아리움', 'akvariet|aquarium|acuario|polaria'], ['박물관', 'museum|museet|museo'], ['미술관', 'kunst|art museum|museo|kode|munch|nasjonalmuseet'], ['공원', 'park|jardin'], ['해변|해수욕장', 'beach|playa|malagueta'], ['시장', 'marked|market|mercado|fisketorget'], ['어시장', 'fisketorget|fish market'], ['요새', 'festning|castillo|fortress'], ['로마 ?극장', 'roman theatre|teatro romano'], ['극장', 'teater|teatro|theatre'], ['와인', 'vino|wine'], ['등대', 'farola|fyr'], ['자동차', 'automobile|automovil'], ['유리', 'vidrio'], ['공항', 'airport|lufthavn|aeropuerto|flyplass'], ['중앙역|기차역', 'sentralstasjon|oslo s|stasjon|station|estacion|renfe'], ['터미널', 'terminal|estacion'], ['케이블카', 'cable|fjellheisen|ulriksbanen'], ['사우나', 'sauna|badstu'], ['호스텔', 'hostel|vandrer'], ['호텔', 'hotel|hotell'], ['블루', 'blu'], ['시내|센터', 'sentrum|center|centro'], ['아파트', 'apart'], ['스노우?호텔|눈 ?호텔|얼음 ?호텔', 'snowhotel|snøhotell'], ['에어비앤비', 'apartment|apartament'], ['나스르', 'nazari'], ['왕실 ?예배당', 'capilla real'], ['도서관', 'deichman|bibliotek|biblioteca|library'], ['프람', 'fram']].map(([k, v]) => [new RegExp(`^(${k})$`), v.split('|').map(plain)]);

  /* ---- ranked search ---- */
  const score = (x, q, w) => { // 0 = no match
    const n = (x._n ||= plain(x.name)), sub = (x._s ||= plain(x.sub));
    if (n.startsWith(q)) return 100; if (n.includes(' ' + q) || n.includes('-' + q)) return 85; if (n.includes(q)) return 70; if (sub.includes(q)) return 40;
    if (w.length > 1 && w.every(t => n.includes(t) || sub.includes(t))) return 60; return 0;
  };
  const ranked = (L, q, o = {}) => {
    q = plain(q).trim(); if (!q) return []; const w = q.split(/\s+/), out = []; let top = 0;
    const parts = ko(q) ? w.map(t => ({ t, say: SAY.find(([re]) => re.test(t))?.[1], snd: pieces(sound(t)) })) : null, whole = parts && SAY.find(([re]) => re.test(q))?.[1], all = parts && pieces(sound(q)), n3 = all && all.length > 3;
    const alt = parts?.length > 1 && parts.every(p => p.say || !ko(p.t)) ? parts.map(p => (ko(p.t) ? p.say[0] : p.t)) : null; // "ac 호텔" is also looked up as "ac hotel"
    for (const x of L) {
      let s = x.cat && HM.POI[x.cat][0] === q ? 90 : score(x, q, w), by = 0; if (alt) s = Math.max(s, score(x, alt.join(' '), alt));
      if (parts && !ko(x.name)) {
        const n = (x._n ||= plain(x.name)), a = (x._a ||= heads(sound(x.name))), b = (x._b ||= /r/i.test(x.name) ? heads(sound(x.name, true)) : []), near = t => Math.max(heard(t, a), heard(t, b));
        const has = v => v.some(y => new RegExp(`(^|[^a-z])${y.replace(/[^a-z0-9 ]/g, '.')}`).test(n) || (y.length > 5 && n.includes(y)));
        if (whole && has(whole)) s = Math.max(s, 78); const h = near(all); if (h > (n3 ? .5 : .8)) { top = Math.max(top, h); if (40 + 45 * h > s) { s = 40 + 45 * h; by = h; } }
        if (parts.length > 1 && parts.every(p => (p.say && has(p.say)) || near(p.snd) > .6 || n.includes(p.t))) s = Math.max(s, 72);
      }
      if (s) out.push([s + (o.like?.(x) ? 12 : 0) + (x.mine ? 8 : 0), x, by]);
    }
    return out.filter(x => !x[2] || x[2] > top - .22).sort((a, b) => b[0] - a[0] || a[1].name.length - b[1].name.length);
  };

  /* ---- everything that has a name and a position ---- */
  const inC = (s, c) => s?.lat && (!c || HM.cityOf([s.lon, s.lat]) === c);
  const MAIN = ['oslo', 'kirkenes', 'bergen', 'malaga', 'granada'], POIC = { stay: 'bed', eat: 'fork', kfood: 'fork', cafe: 'cup', mart: 'bag', conv: 'bag', gift: 'bag', stop: 'bus', sight: 'eye', view: 'eye' }, KIND = { stay: 'stay', eat: 'food', kfood: 'food', bar: 'food', cafe: 'cafe', mart: 'shop', conv: 'shop', gift: 'shop', stop: 'move', sight: 'sight', view: 'sight' };
  const keyOf = k => Object.keys(HM.POI).find(x => HM.POI[x][1] === k);
  HM.spots = c => { // the couple's own places first
    const L = [], seen = new Set(), add = x => { const k = x.name + '|' + x.lat.toFixed(3); if (!seen.has(k)) { seen.add(k); L.push({ ...x, mine: 1 }); } };
    for (const b of S.all('bookings')) if (b.kind === 'stay' && inC(b, c)) add({ name: b.title, lon: b.lon, lat: b.lat, sub: '우리 숙소', ic: 'bed', kind: 'stay', addr: b.addr });
    for (const s of S.all('stops')) if (!s.out && s.kind !== 'flight' && inC(s, c)) add({ name: s.name, lon: s.lon, lat: s.lat, sub: s.local && s.local !== s.name ? s.local : `${D.short(s.day)} 일정`, ic: (HM.KIND[s.kind] || HM.KIND.sight)[1], kind: s.kind, addr: s.addr, phone: s.phone, local: s.local });
    for (const p of S.all('places')) if (inC(p, c)) add({ name: p.name, lon: p.lon, lat: p.lat, sub: p.local && p.local !== p.name ? p.local : p.menu || '담은 곳', ic: (HM.KIND[p.kind] || HM.KIND.food)[1], kind: p.kind, addr: p.addr, phone: p.phone, local: p.local });
    return L;
  };
  const packs = {};
  HM.poiSpots = async c => (packs[c] ||= (await M.poiData(c)).filter(p => p.n).map(p => { const k = keyOf(p.k); return { name: p.n, lon: p.at[0], lat: p.at[1], sub: [HM.POI[k][0], p.a].filter(Boolean).join(' · '), ic: POIC[k] || 'map', kind: KIND[k] || 'sight', cat: k, addr: p.a && !HM.POI[k][0].includes(p.a) ? p.a : null, phone: p.p || null, city: c }; }));
  HM.streets = c => { // one point per street name, taken from the walking map when it is already open
    const g = M.cityNow(c); if (!g) return []; if (g._st) return g._st; const by = {}; for (const e of g.E) if (e.n && e.c !== 'steps' && !(by[e.n]?.L > e.L)) by[e.n] = e;
    return (g._st = Object.values(by).map(e => { const p = g.toLL(...g.cut(e, e.L / 2, e.L / 2 + 1)[0]); return { name: e.n, lon: p[0], lat: p[1], sub: '길', ic: 'walk', kind: 'sight', street: 1, city: c }; }));
  };
  const load = async (c, on) => { if (!HM.first()) { try { await HM.placeNames(); on([]); } catch { } return; } const L = c ? [c] : MAIN; for (const x of L) { try { on(await HM.poiSpots(x)); } catch { } } if (c && !M.cityNow(c)) M.cityData(c).then(() => on([])).catch(() => 0); };
  // "36.72, -4.42" or a long Google Maps link pasted into a name field
  const pasted = q => { const p = HM.readPlace?.(q); return p ? { name: '붙여 넣은 위치', lon: p.lon, lat: p.lat, sub: `${p.lat.toFixed(5)}, ${p.lon.toFixed(5)}`, ic: 'map', kind: 'sight', raw: 1 } : null; };
  const street = (c, q) => { const m = plain(q).match(/^(.*?)[\s,]+(\d+\s?[a-z]?)\b/), n = (m ? m[1] : plain(q)).replace(/^(c\/|c\.|calle|av\.?|avda\.?|avenida|plaza|pl\.?)\s*/, ''); return n.length < 3 ? [] : HM.streets(c).filter(x => (x._n ||= plain(x.name)).replace(/^(calle|avenida|plaza)\s+(de(l| la| los| las)?\s+)?/, '').startsWith(n) || x._n.startsWith(n) || x._n.includes(' ' + n)).slice(0, 4).map(x => (m ? { ...x, name: `${x.name} ${m[2]}`, sub: '길 가운데쯤이에요' } : x)); };
  HM.lookup = (c, q, o = {}) => { if (!HM.first()) return away(q, o); const base = [...HM.spots(c), ...(c ? [c] : MAIN).flatMap(x => packs[x] || [])], p = pasted(q), r = ranked(o.only ? base.filter(o.only) : base, q, o), st = c ? street(c, q) : [], cut = r.findIndex(x => x[0] < (o.only ? 200 : 68)), i = cut < 0 ? r.length : cut; return [...(p ? [p] : []), ...r.slice(0, i).map(x => x[1]), ...st, ...r.slice(i).map(x => x[1])]; };

  // a trip without street maps: what the couple already wrote down, then the names of towns and sights near where it goes
  const away = (q, o) => { if (o.only) return []; const p = pasted(q), W = (S.trip?.where || []).filter(w => w.lat != null), km = x => Math.min(9999, ...W.map(w => HM.haversine([w.lon, w.lat], [x.lon, x.lat]) / 1000)), own = ranked(HM.spots(null), q, o).map(x => x[1]), seen = new Set(own.map(x => x.name)); return [...(p ? [p] : []), ...own, ...HM.placeFind(q, 14).map(x => ({ name: x.n, lon: x.lon, lat: x.lat, sub: x.sub, ic: 'map', kind: 'sight', mine: 1, far: km(x) })).filter(x => !seen.has(x.name) && (!W.length || x.far < 160)).slice(0, 5)]; };

  const row = (x, i) => `<button type="button" class="row1" data-fi="${i}">${ic(x.ic)}<div><b class="b">${esc(x.name)}</b>${x.sub ? `<br><span class="sub sm">${esc(x.sub)}</span>` : ''}</div></button>`;

  /* ---- names under a form field ---- */
  // o: {city(): id or null, like(x), only(x), pick(x)}; the list only appears while the couple types
  HM.suggest = (input, o) => {
    const box = document.createElement('div'); box.className = 'sug'; box.hidden = true; input.closest('label').after(box); let L = [], busy = '';
    const show = () => { const q = input.value.trim(); L = q.length < (ko(q) ? 1 : 2) ? [] : HM.lookup(o.city(), q, o).slice(0, 6); box.innerHTML = L.map(row).join(''); box.hidden = !L.length; };
    const want = () => { const c = o.city() || '*'; if (busy === c) return; busy = c; load(o.city(), () => { if (document.activeElement === input) show(); }); };
    input.addEventListener('focus', want); input.addEventListener('input', () => { want(); show(); });
    box.onpointerdown = e => e.preventDefault(); // keeps the keyboard and the list while a name is being tapped
    box.onclick = e => { const b = e.target.closest('[data-fi]'); if (!b) return; const x = L[b.dataset.fi]; box.hidden = true; o.pick(x); input.blur(); };
    input.addEventListener('blur', () => setTimeout(() => (box.hidden = true), 150));
  };

  /* ---- choosing on the map: tap, move the pin, confirm ---- */
  const bar = html => { let b = $('#mapPick'); if (!b) { b = document.createElement('div'); b.id = 'mapPick'; $('#mapPane').append(b); } b.hidden = !html; b.innerHTML = html || ''; return b; };
  HM.pickAt = ({ city, at, title = '지도에서 위치를 누르세요', back }, done) => {
    const from = location.hash || '#home', c = city || HM.mv.city || 'oslo', go = `#map-${c}-all`, st = HM.mv, way = st.route; let sel = at || null;
    const end = r => { M.pick = null; HM.picking = null; bar(''); $('#mapPane').classList.remove('picking'); M.pin(null); st.route = way; if (back !== false && location.hash !== from) { location.hash = from; setTimeout(() => done(r), 60); } else { M.sync(true); done(r); } };
    const show = () => { const b = bar(`<p><b class="b">${esc(sel ? sel.name || '여기로 할까요?' : title)}</b></p><div><button class="btn line sm" type="button" id="pkX">그만두기</button>${sel ? '<button class="btn sm" type="button" id="pkY">여기로 하기</button>' : ''}</div>`); b.querySelector('#pkX').onclick = () => end(null); if (sel) b.querySelector('#pkY').onclick = () => end(sel); if (M.gl) M.pin(sel && [sel.lon, sel.lat]); };
    HM.picking = () => end(null); HM.pickView = sel ? { center: [sel.lon, sel.lat], zoom: 16 } : st.mode === 'city' && st.city === c && M.gl ? { center: M.gl.getCenter().toArray(), zoom: Math.max(13, M.gl.getZoom()) } : { center: [HM.hub(c).lon, HM.hub(c).lat], zoom: 13.8 }; st.route = null; $('#mapPane').classList.add('picking'); M.pick = (p, name) => { sel = { lon: +p[0].toFixed(6), lat: +p[1].toFixed(6), name: name || '' }; show(); };
    HM.close(); if (location.hash !== go) location.hash = go; else M.sync(true); show(); if (sel && !M.gl) M.init().then(() => { if (HM.picking && sel) M.pin([sel.lon, sel.lat]); }).catch(() => 0);
  };

  /* ---- the position part of a form: comes with a picked name, or from a tap on the map ---- */
  HM.spotField = (fm, f) => {
    const box = fm.querySelector(`#sp-${f.k}`), e = fm.elements[f.k];
    const draw = () => { const p = HM.readPlace(e.value), ad = fm.elements.addr?.type === 'hidden' ? fm.elements.addr.value : ''; box.innerHTML = `<p>${p ? `${ic('map')}<span><b class="b">지도에 표시돼요</b>${ad ? `<br><span class="sub sm">${esc(ad)}</span>` : ''}</span>` : `<span class="sub sm">${esc(f.ph || '이름을 치고 목록에서 고르면 저절로 들어가요')}</span>`}</p><button type="button" class="btn line sm" data-m>${p ? '옮기기' : '지도에서 고르기'}</button>${p ? `<button type="button" class="ic" data-x aria-label="위치 빼기">${ic('x')}</button>` : ''}`; };
    fm.spot = x => { e.value = x ? `${x.lat}, ${x.lon}` : ''; draw(); }; draw();
    box.onclick = ev => {
      if (ev.target.closest('[data-x]')) return fm.spot(null); if (!ev.target.closest('[data-m]')) return;
      const n = HM.formNow, dr = n.read(), p = HM.readPlace(e.value);
      HM.pickAt({ city: (p && HM.cityOf([p.lon, p.lat])) || f.city?.(fm), at: p && { ...p, name: dr.name || dr.title || '' } }, r => HM.act[n.name](n.args, null, r ? { ...dr, [f.k]: `${r.lat}, ${r.lon}` } : dr));
    };
  };

  /* ---- the search sheet ---- */
  // cb(place) gets {name, lon, lat, kind, addr, phone}; o: {city, base, like, me, map, foot}
  HM.findPlace = (title, cb, o = {}) => {
    const c = o.city ?? HM.mv.city; let L = [], base = o.base || HM.spots(c);
    HM.sheet(title, `<input class="field" id="fq" type="search" enterkeyhint="search" placeholder="이름이나 길 이름, 한글도 돼요" aria-label="이름으로 찾기" autocomplete="off"><div class="btns" style="margin:10px 0 4px">${HM.native && o.me !== false ? `<button class="btn line sm" id="fme">${ic('target')}지금 위치</button>` : ''}${o.map === false ? '' : `<button class="btn line sm" id="fpk">${ic('map')}지도에서 고르기</button>`}</div><div class="rows" id="fr"></div>`);
    const show = () => { const e = $('#fq'); if (!e) return; const q = e.value.trim(); L = (q ? HM.lookup(c, q, o) : base).slice(0, 40); $('#fr').innerHTML = L.map(row).join('') || `<p class="sub" style="padding:14px 0">${q ? '찾는 이름이 없어요. 현지 글자로 적거나 지도에서 골라 보세요.' : '이름을 적어 보세요. 호텔, 식당, 가게, 길 이름까지 찾아요.'}</p>`; };
    show(); $('#fq').oninput = show; $('#fr').onclick = e => { const b = e.target.closest('[data-fi]'); if (b) cb(L[b.dataset.fi]); };
    if ($('#fpk')) $('#fpk').onclick = () => HM.pickAt({ city: c }, r => r && cb({ name: r.name || '지도에서 고른 곳', lon: r.lon, lat: r.lat, kind: 'sight' }));
    if ($('#fme')) $('#fme').onclick = async () => { try { const at = await M.locate(); cb({ name: '지금 위치', lon: at[0], lat: at[1], me: true }); } catch { HM.toast('위치를 알 수 없어요. 위치 권한을 확인해 주세요'); } };
    load(c, show);
  };
})();
