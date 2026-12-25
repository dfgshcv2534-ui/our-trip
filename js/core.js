/* Small toolkit (escaping, dates, DOM patching) and the shared store.
   The store has two back ends with one interface: the page's shared database, or this phone's storage. */
(function () {
  const HM = (globalThis.HM = globalThis.HM || {});
  HM.$ = (s, r = document) => r.querySelector(s);
  HM.$$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (HM.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]));
  HM.url = u => (/^https:\/\/[^\s"'<>]+$/i.test(u || '') ? u : '');
  HM.native = globalThis.HMNative || null; // set by the Android app

  /* ---------- dates: calendar strings and wall-clock strings, never toISOString for "today" ---------- */
  const p2 = n => String(n).padStart(2, '0');
  const D = (HM.date = {
    of: s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); },
    str: d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`,
    add: (s, n) => { const d = D.of(s); d.setDate(d.getDate() + n); return D.str(d); },
    diff: (a, b) => Math.round((D.of(b) - D.of(a)) / 864e5),
    wd: s => '일월화수목금토'[D.of(s).getDay()],
    md: s => { const d = D.of(s); return `${d.getMonth() + 1}/${d.getDate()}`; },
    ko: s => { const d = D.of(s); return `${d.getMonth() + 1}월 ${d.getDate()}일 ${D.wd(s)}요일`; },
    short: s => `${D.md(s)} ${D.wd(s)}`,
    today: () => D.str(new Date(HM.now())),
  });
  HM.shift = 0; // "여행 중 화면 미리보기" moves the app's clock
  HM.now = () => Date.now() + HM.shift;
  const fmtCache = {};
  const parts = (ms, tz) => { const f = (fmtCache[tz] ||= new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })), o = {}; for (const p of f.formatToParts(ms)) o[p.type] = p.value; return o; };
  HM.tz = {
    at: (ms, tz) => { const p = parts(ms, tz); return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` }; },
    ms: (local, tz) => { // a local 'YYYY-MM-DDThh:mm' as shown on a clock in tz -> instant
      const [d, t = '12:00'] = local.split('T'), [y, m, dd] = d.split('-').map(Number), [h, mi] = t.split(':').map(Number), want = Date.UTC(y, m - 1, dd, h, mi);
      let g = want; for (let i = 0; i < 2; i++) { const p = parts(g, tz); g += want - Date.UTC(+p.year, p.month - 1, +p.day, +p.hour, +p.minute); } return g;
    },
    here: () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Seoul'; } catch { return 'Asia/Seoul'; } },
    diff: (a, b) => { const x = parts(HM.now(), a), y = parts(HM.now(), b), u = p => Date.UTC(+p.year, p.month - 1, +p.day, +p.hour, +p.minute); return Math.round((u(x) - u(y)) / 6e4); },
  };
  HM.dur = min => { min = Math.round(min); const d = Math.floor(min / 1440), h = Math.floor((min % 1440) / 60), m = min % 60; return [d && d + '일', h && h + '시간', (m || (!d && !h)) && m + '분'].filter(Boolean).join(' '); };

  /* ---------- money ---------- */
  HM.CUR = { KRW: '원', NOK: '크로네', EUR: '유로', USD: '달러', QAR: '리얄', JPY: '엔', CNY: '위안', TWD: '대만 달러', HKD: '홍콩 달러', MOP: '파타카', VND: '동', THB: '바트', PHP: '페소', IDR: '루피아', MYR: '링깃', SGD: '싱가포르 달러', KHR: '리엘', LAK: '킵', INR: '루피', NPR: '네팔 루피', LKR: '스리랑카 루피', MVR: '루피야', MNT: '투그릭', UZS: '숨', KZT: '텡게', GEL: '라리', AED: '디르함', TRY: '리라', EGP: '이집트 파운드', MAD: '모로코 디르함', JOD: '디나르', ILS: '셰켈', GBP: '파운드', CHF: '프랑', CZK: '코루나', HUF: '포린트', PLN: '즈워티', DKK: '덴마크 크로네', SEK: '스웨덴 크로나', ISK: '아이슬란드 크로나', RON: '레우', RUB: '루블', CAD: '캐나다 달러', AUD: '호주 달러', NZD: '뉴질랜드 달러', MXN: '멕시코 페소', PEN: '솔', BRL: '헤알', ARS: '아르헨티나 페소', CLP: '칠레 페소', ZAR: '랜드', KES: '실링', XPF: '퍼시픽 프랑', FJD: '피지 달러' };
  HM.won = n => Math.round(n).toLocaleString('ko-KR') + '원';
  HM.manwon = n => { n = Math.round(n / 1e4); return n >= 1e4 ? `${Math.floor(n / 1e4)}억 ${(n % 1e4).toLocaleString('ko-KR')}만원` : n.toLocaleString('ko-KR') + '만원'; };
  HM.money = (n, c) => (c === 'KRW' || !c ? HM.won(n) : c === 'EUR' ? '€' + (+n).toLocaleString('ko-KR', { maximumFractionDigits: 2 }) : c === 'USD' ? '$' + (+n).toLocaleString('ko-KR', { maximumFractionDigits: 2 }) : (+n).toLocaleString('ko-KR', { maximumFractionDigits: 0 }) + ' ' + c);
  HM.krw = (n, c) => (+n || 0) * (c === 'KRW' || !c ? 1 : (HM.store.trip?.rates || {})[c] || 0);
  HM.noRate = c => !!c && c !== 'KRW' && !((HM.store.trip?.rates || {})[c] > 0);

  /* ---------- DOM: render strings, patch only what changed, never touch a focused field ---------- */
  function patch(a, b) {
    if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName) { a.replaceWith(b); return; }
    if (a.nodeType === 3) { if (a.data !== b.data) a.data = b.data; return; }
    if (a.nodeType !== 1 || a.hasAttribute('data-keep')) return;
    for (const { name, value } of [...b.attributes]) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
    for (const { name } of [...a.attributes]) if (!b.hasAttribute(name) && !(name === 'open' && a.nodeName === 'DETAILS')) a.removeAttribute(name);
    if (a !== document.activeElement) {
      if (a.nodeName === 'INPUT') { if (/checkbox|radio/.test(a.type)) a.checked = b.hasAttribute('checked'); else if (a.type !== 'file' && a.value !== (b.getAttribute('value') ?? '')) a.value = b.getAttribute('value') ?? ''; }
      else if (a.nodeName === 'TEXTAREA' && a.value !== b.textContent) a.value = b.textContent;
    } else if (a.nodeName === 'TEXTAREA' || a.nodeName === 'SELECT') return;
    kids(a, b);
    if (a.nodeName === 'SELECT') a.value = b.querySelector('option[selected]')?.value ?? a.value;
  }
  const keyOf = n => (n.nodeType === 1 ? n.getAttribute('data-k') : null);
  function kids(a, b) {
    const keyed = new Map(); for (const n of a.childNodes) { const k = keyOf(n); if (k) keyed.set(k, n); }
    let cur = a.firstChild;
    for (const n of [...b.childNodes]) {
      const k = keyOf(n), hit = k && keyed.get(k);
      if (hit) { keyed.delete(k); if (hit !== cur) a.insertBefore(hit, cur); else cur = cur.nextSibling; patch(hit, n); continue; }
      if (cur && !keyOf(cur) && !k && cur.nodeName === n.nodeName) { const nx = cur.nextSibling; patch(cur, n); cur = nx; continue; }
      a.insertBefore(n, cur);
    }
    while (cur) { const nx = cur.nextSibling; cur.remove(); cur = nx; }
  }
  HM.render = (el, html) => { const t = document.createElement(el.nodeName); t.innerHTML = html; kids(el, t); };

  /* ---------- toast ---------- */
  let toastT;
  HM.toast = (msg, undo, label = '되돌리기') => {
    const el = HM.$('#toast'); clearTimeout(toastT);
    el.innerHTML = `<span>${esc(msg)}</span>${undo ? `<button type="button">${label}</button>` : ''}`; if (el.showPopover) { try { el.hidePopover(); } catch { } try { el.showPopover(); } catch { } } void el.offsetWidth; el.className = 'on'; // above an open sheet too
    const off = () => { el.className = ''; }; if (undo) el.querySelector('button').onclick = () => { off(); undo(); };
    toastT = setTimeout(off, undo ? 6000 : 2600);
  };
  HM.copy = async (text, ok = '복사했어요') => {
    try { if (HM.native?.copy) HM.native.copy(text); else await navigator.clipboard.writeText(text); HM.toast(ok); return true; }
    catch { HM.sheet('직접 복사하기', `<p class="sub">아래 글을 길게 눌러 모두 선택한 뒤 복사하세요.</p><textarea class="field tall" readonly>${esc(text)}</textarea>`); return false; }
  };

  /* ---------- store ---------- */
  const COLS = ['trips', 'days', 'stops', 'bookings', 'tasks', 'packs', 'spends', 'places', 'diary', 'notes', 'dates'];
  /* Many trips, one of them open. The first one is the document trip/main, every other one a document in `trips`.
     What is planned for a trip names it in `trip`; nothing named = the first one. The pages only ever see the open trip. */
  const PER = new Set(['days', 'stops', 'bookings', 'tasks', 'packs', 'spends', 'places', 'notes']), OWN = ['title', 'start', 'end', 'rough', 'where', 'line', 'cover', 'budget', 'rates', 'ratesAt', 'ratesBy', 'digoId'];
  const subs = new Set(), LS = 'hm.data.v1', ISO = /^\d{4}-\d\d-\d\d$/;
  let seen = [], view = null; // the open trip together with what belongs to the two of us
  const look = () => { const m = S.main, t = S.cur === 'main' ? null : S.c.trips.get(S.cur); if (!t) return m; if (seen[0] === m && seen[1] === t) return view; const o = { ...m }; for (const k of OWN) delete o[k]; seen = [m, t]; return (view = { ...o, ...(t.rates ? {} : { ratesAt: m?.ratesAt, ratesBy: m?.ratesBy }), ...t, rates: { ...m?.rates, ...t.rates } }); };
  const idOf = (k, id) => (k === 'days' && S.cur !== 'main' && ISO.test(id) ? `${S.cur}_${id}` : id), blank = d => ({ id: d, date: d, title: '', leg: 'x0' }), within = d => { const t = S.trip; return !!t?.start && !t.rough && d >= t.start && d <= t.end; };
  // the days of a trip other than the first one need not be made one by one: they follow from its dates
  const spread = L => { const t = S.trip, m = new Map(L.map(d => [d.date, { ...d, id: d.date }])); if (t?.start && !t.rough) for (let d = t.start, i = 0; d <= t.end && i < 92; d = D.add(d, 1), i++) if (!m.has(d)) m.set(d, blank(d)); return [...m.values()]; };
  const S = (HM.store = {
    COLS, PER, mode: 'wait', main: null, cur: 'main', canWrite: true, loaded: new Set(), tomb: {},
    c: Object.fromEntries(COLS.map(k => [k, new Map()])),
    on: f => (subs.add(f), () => subs.delete(f)),
    get trip() { return look(); },
    raw: k => [...S.c[k].values()],
    all: k => { const L = [...S.c[k].values()]; if (!PER.has(k)) return L; const M = L.filter(x => (x.trip || 'main') === S.cur); return k === 'days' && S.cur !== 'main' ? spread(M) : M; },
    get: (k, id) => { const o = S.c[k].get(idOf(k, id)); return k !== 'days' || S.cur === 'main' ? o : o ? { ...o, id: o.date } : within(id) ? blank(id) : undefined; },
    get ready() { return S.mode === 'local' || (S.mode === 'db' && S.loaded.size > COLS.length); },
    id: () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
  });
  let raf = 0;
  S.v = 0; const changed = () => { S.v++; if (!raf) raf = requestAnimationFrame(() => { raf = 0; subs.forEach(f => f()); }); };
  S.changed = changed;
  let db = null; const queue = new Map();

  /* one write at a time per document; later edits to the same document are folded together */
  const send = (path, op) => {
    const q = queue.get(path);
    if (q) { q.next = q.next && op.patch && !q.next.del ? (q.next.set ? { set: { ...q.next.set, ...op.patch } } : { patch: { ...q.next.patch, ...op.patch } }) : op; return; }
    const st = { next: op }; queue.set(path, st);
    (async () => {
      while (st.next) {
        const o = st.next; st.next = null;
        try { const ref = db.doc(path); if (o.del) await ref.delete(); else if (o.set) await ref.set(o.set); else await ref.update(o.patch); }
        catch (e) { if (/unavailable|rate_limited|timeout|aborted|internal/.test(e?.code || '') && (st.n = (st.n || 0) + 1) < 4) { await new Promise(r => setTimeout(r, 900 * st.n * st.n)); st.next ||= o; continue; } queue.delete(path); fail(path, e); return; }
        st.n = 0;
      }
      queue.delete(path);
    })();
  };
  const fail = (path, e) => {
    const [k, id] = path.split('/'), known = S.server?.[path];
    if (k === 'trip') S.main = known || null; else if (known) S.c[k].set(id, { id, ...known }); else S.c[k]?.delete(id);
    HM.toast({ invalid_argument: '저장 권한이 없어요. 만든 사람에게 편집자로 초대해 달라고 하세요', not_granted: '저장 권한이 없어요. 만든 사람에게 편집자로 초대해 달라고 하세요', quota_exceeded: '저장 공간이 가득 찼어요. 안 쓰는 항목을 지워 주세요' }[e?.code] || '저장하지 못했어요. 인터넷 연결을 확인해 주세요'); changed();
  };
  const clean = o => { const r = {}; for (const k in o) if (k !== 'id' && o[k] !== undefined) r[k] = o[k]; return r; };
  let saveT;
  const persist = () => { clearTimeout(saveT); saveT = setTimeout(S.flush, 250); };
  let full = false;
  S.flush = () => { if (S.mode !== 'local') return; const o = S.dump(), s = JSON.stringify(o); S.at = o.at; try { localStorage.setItem(LS, s); full = false; } catch (e) { console.warn(e); if (!full) HM.toast('휴대폰 저장 공간이 가득 차서 방금 것을 저장하지 못했어요'); full = true; } HM.native?.save?.(s); HM.syncNative?.(); };
  S.dump = () => ({ app: 'honeymoon', v: 1, at: Date.now(), trip: S.main, cols: Object.fromEntries(COLS.map(k => [k, Object.fromEntries([...S.c[k]].map(([id, d]) => [id, clean(d)]))])), tomb: S.tomb });

  // exactly as given: for files that come in and for undoing
  S.set = (k, doc) => { const id = doc.id || S.id(), d = { ...doc, id, u: Date.now() }; S.c[k].set(id, d); delete S.tomb[k + '/' + id]; S.mode === 'db' ? send(`${k}/${id}`, { set: clean(d) }) : persist(); changed(); return id; };
  // something new belongs to the open trip; what is there already stays where it is
  S.put = (k, doc) => { if (!PER.has(k)) return S.set(k, doc); const id = doc.id ? idOf(k, doc.id) : S.id(), old = S.c[k].get(id), { trip, ...d } = doc, t = old ? old.trip : trip || (S.cur === 'main' ? null : S.cur); S.set(k, { ...d, id, ...(t ? { trip: t } : {}) }); return k === 'days' ? doc.id : id; };
  S.patch = (k, id, f) => { if (k === 'days' && !S.c.days.has(idOf(k, id)) && S.get(k, id)) S.put(k, blank(id)); id = idOf(k, id); const o = S.c[k].get(id); if (!o) return; const p = {}; for (const x in f) if (JSON.stringify(o[x] ?? null) !== JSON.stringify(f[x] ?? null)) p[x] = f[x] ?? null; if (!Object.keys(p).length) return; p.u = Date.now(); if (k === 'trips' && S.mode !== 'db') p.at = { ...o.at, ...Object.fromEntries(Object.keys(p).filter(x => x !== 'u' && x !== 'at').map(x => [x, p.u])) }; S.c[k].set(id, { ...o, ...p }); S.mode === 'db' ? send(`${k}/${id}`, { patch: p }) : persist(); changed(); };
  S.del = (k, id) => S.drop(k, idOf(k, id));
  S.drop = (k, id) => { const o = S.c[k].get(id); if (!o) return; S.c[k].delete(id); S.tomb[k + '/' + id] = Date.now(); S.mode === 'db' ? send(`${k}/${id}`, { del: true }) : persist(); changed(); return () => S.set(k, o); };
  /* every field of the trip keeps its own time, the two names apart: one phone can change a photo and the other a date, and both stay */
  const flat = t => { const { u, at, who, ...o } = t || {}; if (who) [o.who0, o.who1] = who; return o; }, same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
  const times = t => { const a = { ...t?.at }; if (t && !t.at) for (const k in flat(t)) a[k] = t.u || 0; return a; };
  // `when` = from a file, always meant for the first trip. Otherwise the open trip takes what a trip has of its own, and the rest is about the two of us
  S.setTrip = (f, when) => {
    if (S.cur !== 'main' && !when) { const a = {}, b = {}; for (const k in f) (OWN.includes(k) ? a : b)[k] = f[k]; if (Object.keys(a).length) S.patch('trips', S.cur, a); if (!Object.keys(b).length) return; f = b; }
    const u = Date.now(), p = { ...f, u }, had = !!S.main; if (S.mode !== 'db') { const was = flat(S.main), neu = flat(f); p.at = times(S.main); for (const k in neu) if (when ? k in when : !same(neu[k], was[k])) p.at[k] = when ? when[k] : u; } S.main = { ...S.main, ...p }; S.mode === 'db' ? send('trip/main', had ? { patch: p } : { set: clean(S.main) }) : persist(); changed();
  };
  /* which trip the pages show: the one going on, else the first one until it is over, else the next one, else the latest.
     Opening another one by hand holds until the app is closed. */
  const known = id => id === 'main' || S.c.trips.has(id);
  S.trips = () => [...(S.main?.start ? [{ ...S.main, id: 'main' }] : []), ...S.c.trips.values()];
  S.auto = () => { const now = D.today(), L = S.trips().filter(t => t.start && t.end && !t.rough), m = S.main, on = L.filter(t => t.start <= now && t.end >= now).sort((a, b) => (a.start < b.start ? 1 : -1))[0]; if (on) return on.id; if (m?.start && m.end >= now) return 'main'; const nx = L.filter(t => t.start > now).sort((a, b) => (a.start < b.start ? -1 : 1))[0]; if (nx) return nx.id; return m?.start ? 'main' : S.trips().filter(t => t.start).sort((a, b) => (a.start < b.start ? 1 : -1))[0]?.id || 'main'; };
  S.turn = () => { if (S.pick && !known(S.pick)) S.pick = null; const id = S.pick || S.auto(); if (id === S.cur) return false; S.cur = id; return true; };
  S.show = id => { S.pick = id && id !== S.auto() ? id : null; S.turn(); changed(); };

  S.useDb = d => {
    db = d; S.mode = 'db'; S.server = {};
    const one = (path, data) => { if (data) S.server[path] = data; else delete S.server[path]; };
    const err = k => e => { S.loaded.add(k); S.error = e?.code || 'error'; changed(); };
    db.doc('trip/main').onSnapshot(s => { one('trip/main', s.exists ? s.data() : null); if (!queue.has('trip/main')) S.main = s.exists ? { ...s.data() } : null; if (s.exists || !s.metadata?.fromCache) S.loaded.add('trip'); changed(); }, err('trip'));
    for (const k of COLS) db.collection(k).onSnapshot(s => {
      const seen = new Set();
      for (const x of s.docs) { const id = x.id, path = `${k}/${id}`; seen.add(id); one(path, x.data()); if (!queue.has(path)) S.c[k].set(id, { ...x.data(), id }); }
      for (const id of [...S.c[k].keys()]) if (!seen.has(id) && !queue.has(`${k}/${id}`)) { S.c[k].delete(id); one(`${k}/${id}`); }
      if (s.docs.length || !s.metadata?.fromCache) S.loaded.add(k); changed();
    }, err(k));
  };
  S.load = o => { S.main = o.trip || S.main; S.tomb = o.tomb || {}; for (const k of COLS) S.c[k] = new Map(Object.entries(o.cols?.[k] || {}).map(([id, d]) => [id, { ...d, id }])); };
  S.useLocal = async () => {
    let o = null;
    try { o = JSON.parse(localStorage.getItem(LS) || 'null'); } catch { }
    try { const n = JSON.parse(HM.native?.load?.() || 'null'); if (n && (!o || n.at > o.at)) o = n; } catch { }
    if (!o && HM.native?.load) { try { o = await (await fetch('seed.json')).json(); } catch { } }
    if (o) S.load(o); S.mode = 'local'; persist(); changed();
  };
  /* the same phone may have this open twice, as an app and in a browser tab: take over what the other one saved */
  S.reread = () => { if (S.mode !== 'local') return; let o = null; try { o = JSON.parse(localStorage.getItem(LS) || 'null'); } catch { } if (o?.cols && o.at > (S.at || 0)) { S.at = o.at; S.load(o); changed(); } };
  addEventListener('storage', e => { if (e.key === LS) S.reread(); });
  // both of us may have changed the same trip: its name here, its cover there. Field by field, as for the first one
  const blend = (m, d) => { const at = (x, k) => x.at?.[k] ?? x.made ?? 0, o = { ...m, at: { ...m.at } }; let n = 0; for (const k of new Set([...Object.keys(m), ...Object.keys(d)])) { if (k === 'id' || k === 'u' || k === 'at' || k === 'made') continue; const t = at(d, k); if (t <= at(m, k)) continue; o.at[k] = t; if (!same(m[k], d[k])) { o[k] = d[k] ?? null; n++; } } o.u = Math.max(m.u || 0, d.u || 0); return n ? o : null; };
  /* newest edit wins, item by item, so two phones can swap files in either order. A file with other trips in it carries another name:
     the app as it was before would have mixed them into the honeymoon */
  S.merge = o => {
    if ((o?.app !== 'honeymoon' && o?.app !== 'our-trip') || !o.cols) throw new Error('format'); let add = 0, upd = 0, del = 0;
    for (const k of COLS) for (const [id, d] of Object.entries(o.cols[k] || {})) { const m = S.c[k].get(id), t = S.tomb[`${k}/${id}`] || 0; if (m && k === 'trips') { const b = blend(m, d); if (b) { upd++; const u = b.u; S.set(k, b); if (S.mode === 'local') S.c[k].get(id).u = u; } continue; } if (!m && t > (d.u || 0)) continue; if (!m) add++; else if ((d.u || 0) > (m.u || 0)) upd++; else continue; const u = d.u; S.set(k, { ...d, id }); if (S.mode === 'local') S.c[k].get(id).u = u; }
    for (const [p, t] of Object.entries(o.tomb || {})) { const [k, id] = p.split('/'), m = S.c[k]?.get(id); if (m && t > (m.u || 0)) { S.drop(k, id); del++; } }
    if (o.trip) {
      const a = flat(S.main), b = flat(o.trip), ta = times(S.main), tb = times(o.trip), f = {}, w = {};
      for (const k in b) if ((tb[k] || 0) > (ta[k] ?? -1)) { w[k] = tb[k] || 0; if (!same(a[k], b[k])) f[k] = b[k] ?? null; }
      if (Object.keys(f).length) { if ('who0' in f || 'who1' in f) f.who = [f.who0 ?? a.who0, f.who1 ?? a.who1]; delete f.who0; delete f.who1; const had = !!S.main; S.setTrip(f, w); if (had) upd++; }
    }
    return { add, upd, del };
  };
})();
