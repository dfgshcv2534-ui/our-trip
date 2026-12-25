/* What the map pane shows and the panel that goes with it: whole journey, one city and day, or walking directions. */
(function () {
  const HM = (globalThis.HM = globalThis.HM || {});
  const { $, esc } = HM, D = HM.date, S = HM.store, ic = HM.ic, ui = HM.ui, M = HM.map;
  const st = (HM.mv = { mode: 'journey', city: null, day: null, route: null, sel: null });
  const wide = (HM.wide = () => innerWidth >= 1000), main = ['oslo', 'kirkenes', 'bergen', 'malaga', 'granada'], ports = ['hammerfest', 'tromso', 'stokmarknes', 'svolvaer', 'bronnoysund', 'trondheim', 'bodo', 'alesund'];
  const inCity = (s, c) => s?.lat && HM.cityOf([s.lon, s.lat]) === c;
  const HUB = (HM.HUB = { oslo: ['오슬로 중앙역', 10.7526, 59.9107], kirkenes: ['키르케네스 시내', 30.0452, 69.7272], hammerfest: ['함메르페스트 부두', 23.68127, 70.66458], tromso: ['트롬쇠 부두', 18.96247, 69.64859], stokmarknes: ['스토크마르크네스 부두', 14.91183, 68.5705], svolvaer: ['스볼베르 부두', 14.5662, 68.23072], bronnoysund: ['브뢴뇌위순 부두', 12.21136, 65.47593], bodo: ['보되 부두', 14.39558, 67.28874], trondheim: ['트론헤임 부두', 10.4067, 63.4419], alesund: ['올레순 부두', 6.15201, 62.47551], bergen: ['베르겐 기차역', 5.3331, 60.3904], malaga: ['Centro-Alameda역', -4.4252, 36.7153], granada: ['그라나다 버스터미널', -3.6135, 37.2004] });
  const hub = HM.hub = c => { const b = S.all('bookings').find(x => x.kind === 'stay' && x.lat && HM.cityOf([x.lon, x.lat]) === c); return b ? { name: b.title, lon: b.lon, lat: b.lat } : { name: HUB[c][0], lon: HUB[c][1], lat: HUB[c][2] }; };
  const cityDays = c => HM.days().filter(d => HM.stopsOf(d.id).some(s => !s.idea && inCity(s, c))).map(d => d.id);
  const cityOfDay = HM.cityOfDay = d => { const L = HM.stopsOf(d).filter(s => !s.idea && s.lat && s.kind !== 'flight'), n = {}; for (const s of L) { const c = HM.cityOf([s.lon, s.lat]); if (c) n[c] = (n[c] || 0) + 1; } return Object.entries(n).sort((a, b) => b[1] - a[1])[0]?.[0] || null; };

  // the day a place in this city most likely belongs to
  HM.dayFor = c => { const L = [...cityDays(c), ...HM.days().map(d => d.id).filter(d => HM.leg(d) === c)]; return [st.day, ui.day].find(d => L.includes(d)) || L[0] || ui.day || HM.days()[0]?.id; };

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
    if (HM.nomap || !HM.first()) { st.route = null; gen++; return; } if (ui.tab !== 'map' && !wide()) return; const g = ++gen, t = target(); chips(t); if (st.route && !HM.picking && (t.mode !== 'city' || t.city !== st.route.city)) st.route = null;
    const key = JSON.stringify(t), moved = key !== last || force || M.missed; if (moved) M.missed = false; st.mode = t.mode; st.city = t.city || null; st.day = t.day || null; if (moved) st.sel = null; panel();
    try {
      if (!M.gl) { M.busy(true); await M.init(); M.busy(false); if (g !== gen) return; }
      const sig = JSON.stringify([S.all('stops').map(s => [s.id, s.u]), S.all('places').map(s => [s.id, s.u, s.star]), S.all('bookings').map(s => [s.id, s.u])]); const fresh = sig !== seen; seen = sig; if (fresh) { M.refreshLegs(); M.resetStory(); }
      if (moved) {
        last = key;
        if (t.mode === 'city') { await M.showCity(t.city, HM.picking ? { at: HM.pickView } : { pts: st.route ? null : view(t).map(s => [s.lon, s.lat]) }); if (g !== gen) return; await paint(true); }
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

  /* ---------- walking directions, with stops on the way ---------- */
  const slim = s => ({ name: s.name, lon: +s.lon, lat: +s.lat, me: s.me, kind: s.kind, addr: s.addr, phone: s.phone, local: s.local }), ll = p => `${p.lat},${p.lon}`, near = (a, b) => HM.haversine(pt(a), pt(b)) < 20, MAX = 12;
  const drawRoute = async fit => {
    const r = st.route, c = await M.cityData(r.city); if (st.route !== r) return; const P = r.pts, n = P.length - 1;
    r.legs = P.slice(1).map((q, i) => c.route(pt(P[i]), pt(q), { noSteps: r.noSteps })); panel();
    M.stops(P.map((p, i) => ({ ...p, mark: !i ? '출' : i === n ? '도' : i, sel: i === n })), () => 0); const air = i => [pt(P[i]), pt(P[i + 1])];
    M.lines(r.legs.map((x, i) => (x ? { c: x.coords } : { c: air(i), k: 'air' }))); if (fit !== false) M.fit(r.legs.flatMap((x, i) => (x ? x.coords : air(i))), { maxZoom: 17 });
  };
  const openRoute = async (c, pts) => {
    HM.close(); st.route = { city: c, pts: pts.slice(0, MAX).map(slim), noSteps: M.noSteps };
    if (!wide() && !(ui.tab === 'map' && ui.args[0] === c)) { last = ''; location.hash = `#map-${c}`; } else { if (st.city !== c || st.mode !== 'city') { last = ''; if (ui.tab === 'map') { location.hash = `#map-${c}`; return; } } await M.sync(true); } $('#mapPanel').classList.remove('min'); $('#mapIn').scrollTop = 0;
  };
  const start = async (c, to) => { if (HM.native) { try { const at = await M.locate(); if (HM.cityOf(at) === c) return { name: '지금 위치', lon: at[0], lat: at[1], me: true }; } catch { } } const h = hub(c); return near(h, to) ? { name: HUB[c][0], lon: HUB[c][1], lat: HUB[c][2] } : h; };
  HM.routeTo = async (to, from) => {
    const c = HM.cityOf(pt(to)); if (!HM.first()) return HM.sheet(to.name, `${to.addr ? `<p class="sub">${esc(to.addr)}</p>` : ''}<div class="btns">${HM.mapBtns(to)}</div>`); if (!c) return HM.sheet(to.name, `<p>이곳은 앱 지도 밖이에요. 구글 지도로 길을 찾아 드릴게요.</p><div class="btns">${HM.ext(HM.gdir(null, ll(to), 'transit'), '구글 지도 길찾기', 'btn', 'nav')}</div>`);
    HM.close(); if (!from || !inCity(from, c)) from = await start(c, to); if (near(from, to)) from = view({ city: c, day: st.day }).find(s => !near(s, to)) || from;
    return openRoute(c, [from, to]);
  };
  const dayStops = (d, c) => HM.stopsOf(d).filter(s => !s.idea && s.kind !== 'flight' && inCity(s, c)).filter((s, i, L) => !i || !near(L[i - 1], s));
  HM.act.dayroute = ({ d }) => { const c = cityOfDay(d), L = c ? dayStops(d, c) : []; if (L.length < 2) return HM.toast('이날은 지도에 표시된 곳이 두 곳이 안 돼요'); openRoute(c, L); };
  HM.act.goto = ({ id }) => { const s = S.get('stops', id); if (s && !HM.first()) return HM.routeTo(s); if (!s?.lat) return; const L = HM.stopsOf(s.day).filter(x => !x.idea && x.lat && x.kind !== 'flight'), i = L.findIndex(x => x.id === id); HM.routeTo(s, L[i - 1]); };
  HM.act.leg = ({ a, b }) => HM.routeTo(S.get('stops', b), S.get('stops', a));
  HM.act.far = ({ a, b }) => { const p = S.get('stops', a), q = S.get('stops', b); HM.sheet(`${p.name}에서 ${q.name}까지`, `<p>걷기에는 조금 멀어요. 구글 지도에서 버스와 전철을 바로 볼 수 있어요.</p><div class="btns">${HM.ext(HM.gdir(ll(p), ll(q), 'transit'), '대중교통 보기', 'btn', 'tram')}<button class="btn line" data-act="leg" data-a="${esc(a)}" data-b="${esc(b)}">${ic('walk')}그래도 걷기</button></div>`); };
  HM.act.rtclose = () => { st.route = null; M.sync(true); };
  HM.act.rtswap = () => { st.route.pts.reverse(); drawRoute(); };
  HM.act.rtsteps = () => { M.noSteps = st.route.noSteps = !st.route.noSteps; drawRoute(false); };
  HM.act.rtstep = ({ l, i }) => { const s = st.route.legs[l].steps[i]; M.move({ center: s.at, zoom: 17, duration: 600 }); };
  const put = (p, i) => { const r = st.route; if (!inCity(p, r.city)) return HM.toast(`${HM.CITY[r.city].ko} 지도 밖이에요. 구글 지도로 찾아 주세요`); i == null ? HM.via(p) : (r.pts[i] = slim(p)); HM.close(); drawRoute(); };
  // a new stop goes where it lengthens the walk the least; the two ends stay
  HM.via = p => { const P = st.route.pts; if (P.length >= MAX) return HM.toast(`한 번에 ${MAX}곳까지 넣을 수 있어요`); if (P.some(x => near(x, p))) return HM.toast('이미 들어 있는 곳이에요'); const d = (a, b) => HM.haversine(pt(a), pt(b)); let at = 1, best = 1e9; for (let i = 1; i < P.length; i++) { const x = d(P[i - 1], p) + d(p, P[i]) - d(P[i - 1], P[i]); if (x < best) { best = x; at = i; } } P.splice(at, 0, slim(p)); };
  HM.act.rtput = p => put(p);
  HM.act.rtpick = ({ i }) => { const n = st.route.pts.length - 1; HM.findPlace(+i === 0 ? '어디서 출발할까요' : +i === n ? '어디로 갈까요' : '어디를 들를까요', p => put(p, +i), { city: st.route.city }); };
  HM.act.rtadd = () => HM.findPlace('어디를 들를까요', p => put(p), { city: st.route.city });
  HM.act.rtdel = ({ i }) => { const P = st.route.pts, x = P[i]; P.splice(+i, 1); drawRoute(); HM.toast(`${HM.josa(x.name, '을', '를')} 뺐어요`, () => { P.splice(+i, 0, x); drawRoute(); }); };
  HM.act.rtup = ({ i }) => { const P = st.route.pts; [P[i - 1], P[i]] = [P[+i], P[i - 1]]; drawRoute(false); };
  // best order of the stops in between: every order up to six of them, otherwise always the nearest next
  HM.act.rtbest = () => {
    const r = st.route, P = r.pts, a = P[0], z = P[P.length - 1], mid = P.slice(1, -1), d = (x, y) => HM.walk(x, y)?.dist ?? HM.haversine(pt(x), pt(y)) * 1.35, len = o => o.reduce((n, x, i) => n + (i ? d(o[i - 1], x) : 0), 0), was = len(P); let best = P, bl = was;
    if (mid.length <= 6) { const go = (path, rest, l) => { if (l >= bl) return; if (!rest.length) { const t = l + d(path[path.length - 1], z); if (t < bl - 1) { bl = t; best = [...path, z]; } return; } for (const x of rest) go([...path, x], rest.filter(y => y !== x), l + d(path[path.length - 1], x)); }; go([a], mid, 0); }
    else { const o = [a], left = [...mid]; while (left.length) { left.sort((x, y) => d(o[o.length - 1], x) - d(o[o.length - 1], y)); o.push(left.shift()); } o.push(z); if (len(o) < was - 1) { best = o; bl = len(o); } }
    if (was - bl < 50) return HM.toast('지금 순서가 이미 가장 가까워요'); r.pts = best; drawRoute(); HM.toast(`걷는 길을 ${HM.meters(was - bl)} 줄였어요`, () => { r.pts = P; drawRoute(); });
  };

  /* ---- a day of the plan as a route, and a route as part of the plan ---- */
  // days on top, places with a tick below, buttons at the end
  const pickDay = (title, days, day, rows, foot) => {
    const off = new Set(); HM.sheet(title, '<div class="chips" id="pdD"></div><div class="rows" id="pdL"></div><div class="foot" id="pdF"></div>');
    const show = () => {
      const L = rows(day), on = L.filter(x => !x.dis && !off.has(x.id)); $('#pdD').innerHTML = days.map(d => `<button type="button" class="chip" data-d="${d}" aria-pressed="${d === day}">${D.short(d)}</button>`).join('');
      $('#pdL').innerHTML = L.map(x => `<label class="ck"><input type="checkbox" data-x="${esc(x.id)}" ${x.dis || off.has(x.id) ? '' : 'checked'} ${x.dis ? 'disabled' : ''}><span><b>${esc(x.name)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ''}</span></label>`).join('') || '<p class="sub" style="padding:14px 0">이날은 지도에 표시된 곳이 없어요.</p>';
      $('#pdF').innerHTML = ''; for (const f of foot) { const b = document.createElement('button'); b.type = 'button'; b.className = `btn${f.line ? ' line' : ''}`; b.textContent = f.t(on.length); b.disabled = on.length < (f.min || 1); b.onclick = () => f.go(on, day); $('#pdF').append(b); }
      $('#pdD [aria-pressed=true]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
    };
    $('#pdD').onclick = e => { const b = e.target.closest('[data-d]'); if (b) { day = b.dataset.d; show(); } }; $('#pdL').onchange = e => { const i = e.target.dataset.x; e.target.checked ? off.delete(i) : off.add(i); show(); }; show();
  };
  HM.act.rtday = () => {
    const r = st.route, c = r?.city || st.city, ds = cityDays(c); if (!ds.length) return HM.toast('이 도시에는 지도에 표시된 일정이 없어요');
    const rows = d => dayStops(d, c).map(s => ({ id: s.id, name: s.name, sub: s.t ? `${s.t}${s.soft ? '쯤' : ''}` : '', s }));
    pickDay('일정 불러오기', ds, ds.includes(st.day) ? st.day : ds.includes(ui.day) ? ui.day : ds[0], rows, [...(r ? [{ t: () => '지금 길에 더하기', line: 1, go: on => { on.forEach(x => { if (!r.pts.some(p => near(p, x.s))) HM.via(x.s); }); HM.close(); drawRoute(); } }] : []), { t: n => `${n}곳 길찾기`, min: 2, go: on => openRoute(c, on.map(x => x.s)) }]);
  };
  HM.act.rtplan = () => {
    const r = st.route, all = HM.days().map(d => d.id), ds = cityDays(r.city), first = all.filter(d => HM.leg(d) === r.city || ds.includes(d)), h = HUB[r.city], P = r.pts.map((p, i) => ({ ...p, id: String(i) })).filter(p => !p.me && p.name !== h[0]);
    if (!P.length) return HM.toast('일정에 넣을 곳을 먼저 골라 주세요');
    const days = [...first, ...all.filter(d => !first.includes(d))], rows = d => { const L = HM.stopsOf(d).filter(s => s.lat && !s.idea); return P.map(p => { const has = L.some(s => near(s, p)); return { id: p.id, name: p.name, sub: has ? '이날 일정에 이미 있어요' : p.local && p.local !== p.name ? p.local : '', dis: has, p }; }); };
    pickDay('며칠 일정에 넣을까요', days, days.includes(st.day) ? st.day : days[0], rows, [{ t: n => `${n}곳 일정에 넣기`, go: (on, d) => { const L = HM.stopsOf(d); let o = L[L.length - 1]?.order ?? 0; const ids = on.map(({ p }) => S.put('stops', { day: d, name: p.name, local: p.local || null, kind: HM.KIND[p.kind] && p.kind !== 'stay' ? p.kind : 'sight', lat: p.lat, lon: p.lon, addr: p.addr || null, phone: p.phone || null, dur: 60, soft: true, order: (o += 10) })); HM.retime(d); HM.close(); HM.toast(`${D.short(d)} 일정에 ${ids.length}곳을 넣었어요`, () => ids.forEach(id => S.del('stops', id))); } }]);
  };

  HM.act.search = () => {
    if (HM.picking) return HM.findPlace('어디예요?', p => { HM.close(); M.pick([p.lon, p.lat], p.name); M.move({ center: pt(p), zoom: Math.max(16, M.gl.getZoom()) }); }, { city: st.city, map: false });
    HM.findPlace(st.city ? `${HM.CITY[st.city].ko}에서 찾기` : '장소 찾기', p => { HM.close(); const c = HM.cityOf(pt(p)); if (!c) return HM.toast('앱 지도 밖에 있는 곳이에요'); HM.act.spot(p); }, { city: st.city });
  };
  // one place, whatever list it came from
  HM.act.spot = p => {
    const c = HM.cityOf(pt(p)), on = st.route?.city === c && st.route.pts.length < MAX && !st.route.pts.some(x => near(x, p)); HM.sheet(p.name, `${p.local && p.local !== p.name ? `<p class="sub">${esc(p.local)}</p>` : p.sub ? `<p class="sub">${esc(p.sub)}</p>` : ''}<div class="btns"><button class="btn" id="g1">${ic('nav')}여기로 길찾기</button>${on ? `<button class="btn line" id="g2">${ic('plus')}경유지로 넣기</button>` : ''}</div><div class="btns" style="margin-top:10px"><button class="btn line sm" id="g3">${ic('plan')}일정에 넣기</button>${p.kind === 'stay' && !p.mine ? `<button class="btn line sm" id="g4">${ic('bed')}우리 숙소로</button>` : ''}${HM.ext(HM.gmap({ q: `${p.local || p.name} ${HM.CITY[c]?.ko || ''}` }), '구글 지도')}</div>`);
    $('#g1').onclick = () => HM.routeTo(p); if (on) $('#g2').onclick = () => put(p); $('#g3').onclick = () => HM.act.stopnew({ d: HM.dayFor(c) }, null, HM.stopFrom(p)); if ($('#g4')) $('#g4').onclick = () => HM.stayFrom(p, c);
  };

  /* ---------- every move of the trip, in order ---------- */
  HM.moves = () => {
    const out = HM.flights().map(f => ({ k: 'plane', t: f.s, h: f.from?.name || f.to?.name ? `${f.from?.name || ''} → ${f.to?.name || ''}` : f.title, s: `${f.title}${f.a && f.z && !f.loose ? ` · ${HM.dur((f.z - f.a) / 6e4)}` : ''}`, d: (f.dep || f.arr).slice(0, 10), tm: f.dep?.slice(11) || '', act: `data-act="flyto" data-id="${esc(f.id)}"` }));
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
  const NEAR = ['cafe', 'eat', 'kfood', 'mart', 'wc', 'sight', 'stay', 'pharm', 'view', 'gift', 'bar', 'atm', 'stop', 'bag', 'conv', 'wash'];
  const nearChips = () => `<div class="chips" data-k="poi" style="margin-top:8px">${Object.entries(HM.POI).filter(([k]) => NEAR.includes(k)).sort((a, b) => NEAR.indexOf(a[0]) - NEAR.indexOf(b[0])).map(([k, [n]]) => `<button class="chip" data-act="poikind" data-p="${k}" aria-pressed="${M.poi.has(k)}">${n}</button>`).join('')}</div>`;
  const cityPanel = () => {
    const c = st.city, ds = cityDays(c), L = view({ city: c, day: st.day }), R = L.filter(s => !s.idea && !s.place), id = `#map-${c}`; let sum = 0, min = 0, rows = '', prev = null;
    for (const s of L) { if (!s.idea && !s.place) { const w = prev && HM.walk(prev, s); if (w?.far) rows += `<button class="more" style="padding-left:50px" data-act="far" data-a="${esc(prev.id)}" data-b="${esc(s.id)}" data-k="l${esc(s.id)}">${ic('tram')}대중교통 추천 · 걸으면 ${w.min}분</button>`; else if (w && w.dist > 30) { sum += w.dist; min += w.min; rows += `<button class="more" style="padding-left:50px" data-act="leg" data-a="${esc(prev.id)}" data-b="${esc(s.id)}" data-k="l${esc(s.id)}">${ic('walk')}걸어서 ${w.min}분 · ${HM.meters(w.dist)}</button>`; } else if (w === null && prev) rows += `<button class="more" style="padding-left:50px" data-act="far" data-a="${esc(prev.id)}" data-b="${esc(s.id)}" data-k="l${esc(s.id)}">${ic('tram')}대중교통 보기</button>`; prev = s; } rows += `<button class="row1" style="min-height:50px;padding:5px 0" data-act="${s.place ? 'place' : 'stop'}" data-id="${esc(s.id)}" data-k="${esc(s.id)}"><span class="st" style="display:block;padding:0"><span class="n${s.no ? '' : ' o'} L-${S.get('days', st.day)?.leg || 'fjord'}" style="margin:0 6px">${s.no || ic(s.place ? (HM.KIND[s.kind] || HM.KIND.sight)[1] : HM.stopIcon(s))}</span></span><div><b class="b">${esc(s.name)}</b>${s.idea ? ' <span class="tag">추천</span>' : ''}</div><span class="r num sub">${s.t || ''}</span></button>`; }
    return `<div style="display:flex;align-items:center;gap:8px" data-k="h"><h2 class="t" style="flex:1;font-size:22px">${HM.CITY[c].ko}</h2><button class="btn sm" data-act="rtopen">${ic('nav')}길찾기</button></div>${ds.length ? `<div class="chips" data-k="dd">${ds.map(d => `<a class="chip" href="${id}-${d}" aria-pressed="${d === st.day}">${D.short(d)}</a>`).join('')}<a class="chip" href="${id}-all" aria-pressed="${!st.day}">담은 곳</a></div>` : ''}${nearChips()}${sum ? `<div class="lgn" data-k="sum"><span>이날 걷는 길 <b class="b">${HM.meters(sum)}, ${HM.dur(min)}</b></span><button class="more" data-act="dayroute" data-d="${st.day}">${ic('nav')}이어서 길찾기</button></div>` : ''}<div data-k="ls">${rows || '<p class="sub" style="padding:12px 0">위 버튼으로 주변 카페나 마트를 찾아보세요.</p>'}</div>`;
  };
  const routePanel = () => {
    const r = st.route, P = r.pts, n = P.length - 1, L = r.legs || [], ok = L.filter(Boolean), miss = L.length - ok.length, dist = ok.reduce((a, x) => a + x.dist, 0), min = ok.reduce((a, x) => a + HM.minutes(x), 0), up = ok.reduce((a, x) => a + x.stairs, 0);
    const icon = s => ic(s.steps ? 'stairs' : { left: 'L', 'left-slight': 'L', right: 'R', 'right-slight': 'R' }[s.turn] || 'U'), end = (p, i) => `<li>${ic('target')}<span><b class="b">${esc(p.name)}</b> ${i === n ? '도착' : '들르기'}</span><span></span></li>`;
    return `<div class="rt" data-k="rt">${ok.length ? `<p><span class="big">${HM.dur(min)}</span> <span class="sub">걸어서 ${HM.meters(dist)}${up > 5 ? `, 계단 ${HM.meters(up)}` : ''}</span></p>` : '<h2 class="t">길찾기</h2>'}<button class="ic" data-act="rtclose" aria-label="길찾기 닫기">${ic('x')}</button></div>
<ol class="rp" data-k="rp">${P.map((p, i) => `<li data-k="p${i}"><i class="${i === n ? 'z' : i ? 'm' : 'a'}">${!i ? '출' : i === n ? '도' : i}</i><button data-act="rtpick" data-i="${i}"><span class="sr">${!i ? '출발' : i === n ? '도착' : '경유'} </span><b>${esc(p.name)}</b></button>${n > 1 && i ? `<button class="ic" data-act="rtup" data-i="${i}" aria-label="${esc(p.name)} 앞으로">${ic('U')}</button>` : ''}${n > 1 ? `<button class="ic" data-act="rtdel" data-i="${i}" aria-label="${esc(p.name)} 빼기">${ic('x')}</button>` : i ? `<button class="ic" data-act="rtswap" aria-label="출발과 도착 바꾸기">${ic('swap')}</button>` : ''}</li>`).join('')}</ol>
<div class="chips" data-k="ra"><button class="chip" data-act="rtadd">${ic('plus')}경유지</button><button class="chip" data-act="rtday">일정 불러오기</button><button class="chip" data-act="rtplan">일정에 넣기</button></div>
${!ok.length && r.legs ? '<p style="margin-top:10px" data-k="rs">걸어서 이어지는 길을 찾지 못했어요. 구글 지도로 확인해 보세요.</p>' : ''}${ok.length && miss ? '<p class="sub sm" data-k="rm">점선은 걸어서 이어지는 길을 못 찾은 구간이에요.</p>' : ''}
<div class="chips" data-k="rc" style="margin-top:6px">${n > 2 ? `<button class="chip" data-act="rtbest">${ic('spark')}가까운 순서로</button>` : ''}<button class="chip" data-act="rtsteps" aria-pressed="${!!r.noSteps}">${ic('stairs')}계단 피하기</button>${n === 1 ? `<a class="chip" href="${esc(HM.gdir(ll(P[0]), ll(P[1]), 'transit'))}" target="_blank" rel="noopener">${ic('tram')}대중교통</a>` : `<button class="chip" data-act="rtswap">${ic('swap')}거꾸로</button>`}<a class="chip" href="${esc(HM.gdir(ll(P[0]), ll(P[n]), 'walking', P.slice(1, -1).map(ll)))}" target="_blank" rel="noopener">${ic('out')}구글 지도</a></div>
${L.map((x, l) => `${n > 1 ? `<div class="lgn" data-k="lh${l}"><b class="b">${l + 1}. ${esc(P[l + 1].name)}</b><span class="sub">${x ? `${HM.dur(HM.minutes(x))} · ${HM.meters(x.dist)}` : '길을 못 찾았어요'}</span>${!x || HM.minutes(x) > 25 ? `<a class="more" href="${esc(HM.gdir(ll(P[l]), ll(P[l + 1]), 'transit'))}" target="_blank" rel="noopener">${ic('tram')}대중교통</a>` : ''}</div>` : ''}${x ? `<ol class="steps" data-k="ro${l}">${x.steps.map((s, i) => `<li>${icon(s)}<button style="min-height:44px" data-act="rtstep" data-l="${l}" data-i="${i}">${HM.turnText(s)}${s.name ? `, <b class="b">${esc(s.name)}</b>` : ''}</button><span class="sub num">${HM.meters(s.dist)}</span></li>`).join('')}${end(P[l + 1], l + 1)}</ol>` : ''}`).join('')}`;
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
  HM.act.poikind = ({ p }) => { M.poi.has(p) ? M.poi.delete(p) : (M.poi.clear(), M.poi.add(p)); M.showPoi().then(() => { if (M.poi.size && M.gl.getZoom() < 14) M.move({ zoom: 14.6 }); }).catch(() => HM.toast('장소 자료를 읽지 못했어요')); panel(); };
  HM.act.rtopen = () => HM.findPlace('어디로 갈까요', p => HM.routeTo(p), { city: st.city, me: false });
  HM.act.tilt = () => { M.setTilt(!M.tilt); side(); };
  let watch = 0; HM.act.here = async () => { try { const at = await M.locate(); M.move({ center: at, zoom: Math.max(15.5, M.gl.getZoom()) }); if (!watch) watch = navigator.geolocation.watchPosition(p => M.meAt([p.coords.longitude, p.coords.latitude]), () => 0, { enableHighAccuracy: true, maximumAge: 5000 }); } catch { HM.toast('위치를 알 수 없어요. 위치 권한을 확인해 주세요'); } };
  document.addEventListener('input', e => { if (e.target.id === 'pvR') { M.stop(); M.seek(e.target.value / 1000, true); } if (e.target.id === 'shR') shipTo(M.shipTimes()[0].d + e.target.value * 6e5); });
})();
