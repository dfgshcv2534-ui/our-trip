/* Answers worked out from the couple's own data: where they are, which nights have a bed, how far the next stop is. */
(function () {
  const HM = (globalThis.HM = globalThis.HM || {});
  const D = HM.date, S = HM.store, OSL = 'Europe/Oslo', SEL = 'Asia/Seoul';
  const by = (HM.by = f => (a, b) => (f(a) < f(b) ? -1 : f(a) > f(b) ? 1 : 0));

  HM.days = () => S.all('days').sort(by(d => d.id));
  HM.first = () => S.cur === 'main'; // the first trip has its own maps, ship and reference pages; the others do without
  HM.flights = () => S.all('bookings').filter(b => b.kind === 'flight' && (b.dep || b.arr)).map(b => {
    const other = HM.first() ? OSL : HM.tz.here(), zone = p => p?.tz || (KRAIR.test(p?.name || '') ? SEL : other), a = b.dep ? HM.tz.ms(b.dep, zone(b.from)) : null, z = b.arr ? HM.tz.ms(b.arr, zone(b.to)) : null;
    return { ...b, a, z, s: a ?? z - 6 * 36e5, loose: !HM.first() && !(b.from?.tz && b.to?.tz) };
  }).sort(by(b => b.s));

  // Which clock are they living by: Korea until the first landing, Europe until the last flight home.
  HM.where = (ms = HM.now()) => {
    if (!HM.first()) { const tz = HM.tz.here(); return { tz, ...HM.tz.at(ms, tz), ms }; } // elsewhere the phone's own clock is right
    const F = HM.flights(), t = S.trip; let tz = SEL;
    if (F.length > 1) tz = ms >= (F[0].z || F[0].s + 9 * 36e5) && ms < F[F.length - 1].s ? OSL : SEL;
    else if (t?.start) { const d = HM.tz.at(ms, SEL).date; if (d >= t.start && d <= t.end) tz = OSL; }
    return { tz, ...HM.tz.at(ms, tz), ms };
  };
  HM.phaseOf = (t, d) => (!t?.start || d < t.start ? 'before' : t.rough || d > t.end ? 'after' : 'during');
  HM.phase = () => HM.phaseOf(S.trip, HM.where().date);
  HM.ddayText = () => { const t = S.trip; if (!t?.start) return ''; const d = HM.where().date, n = D.diff(d, t.start); return n > 0 ? `D-${n}` : HM.phase() === 'during' ? `${1 - n}일째` : t.rough ? HM.span(t) : `다녀온 지 ${D.diff(t.end, d).toLocaleString('ko-KR')}일`; };

  // "2025년 7월 15일 – 18일, 3박 4일", or as much of it as is known
  HM.span = t => { if (!t?.start) return ''; const y = t.start.slice(0, 4) + '년'; if (t.rough) return t.rough === 'y' ? y : `${y} ${+t.start.slice(5, 7)}월`; const n = D.diff(t.start, t.end), s = d => `${+d.slice(5, 7)}월 ${+d.slice(8)}일`; return `${y} ${s(t.start)}${n ? ` – ${t.end.slice(0, 7) === t.start.slice(0, 7) ? +t.end.slice(8) + '일' : (t.end.slice(0, 4) === t.start.slice(0, 4) ? '' : t.end.slice(0, 4) + '년 ') + s(t.end)}, ${n}박 ${n + 1}일` : ', 당일'}`; };
  HM.shipOn = () => !!HM.sail();
  const KRAIR = /인천|김포|김해|부산|제주|서울|대구|청주|무안|양양|ICN|GMP|PUS|CJU/i;
  HM.darkDays = () => HM.days().filter(d => d.leg === 'kirkenes' || d.leg === 'havila').map(d => d.id); // nights far enough north for the aurora
  HM.portsOf = date => (HM.shipOn() ? HM.SHIP.filter(p => (p.arr || p.dep).slice(0, 10) === date) : []);

  // one entry per night away: which booking covers it
  HM.nights = () => {
    const t = S.trip, out = []; if (!t?.start || !t.end || t.rough) return out; const B = S.all('bookings');
    for (let d = t.start; d < t.end; d = D.add(d, 1)) {
      const cover = k => B.find(b => b.kind === k && b.dep && b.arr && b.dep.slice(0, 10) <= d && b.arr.slice(0, 10) > d);
      const b = cover('stay') || cover('ship') || cover('flight');
      out.push({ d, leg: S.get('days', d)?.leg || 'home', b, kind: b?.kind || 'none', ok: !!b && b.paid !== 'todo' });
    }
    return out;
  };

  HM.stopsOf = date => S.all('stops').filter(s => s.day === date && !s.out).sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || by(x => x.t || '')(a, b));
  const walkKinds = new Set(['sight', 'food', 'cafe', 'shop', 'tour', 'free', 'stay']);
  HM.numbered = list => { let n = 0; return list.map(s => ({ ...s, no: !s.idea && s.lat && walkKinds.has(s.kind) ? ++n : 0 })); };
  HM.minOf = t => (t ? +t.slice(0, 2) * 60 + +t.slice(3, 5) : null);
  HM.hm = m => `${String(Math.floor((((m % 1440) + 1440) % 1440) / 60)).padStart(2, '0')}:${String(Math.round(((m % 1440) + 1440) % 1440) % 60).padStart(2, '0')}`;

  /* walking time from the offline street graph: undefined = still loading, null = not a walk */
  const walks = new Map(), asked = new Set();
  HM.walk = (a, b, o = {}) => {
    if (!a?.lat || !b?.lat) return null; const p = [a.lon, a.lat], q = [b.lon, b.lat], city = HM.cityOf(p); if (!city || city !== HM.cityOf(q)) return null;
    const air = HM.haversine(p, q); if (air > 4200) return null; if (air < 15) return { min: 0, dist: 0, city };
    const key = [...p, ...q, o.noSteps ? 1 : 0].join(); if (walks.has(key)) return walks.get(key);
    const c = HM.map.cityNow(city);
    if (!c) { if (!asked.has(city)) { asked.add(city); HM.map.cityData(city).then(S.changed, () => asked.delete(city)); } return undefined; }
    const r = c.route(p, q, o), v = r ? { min: HM.minutes(r), dist: r.dist, stairs: r.stairs, city, r, far: HM.minutes(r) > 35 } : null; walks.set(key, v); return v;
  };

  // give soft times to a day again after the order or a duration changed; fixed times stay put
  HM.retime = date => {
    const L = HM.stopsOf(date).filter(s => !s.idea); let cur = null, prev = null;
    for (const s of L) {
      const fixed = s.t && !s.soft, w = prev ? HM.walk(prev, s) : null, travel = prev ? (w && !w.far ? w.min : 25) : 0;
      if (fixed) cur = HM.minOf(s.t); else { cur = cur == null ? HM.minOf(L.find(x => x.t)?.t) ?? 600 : cur + travel; cur = Math.ceil(cur / 10) * 10; S.patch('stops', s.id, { t: HM.hm(cur), soft: true }); }
      cur += s.dur || 60; prev = s;
    }
  };
  // shortest walking order for the stops that may move (soft time, on foot); the first one stays first
  HM.tidy = date => {
    const L = HM.stopsOf(date), free = L.filter(s => s.lat && !s.idea && s.soft !== false && walkKinds.has(s.kind) && s.kind !== 'stay' && !(s.t && !s.soft)); if (free.length < 3 || free.length > 9) return null;
    const d = (a, b) => HM.walk(a, b)?.dist ?? HM.haversine([a.lon, a.lat], [b.lon, b.lat]) * 1.35, len = o => o.reduce((x, s, i) => x + (i ? d(o[i - 1], s) : 0), 0);
    const before = len(free); let best = free, bl = before;
    const go = (path, rest, l) => { if (l >= bl) return; if (!rest.length) { best = path; bl = l; return; } for (const s of rest) go([...path, s], rest.filter(x => x !== s), l + d(path[path.length - 1], s)); };
    go([free[0]], free.slice(1), 0); if (before - bl < 150) return { saved: 0 };
    const ord = free.map(s => s.order); return { saved: before - bl, apply: () => { best.forEach((s, i) => S.patch('stops', s.id, { order: ord[i] })); HM.retime(date); } };
  };

  const sun = {};
  HM.legPos = (leg, ms) => (leg === 'havila' && HM.map?.ov ? HM.map.shipAt(ms).at : (HM.LEGS[leg] || HM.LEGS.oslo).at);
  /* the places of a trip other than the first one are its legs x0, x1, … */
  let legsOf = null;
  HM.setLegs = () => {
    const w = HM.first() ? null : S.trip?.where || []; if (w === legsOf) return false; legsOf = w; for (const k of Object.keys(HM.LEGS)) if (/^x\d+$/.test(k)) delete HM.LEGS[k]; for (const k in sun) delete sun[k]; if (HM.live) HM.live.wx = {}; if (HM.talk) HM.talk.l = null;
    if (w) (w.length ? w : [{ n: S.trip?.title || '여행' }]).forEach((p, i) => { const n = HM.shortPlace(p.n); HM.LEGS['x' + i] = { name: n, ko: n, tz: p.c === 'KR' ? SEL : null, at: p.lat == null ? null : [p.lon, p.lat] }; });
    return true;
  };
  // the picture that goes with a leg; and whether a stop, a place or a booking lies in Korea, where other map apps work better
  HM.sc = c => (HM.first() ? c : /^x\d+$/.test(c) ? HM.sceneFor((S.trip?.where || [])[+c.slice(1)] || S.trip?.where?.[0]) : c === 'home' ? 'home' : HM.sceneTrip(S.trip));
  const legIn = x => { const d = x?.day || (x?.dep || '').slice(0, 10); return /^x\d+$/.test(x?.city || '') ? x.city : (d && S.get('days', d)?.leg) || 'x0'; }, placeOf = x => { const W = S.trip?.where || [], l = legIn(x); return l === 'home' ? null : W[+l.slice(1)] || W[0] || null; };
  HM.inKR = x => !HM.first() && (placeOf(x) ? placeOf(x).c === 'KR' : (S.trip?.where || []).every(w => w.c === 'KR'));
  HM.nearName = x => (HM.first() ? '' : HM.shortPlace(placeOf(x)?.n || ''));
  HM.abroad = () => HM.first() || (S.trip?.where || []).some(w => w.c && w.c !== 'KR');
  HM.legKeys = () => Object.keys(HM.LEGS).filter(k => /^x/.test(k) !== HM.first()).concat(HM.first() ? [] : ['home']);
  HM.shortPlace = n => { n = String(n || '').replace(/^(강원|경남) (?=고성)/, ''); return n.length > 2 && /[가-힣](시|군)$/.test(n) ? n.slice(0, -1) : n; };
  HM.sunOf = (date, leg) => {
    if (!HM.LEGS[leg]?.tz || !HM.LEGS[leg].at || leg === 'home') return null; const key = date + leg + (HM.map?.ov ? 1 : 0); if (sun[key]) return sun[key];
    const tz = HM.LEGS[leg].tz, a = HM.tz.ms(date + 'T00:00', tz), c = HM.crossings(a, a + 864e5, -.833, ms => HM.legPos(leg, ms)), t = x => (x ? HM.tz.at(x.t, tz).time : null);
    return (sun[key] = { rise: t(c.find(x => x.up)), set: t(c.find(x => !x.up)) });
  };
  HM.weather = (date, leg) => { const l = HM.live?.wx?.[leg]?.[date]; if (l) return { ...l, live: true }; const c = HM.CLIMATE[leg === 'havila' ? 'tromso' : leg]; return c ? { hi: c.hi, lo: c.lo, src: c.t } : null; };

  /* money */
  HM.CATS = { flight: '항공', get ship() { return HM.first() ? '크루즈' : '배'; }, stay: '숙소', tour: '투어·입장', move: '현지 교통', food: '먹고 마시기', shop: '쇼핑·선물', etc: '기타' };
  HM.money2 = (n, c) => (c && c !== 'KRW' ? `${HM.money(n, c)} · ${HM.manwon(HM.krw(n, c))}` : HM.money(n, c));
  HM.budget = () => {
    const cat = { flight: 'flight', ship: 'ship', stay: 'stay', tour: 'tour', ticket: 'tour', bus: 'move' }, by = {}; let paid = 0, due = 0;
    const add = (k, n) => (by[k] = (by[k] || 0) + n);
    for (const b of S.all('bookings')) { if (!b.price) continue; const n = HM.krw(b.price, b.cur); if (b.paid === 'paid') { paid += n; add(cat[b.kind] || 'etc', n); } else if (b.paid === 'due' || b.paid === 'booked') { due += n; add(cat[b.kind] || 'etc', n); } }
    for (const x of S.all('spends')) { const n = HM.krw(x.amount, x.cur); paid += n; add(HM.CATS[x.cat] ? x.cat : 'etc', n); }
    const total = S.trip?.budget || 0; return { total, paid, due, left: total - paid - due, by };
  };
  HM.settle = () => { // who paid what; half of everything shared belongs to each
    const p = [0, 0]; let half = 0; for (const x of [...S.all('spends').map(s => ({ n: HM.krw(s.amount, s.cur), w: s.who, own: s.split === false })), ...S.all('bookings').filter(b => b.paid === 'paid' && b.price).map(b => ({ n: HM.krw(b.price, b.cur), w: b.who }))]) { if (x.w !== 0 && x.w !== 1) continue; p[x.w] += x.n; if (!x.own) half += (x.w ? -1 : 1) * x.n / 2; }
    return { p, diff: half }; // diff > 0: the second person owes the first
  };
  const PHASE = [['now', '지금'], ['jan', '1월'], ['feb', '2월'], ['week', '출발 전 일주일'], ['day', '출발하는 날'], ['trip', '여행 중']]; Object.defineProperty(HM, 'PHASE', { get: () => (HM.first() ? PHASE : PHASE.filter(p => p[0] !== 'jan' && p[0] !== 'feb')) });
  // small sums to the won, large ones in 만원
  HM.sum = n => (Math.abs(n) < 1e5 ? HM.won(n) : HM.manwon(n));
})();
