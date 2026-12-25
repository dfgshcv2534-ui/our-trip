/* What the map pane shows and the panel that goes with it: whole journey, one city and day, or walking directions. */
(function () {
  const HM = (globalThis.HM = globalThis.HM || {});
  const { $, esc } = HM, D = HM.date, S = HM.store, ic = HM.ic, ui = HM.ui, M = HM.map;
  const st = (HM.mv = { mode: 'journey', city: null, day: null, route: null, sel: null });
  const wide = (HM.wide = () => innerWidth >= 1000), main = ['oslo', 'kirkenes', 'bergen', 'malaga', 'granada'], ports = ['hammerfest', 'tromso', 'stokmarknes', 'svolvaer', 'bronnoysund', 'trondheim', 'bodo', 'alesund'];
  const inCity = (s, c) => s?.lat && HM.cityOf([s.lon, s.lat]) === c;
  const HUB = (HM.HUB = { oslo: ['오슬로 중앙역', 10.7526, 59.9107], kirkenes: ['키르케네스 시내', 30.0452, 69.7272], hammerfest: ['함메르페스트 부두', 23.68127, 70.66458], tromso: ['트롬쇠 부두', 18.96247, 69.64859], stokmarknes: ['스토크마르크네스 부두', 14.91183, 68.5705], svolvaer: ['스볼베르 부두', 14.5662, 68.23072], bronnoysund: ['브뢴뇌위순 부두', 12.21136, 65.47593], bodo: ['보되 부두', 14.39558, 67.28874], trondheim: ['트론헤임 부두', 10.4067, 63.4419], alesund: ['올레순 부두', 6.15201, 62.47551], bergen: ['베르겐 기차역', 5.3331, 60.3904], malaga: ['Centro-Alameda역', -4.4252, 36.7153], granada: ['그라나다 버스터미널', -3.6135, 37.2004] });
  const hub = c => { const b = S.all('bookings').find(x => x.kind === 'stay' && x.lat && HM.cityOf([x.lon, x.lat]) === c); return b ? { name: b.title, lon: b.lon, lat: b.lat } : { name: HUB[c][0], lon: HUB[c][1], lat: HUB[c][2] }; };
  const cityDays = c => HM.days().filter(d => HM.stopsOf(d.id).some(s => !s.idea && inCity(s, c))).map(d => d.id);
  const cityOfDay = d => { const L = HM.stopsOf(d).filter(s => !s.idea && s.lat && s.kind !== 'flight'), n = {}; for (const s of L) { const c = HM.cityOf([s.lon, s.lat]); if (c) n[c] = (n[c] || 0) + 1; } return Object.entries(n).sort((a, b) => b[1] - a[1])[0]?.[0] || null; };

  /* which picture belongs to the screen the user is on */
  const target = () => {
    const [a, b] = ui.args || [];
    if (ui.tab === 'map') { if (a === 'ship') return { mode: 'ship' }; if (HM.CITY[a]) { const ds = cityDays(a), w = HM.where().date; return { mode: 'city', city: a, day: ds.includes(b) ? b : b === 'all' ? null : ds.includes(w) ? w : ds.includes(ui.day) ? ui.day : ds[0] || null }; } return { mode: 'journey' }; }
    if (ui.page === 'plan') { const c = cityOfDay(ui.day); return c ? { mode: 'city', city: c, day: ui.day } : HM.portsOf(ui.day).length ? { mode: 'ship', at: ui.day } : { mode: 'journey' }; }
    if (ui.page === 'food' && HM.CITY[a]) return { mode: 'city', city: a, day: null };
    if (ui.page === 'ship' || ui.page === 'aurora') return { mode: 'ship' };
    return { mode: 'journey' };
  };

  let last = '', gen = 0, seen = '';
  M.sync = async force => {
    if (ui.tab !== 'map' && !wide()) return; const g = ++gen, t = target(); chips(t); if (st.route && (t.mode !== 'city' || t.city !== st.route.city)) st.route = null;
    const key = JSON.stringify(t), moved = key !== last || force; st.mode = t.mode; st.city = t.city || null; st.day = t.day || null; if (moved) st.sel = null; panel();
    try {
      if (!M.gl) { M.busy(true); await M.init(); M.busy(false); if (g !== gen) return; }
      const sig = JSON.stringify([S.all('stops').map(s => [s.id, s.u]), S.all('places').map(s => [s.id, s.u, s.star]), S.all('bookings').map(s => [s.id, s.u])]); const fresh = sig !== seen; seen = sig; if (fresh) { M.refreshLegs(); M.resetStory(); }
      if (moved) {
        last = key;
        if (t.mode === 'city') { await M.showCity(t.city, { pts: st.route ? null : view(t).map(s => [s.lon, s.lat]) }); if (g !== gen) return; await paint(true); }
        else { await M.showJourney(t.mode === 'ship' ? 'ship' : 'all'); if (t.mode === 'ship') shipTo(t.at ? HM.tz.ms(t.at + 'T12:00', 'Europe/Oslo') : ui.shipMs || inSail(HM.now()) || HM.map.shipTimes()[0].d); else M.seek(M.progress(), false); }
      } else if (t.mode === 'city' && fresh) await paint();
    } catch (e) { console.warn(e); last = ''; M.busy(false); $('#mapBusy').hidden = false; $('#mapBusy').innerHTML = `지도를 불러오지 못했어요 <button class="more" data-act="mapretry">다시</button>`; }
    panel(); side();
  };
  HM.act.mapretry = () => { $('#mapBusy').hidden = true; M.sync(true); };
  M.busy = on => { const b = $('#mapBusy'); b.hidden = !on; b.textContent = '지도를 불러오는 중이에요'; };

  /* stops of the chosen day, or the couple's saved places when no day is chosen */
  const view = t => { const L = t.day ? HM.numbered(HM.stopsOf(t.day)).filter(s => inCity(s, t.city)) : []; if (L.length) return L; return S.all('places').filter(p => inCity(p, t.city)).sort((a, b) => (b.star ? 1 : 0) - (a.star ? 1 : 0) || (a.order || 0) - (b.order || 0)).slice(0, 14).map(p => ({ ...p, place: true })); };
  const pt = s => [s.lon, s.lat];
  const paint = async fit => {
    const t = { city: st.city, day: st.day }; if (st.route) return drawRoute(fit); const L = view(t);
    M.stops(L.map(s => ({ ...s, mark: s.place || !s.no ? ic(s.place ? { food: 'fork', cafe: 'cup', shop: 'bag', sight: 'eye' }[s.kind] || 'star' : HM.stopIcon(s)) : s.no, sel: s.id === st.sel })), s => (s.place ? HM.act.place({ id: s.id }) : HM.act.stop({ id: s.id })));
    const P = [], R = L.filter(s => !s.idea && !s.place); await M.cityData(st.city); R.forEach((s, i) => { if (!i) return; const w = HM.walk(R[i - 1], s); if (w?.r && !w.far) P.push({ c: w.r.coords }); else if (w?.far) P.push({ c: [pt(R[i - 1]), pt(s)], k: 'air' }); else if (w === null) P.push({ c: [pt(R[i - 1]), pt(s)], k: 'air' }); }); M.lines(P);
  };

  /* ---------- walking directions ---------- */
  const drawRoute = async fit => {
    const r = st.route, c = await M.cityData(r.city); r.res = c.route(pt(r.from), pt(r.to), { noSteps: r.noSteps }); panel(); M.stops([{ ...r.from, mark: '출' }, { ...r.to, mark: '도', sel: true }], () => 0);
    if (r.res) { M.lines([{ c: r.res.coords }]); if (fit !== false) M.fit(r.res.coords, { maxZoom: 17 }); } else { M.lines([{ c: [pt(r.from), pt(r.to)], k: 'air' }]); if (fit !== false) M.fit([pt(r.from), pt(r.to)]); }
  };
  HM.routeTo = async (to, from) => {
    const c = HM.cityOf(pt(to)); if (!c) return HM.sheet(to.name, `<p>이곳은 앱 지도 밖이에요. 구글 지도로 길을 찾아 드릴게요.</p><div class="btns">${HM.ext(HM.gdir(null, `${to.lat},${to.lon}`, 'transit'), '구글 지도 길찾기', 'btn', 'nav')}</div>`);
    HM.close(); if (!from || !inCity(from, c)) { from = null; if (HM.native) { try { const at = await M.locate(); if (HM.cityOf(at) === c) from = { name: '지금 위치', lon: at[0], lat: at[1], me: true }; } catch { } } from ||= hub(c); }
    if (HM.haversine(pt(from), pt(to)) < 20) { const h = { name: HUB[c][0], lon: HUB[c][1], lat: HUB[c][2] }; from = HM.haversine(pt(h), pt(to)) < 20 ? view({ city: c, day: st.day }).find(s => HM.haversine(pt(s), pt(to)) > 20) || h : h; }
    const slim = s => ({ name: s.name, lon: s.lon, lat: s.lat, me: s.me }); st.route = { city: c, from: slim(from), to: slim(to), noSteps: M.noSteps };
    if (!wide() && !(ui.tab === 'map' && ui.args[0] === c)) { last = ''; location.hash = `#map-${c}`; } else { if (st.city !== c || st.mode !== 'city') { last = ''; if (ui.tab === 'map') { location.hash = `#map-${c}`; return; } } await M.sync(true); } $('#mapPanel').classList.remove('min');
  };
  HM.act.goto = ({ id }) => { const s = S.get('stops', id); if (!s?.lat) return; const L = HM.stopsOf(s.day).filter(x => !x.idea && x.lat && x.kind !== 'flight'), i = L.findIndex(x => x.id === id); HM.routeTo(s, L[i - 1]); };
  HM.act.leg = ({ a, b }) => HM.routeTo(S.get('stops', b), S.get('stops', a));
  HM.act.far = ({ a, b }) => { const p = S.get('stops', a), q = S.get('stops', b); HM.sheet(`${p.name}에서 ${q.name}까지`, `<p>걷기에는 조금 멀어요. 구글 지도에서 버스와 전철을 바로 볼 수 있어요.</p><div class="btns">${HM.ext(HM.gdir(`${p.lat},${p.lon}`, `${q.lat},${q.lon}`, 'transit'), '대중교통 보기', 'btn', 'tram')}<button class="btn line" data-act="leg" data-a="${esc(a)}" data-b="${esc(b)}">${ic('walk')}그래도 걷기</button></div>`); };
  HM.act.rtclose = () => { st.route = null; M.sync(true); };
  HM.act.rtswap = () => { const r = st.route; [r.from, r.to] = [r.to, r.from]; drawRoute(); };
  HM.act.rtsteps = () => { M.noSteps = st.route.noSteps = !st.route.noSteps; drawRoute(false); };
  HM.act.rtstep = ({ i }) => { const s = st.route.res.steps[i]; M.gl.easeTo({ center: s.at, zoom: 17, duration: 600 }); };
  HM.act.rtpick = ({ w }) => find(w === 'from' ? '어디서 출발할까요' : '어디로 갈까요', p => { st.route[w] = p; HM.close(); drawRoute(); });

  /* search box over stops, saved places and the offline place list */
  const find = async (title, cb) => {
    const c = st.city, L = [], add = (n, at, sub, k) => { if (!L.some(x => x.name === n)) L.push({ name: n, lon: at[0], lat: at[1], sub, k }); };
    if (c) { const h = hub(c); add(h.name, [h.lon, h.lat], '출발점', 'target'); }
    for (const s of S.all('stops')) if (s.lat && s.kind !== 'flight' && (!c || inCity(s, c))) add(s.name, pt(s), s.local || D.short(s.day), (HM.KIND[s.kind] || HM.KIND.sight)[1]);
    for (const p of S.all('places')) if (p.lat && (!c || inCity(p, c))) add(p.name, pt(p), p.local || p.menu, (HM.KIND[p.kind] || HM.KIND.food)[1]);
    const base = L.length, row = (x, i) => `<button class="row1" data-fi="${i}">${ic(x.k || 'map')}<div><b class="b">${esc(x.name)}</b>${x.sub ? `<br><span class="sub sm">${esc(x.sub)}</span>` : ''}</div></button>`;
    const show = q => { q = q.trim().toLowerCase(); const r = L.map((x, i) => [x, i]).filter(([x, i]) => (q ? `${x.name} ${x.sub || ''}`.toLowerCase().includes(q) : i < base)).slice(0, 40); $('#fr').innerHTML = r.map(([x, i]) => row(x, i)).join('') || '<p class="sub" style="padding:14px 0">찾는 이름이 없어요. 현지 글자로도 적어 보세요.</p>'; };
    HM.sheet(title, `<input class="field" id="fq" type="search" placeholder="이름으로 찾기" aria-label="이름으로 찾기" autocomplete="off"><div class="btns" style="margin:10px 0 4px">${HM.native ? `<button class="btn line sm" id="fme">${ic('target')}지금 위치</button>` : ''}<button class="btn line sm" id="fpk">${ic('map')}지도에서 고르기</button></div><div class="rows" id="fr"></div>`);
    show(''); $('#fq').oninput = e => show(e.target.value); $('#fr').onclick = e => { const b = e.target.closest('[data-fi]'); if (b) { const x = L[b.dataset.fi]; cb({ name: x.name, lon: x.lon, lat: x.lat }); } };
    $('#fpk').onclick = () => { HM.close(); HM.toast('지도에서 원하는 곳을 누르세요'); M.pick = at => cb({ name: '고른 위치', lon: at[0], lat: at[1] }); };
    if (HM.native) $('#fme').onclick = async () => { try { const at = await M.locate(); cb({ name: '지금 위치', lon: at[0], lat: at[1], me: true }); } catch { HM.toast('위치를 알 수 없어요. 위치 권한을 확인해 주세요'); } };
    if (c) try { for (const p of await M.poiData(c)) if (p.n) add(p.n, p.at, [Object.values(HM.POI)[p.k][0], p.a].filter(Boolean).join(' · '), { 3: 'fork', 2: 'cup', 13: 'fork', 0: 'bag', 8: 'bus' }[p.k]); } catch { }
  };
  HM.act.search = () => find(st.city ? `${HM.CITY[st.city].ko}에서 찾기` : '장소 찾기', p => { HM.close(); const c = HM.cityOf([p.lon, p.lat]); if (!c) return HM.toast('앱 지도 밖에 있는 곳이에요'); HM.sheet(p.name, `<div class="btns"><button class="btn" id="g1">${ic('nav')}여기로 길찾기</button>${HM.ext(HM.gmap(p), '구글 지도')}</div>`); $('#g1').onclick = () => HM.routeTo(p); });

  /* ---------- every move of the trip, in order ---------- */
  HM.moves = () => {
    const out = HM.flights().map(f => ({ k: 'plane', t: f.s, h: `${f.from?.name || ''} → ${f.to?.name || ''}`, s: `${f.title}${f.a && f.z ? ` · ${HM.dur((f.z - f.a) / 6e4)}` : ''}`, d: (f.dep || f.arr).slice(0, 10), tm: f.dep?.slice(11) || '', act: `data-act="flyto" data-id="${esc(f.id)}"` }));
    for (const b of S.all('bookings')) if (b.kind === 'ship' && b.dep) out.push({ k: 'ship', t: HM.tz.ms(b.dep, 'Europe/Oslo'), h: `${b.from?.name || '키르케네스'} → ${b.to?.name || '베르겐'}`, s: '하빌라 크루즈 · 다섯 밤 2,448km', d: b.dep.slice(0, 10), tm: b.dep.slice(11), act: 'data-go="#map-ship"' });
    for (const s of S.all('stops')) if (s.how && HM.HOW[s.how] && !s.out && !s.idea) { const h = HM.HOW[s.how], o = h.opts[0]; out.push({ k: o.m, t: HM.tz.ms(`${s.day}T${s.t || '12:00'}`, 'Europe/Oslo'), h: h.title, s: `${o.n} ${o.min}분 · ${o.p}`, d: s.day, tm: s.t || '', act: `data-act="how" data-h="${esc(s.how)}"` }); }
    return out.sort((a, b) => a.t - b.t);
  };
  const moveList = () => { let day = ''; return HM.moves().map(m => `${m.d !== day ? `<h3 class="b" style="padding:14px 0 2px">${D.ko((day = m.d))}</h3>` : ''}<button class="row1" ${m.act}>${ic(m.k)}<div><b class="b">${esc(m.h)}</b><br><span class="sub sm">${esc(m.s)}</span></div><span class="r num sub">${m.tm}</span></button>`).join(''); };
  HM.moveList = moveList;
  HM.act.flyto = ({ id }) => { const f = S.get('bookings', id); if (f?.from?.lat && f.to?.lat && M.gl) { M.stop(); M.fit(HM.arc([f.from.lon, f.from.lat], [f.to.lon, f.to.lat]), { maxZoom: 6 }); $('#mapPanel').classList.add('min'); } };

  /* ---------- panel ---------- */
  const inSail = ms => { const T = M.ov && M.shipTimes(); return T && ms >= T[0].d && ms <= T[T.length - 1].a ? ms : null; };
  const shipTo = ms => { const T = M.shipTimes(); ui.shipMs = Math.max(T[0].d, Math.min(T[T.length - 1].a, ms)); const J = M.journey(), s = J.find(x => x.k === 'ship'); if (!s) return; M.shipMark(ui.shipMs); const x = HM.shipText(ui.shipMs), w = HM.tz.at(ui.shipMs, 'Europe/Oslo'), h = $('#shH'); if (h) { h.textContent = x.h; $('#shP').textContent = x.p; $('#shT2').textContent = `${D.short(w.date)} ${w.time}`; const r = $('#shR'); if (r && r !== document.activeElement) r.value = Math.round((ui.shipMs - T[0].d) / 6e5); } };
  const nearChips = () => `<div class="chips" data-k="poi" style="margin-top:8px">${Object.entries(HM.POI).filter(([k]) => ['cafe', 'eat', 'kfood', 'mart', 'conv', 'pharm', 'wc', 'atm', 'bag', 'view', 'gift', 'stop', 'bar', 'wash'].includes(k)).sort((a, b) => ['cafe', 'eat', 'kfood', 'mart', 'wc', 'pharm', 'view', 'gift', 'bar', 'atm', 'stop', 'bag', 'conv', 'wash'].indexOf(a[0]) - ['cafe', 'eat', 'kfood', 'mart', 'wc', 'pharm', 'view', 'gift', 'bar', 'atm', 'stop', 'bag', 'conv', 'wash'].indexOf(b[0])).map(([k, [n]]) => `<button class="chip" data-act="poikind" data-p="${k}" aria-pressed="${M.poi.has(k)}">${n}</button>`).join('')}</div>`;
  const cityPanel = () => {
    const c = st.city, ds = cityDays(c), L = view({ city: c, day: st.day }), R = L.filter(s => !s.idea && !s.place), id = `#map-${c}`; let sum = 0, min = 0, rows = '', prev = null;
    for (const s of L) { if (!s.idea && !s.place) { const w = prev && HM.walk(prev, s); if (w?.far) rows += `<button class="more" style="padding-left:50px" data-act="far" data-a="${esc(prev.id)}" data-b="${esc(s.id)}" data-k="l${esc(s.id)}">${ic('tram')}대중교통 추천 · 걸으면 ${w.min}분</button>`; else if (w && w.dist > 30) { sum += w.dist; min += w.min; rows += `<button class="more" style="padding-left:50px" data-act="leg" data-a="${esc(prev.id)}" data-b="${esc(s.id)}" data-k="l${esc(s.id)}">${ic('walk')}걸어서 ${w.min}분 · ${HM.meters(w.dist)}</button>`; } else if (w === null && prev) rows += `<button class="more" style="padding-left:50px" data-act="far" data-a="${esc(prev.id)}" data-b="${esc(s.id)}" data-k="l${esc(s.id)}">${ic('tram')}대중교통 보기</button>`; prev = s; } rows += `<button class="row1" style="min-height:50px;padding:5px 0" data-act="${s.place ? 'place' : 'stop'}" data-id="${esc(s.id)}" data-k="${esc(s.id)}"><span class="st" style="display:block;padding:0"><span class="n${s.no ? '' : ' o'} L-${S.get('days', st.day)?.leg || 'fjord'}" style="margin:0 6px">${s.no || ic(s.place ? (HM.KIND[s.kind] || HM.KIND.sight)[1] : HM.stopIcon(s))}</span></span><div><b class="b">${esc(s.name)}</b>${s.idea ? ' <span class="tag">추천</span>' : ''}</div><span class="r num sub">${s.t || ''}</span></button>`; }
    return `<div style="display:flex;align-items:center;gap:8px" data-k="h"><h2 class="t" style="flex:1;font-size:22px">${HM.CITY[c].ko}</h2><button class="btn sm" data-act="rtopen">${ic('nav')}길찾기</button></div>${ds.length ? `<div class="chips" data-k="dd">${ds.map(d => `<a class="chip" href="${id}-${d}" aria-pressed="${d === st.day}">${D.short(d)}</a>`).join('')}<a class="chip" href="${id}-all" aria-pressed="${!st.day}">담은 곳</a></div>` : ''}${nearChips()}${sum ? `<p style="margin-top:8px" data-k="sum">이날 걷는 길 <b class="b">${HM.meters(sum)}, ${HM.dur(min)}</b></p>` : ''}<div data-k="ls">${rows || '<p class="sub" style="padding:12px 0">위 버튼으로 주변 카페나 마트를 찾아보세요.</p>'}</div>`;
  };
  const routePanel = () => {
    const r = st.route, x = r.res, g = `${r.from.lat},${r.from.lon}`, h = `${r.to.lat},${r.to.lon}`;
    return `<div class="rt" data-k="rt"><div><button data-act="rtpick" data-w="from"><span class="sub sm">출발</span> <b>${esc(r.from.name)}</b></button><button data-act="rtpick" data-w="to"><span class="sub sm">도착</span> <b>${esc(r.to.name)}</b></button></div><button class="ic" data-act="rtswap" aria-label="출발과 도착 바꾸기">${ic('swap')}</button><button class="ic" data-act="rtclose" aria-label="길찾기 닫기">${ic('x')}</button></div>${x ? `<p style="margin-top:10px" data-k="rs"><span class="big">${HM.dur(HM.minutes(x))}</span> <span class="sub">걸어서 ${HM.meters(x.dist)}${x.stairs > 5 ? `, 계단 ${HM.meters(x.stairs)}` : ''}</span></p>` : '<p style="margin-top:10px" data-k="rs">걸어서 이어지는 길을 찾지 못했어요. 구글 지도로 확인해 보세요.</p>'}
<div class="chips" data-k="rc"><button class="chip" data-act="rtsteps" aria-pressed="${!!r.noSteps}">${ic('stairs')}계단 피하기</button><a class="chip" href="${esc(HM.gdir(g, h, 'transit'))}" target="_blank" rel="noopener">${ic('tram')}대중교통</a><a class="chip" href="${esc(HM.gdir(g, h, 'walking'))}" target="_blank" rel="noopener">${ic('out')}구글 지도</a></div>
${x ? `<ol class="steps" data-k="ro">${x.steps.map((s, i) => `<li>${ic(s.steps ? 'stairs' : { left: 'L', 'left-slight': 'L', right: 'R', 'right-slight': 'R' }[s.turn] || 'U')}<button style="min-height:44px" data-act="rtstep" data-i="${i}">${HM.turnText(s)}${s.name ? `, <b class="b">${esc(s.name)}</b>` : ''}</button><span class="sub num">${HM.meters(s.dist)}</span></li>`).join('')}<li>${ic('target')}<span><b class="b">${esc(r.to.name)}</b> 도착</span><span></span></li></ol>` : ''}`;
  };
  const journeyPanel = () => `<div class="play" data-k="pl"><button data-act="play" id="pvB" aria-label="여정 재생">${ic(M.isPlaying() ? 'pause' : 'play')}</button><div><b class="b" id="pvT" data-keep style="font-size:18px">여정 따라가기</b><p class="sub" id="pvS" data-keep>누르면 인천에서 출발해요</p></div></div><input type="range" id="pvR" min="0" max="1000" value="0" data-keep aria-label="여정 위치" data-k="r">${wide() ? '' : `<div data-k="mv">${moveList()}</div>`}`;
  const shipPanel = () => { const ok = !!M.ov, x = ok ? HM.shipText(ui.shipMs || HM.now()) : { h: '', p: '' }, T = ok && M.shipTimes(); return `<p class="sub" id="shT2" data-keep data-k="a"></p><h2 class="t" id="shH" data-keep style="font-size:22px" data-k="b">${esc(x.h)}</h2><p id="shP" data-keep data-k="c">${esc(x.p)}</p>${ok ? `<input type="range" id="shR" data-keep data-k="d" min="0" max="${Math.round((T[T.length - 1].a - T[0].d) / 6e5)}" value="${Math.round(((ui.shipMs || T[0].d) - T[0].d) / 6e5)}" aria-label="배 시각">` : ''}<p class="sm sub" data-k="e">막대를 움직이면 그 시각의 배 위치를 보여 줘요. <a class="more" style="min-height:32px" href="#ship">항해표 보기</a></p>`; };
  const panel = () => { const box = $('#mapPanel'); box.hidden = wide() && ui.page === 'plan' && !st.route && ui.tab !== 'map'; if (!box.hidden) HM.render($('#mapIn'), `<div data-k="${st.route ? 'route' : st.mode + (st.city || '')}">${st.route ? routePanel() : st.mode === 'city' ? cityPanel() : st.mode === 'ship' ? shipPanel() : journeyPanel()}</div>`); };
  M.panel = panel;
  const chips = t => { const on = k => (t.mode === 'city' ? t.city === k : t.mode === k), c = (k, n, h) => `<a class="chip" href="${h}" aria-pressed="${on(k)}" data-k="${k}">${n}</a>`; HM.render($('#mapTop'), `<div class="chips">${c('journey', '전체 여정', '#map')}${c('oslo', '오슬로', '#map-oslo')}${c('kirkenes', '키르케네스', '#map-kirkenes')}${c('ship', '하빌라', '#map-ship')}${main.slice(2).map(k => c(k, HM.CITY[k].ko, '#map-' + k)).join('')}${ports.map(k => c(k, HM.CITY[k].ko, '#map-' + k)).join('')}</div>`); $('#mapTop [aria-pressed=true]')?.scrollIntoView({ inline: 'center', block: 'nearest' }); };
  const side = () => HM.render($('#mapSide'), `<button data-act="search" aria-label="장소 찾기">${HM.ic('find')}</button>${st.mode === 'city' ? `<button data-act="tilt" aria-pressed="${!!M.tilt}" aria-label="입체로 보기">${ic('cube')}</button>` : ''}${HM.native && st.mode === 'city' ? `<button data-act="here" aria-label="내 위치">${ic('target')}</button>` : ''}`);

  HM.act.play = () => (M.isPlaying() ? M.stop() : M.play());
  M.onplay = on => { const b = $('#pvB'); if (b) { b.innerHTML = ic(on ? 'pause' : 'play'); b.setAttribute('aria-label', on ? '멈추기' : '여정 재생'); } if (!wide()) $('#mapPanel').classList.toggle('min', on); };
  M.onseek = s => { const t = $('#pvT'); if (!t) return; t.textContent = `${D.ko(s.date)} ${s.time}`; $('#pvS').textContent = s.text; const r = $('#pvR'); if (r && r !== document.activeElement) r.value = Math.round(s.p * 1000); };
  HM.act.poikind = ({ p }) => { M.poi.has(p) ? M.poi.delete(p) : (M.poi.clear(), M.poi.add(p)); M.showPoi().then(() => { if (M.poi.size && M.gl.getZoom() < 14) M.gl.easeTo({ zoom: 14.6 }); }).catch(() => HM.toast('장소 자료를 읽지 못했어요')); panel(); };
  HM.act.rtopen = () => { const L = view({ city: st.city, day: st.day }).filter(s => !s.idea); L.length > 1 ? HM.routeTo(L[1], L[0]) : L.length ? HM.routeTo(L[0]) : find('어디로 갈까요', p => HM.routeTo(p)); };
  HM.act.tilt = () => { M.setTilt(!M.tilt); side(); };
  let watch = 0; HM.act.here = async () => { try { const at = await M.locate(); M.gl.easeTo({ center: at, zoom: Math.max(15.5, M.gl.getZoom()) }); if (!watch) watch = navigator.geolocation.watchPosition(p => M.meAt([p.coords.longitude, p.coords.latitude]), () => 0, { enableHighAccuracy: true, maximumAge: 5000 }); } catch { HM.toast('위치를 알 수 없어요. 위치 권한을 확인해 주세요'); } };
  document.addEventListener('input', e => { if (e.target.id === 'pvR') { M.stop(); M.seek(e.target.value / 1000, true); } if (e.target.id === 'shR') shipTo(M.shipTimes()[0].d + e.target.value * 6e5); });
})();
