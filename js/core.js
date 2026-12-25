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
      const [d, t] = local.split('T'), [y, m, dd] = d.split('-').map(Number), [h, mi] = t.split(':').map(Number), want = Date.UTC(y, m - 1, dd, h, mi);
      let g = want; for (let i = 0; i < 2; i++) { const p = parts(g, tz); g += want - Date.UTC(+p.year, p.month - 1, +p.day, +p.hour, +p.minute); } return g;
    },
    diff: (a, b) => { const x = parts(HM.now(), a), y = parts(HM.now(), b), u = p => Date.UTC(+p.year, p.month - 1, +p.day, +p.hour, +p.minute); return Math.round((u(x) - u(y)) / 6e4); },
  };
  HM.dur = min => { min = Math.round(min); const d = Math.floor(min / 1440), h = Math.floor((min % 1440) / 60), m = min % 60; return [d && d + '일', h && h + '시간', (m || (!d && !h)) && m + '분'].filter(Boolean).join(' '); };

  /* ---------- money ---------- */
  HM.CUR = { KRW: ['₩', 0], NOK: ['kr', 0], EUR: ['€', 2], USD: ['$', 2], QAR: ['QR', 0] };
  HM.won = n => Math.round(n).toLocaleString('ko-KR') + '원';
  HM.manwon = n => { n = Math.round(n / 1e4); return n >= 1e4 ? `${Math.floor(n / 1e4)}억 ${(n % 1e4).toLocaleString('ko-KR')}만원` : n.toLocaleString('ko-KR') + '만원'; };
  HM.money = (n, c) => (c === 'KRW' || !c ? HM.won(n) : c === 'EUR' ? '€' + (+n).toLocaleString('ko-KR', { maximumFractionDigits: 2 }) : c === 'USD' ? '$' + (+n).toLocaleString('ko-KR', { maximumFractionDigits: 2 }) : (+n).toLocaleString('ko-KR', { maximumFractionDigits: 0 }) + ' ' + c);
  HM.krw = (n, c) => (+n || 0) * (c === 'KRW' || !c ? 1 : (HM.store.trip?.rates || {})[c] || 0);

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
  HM.toast = (msg, undo) => {
    const el = HM.$('#toast'); clearTimeout(toastT);
    el.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button type="button">되돌리기</button>' : ''}`; if (el.showPopover) { try { el.hidePopover(); } catch { } try { el.showPopover(); } catch { } } void el.offsetWidth; el.className = 'on'; // above an open sheet too
    const off = () => { el.className = ''; }; if (undo) el.querySelector('button').onclick = () => { off(); undo(); };
    toastT = setTimeout(off, undo ? 6000 : 2600);
  };
  HM.copy = async (text, ok = '복사했어요') => {
    try { if (HM.native?.copy) HM.native.copy(text); else await navigator.clipboard.writeText(text); HM.toast(ok); return true; }
    catch { HM.sheet('직접 복사하기', `<p class="sub">아래 글을 길게 눌러 모두 선택한 뒤 복사하세요.</p><textarea class="field tall" readonly>${esc(text)}</textarea>`); return false; }
  };

  /* ---------- store ---------- */
  const COLS = ['days', 'stops', 'bookings', 'tasks', 'packs', 'spends', 'places', 'diary', 'notes', 'dates'];
  const subs = new Set(), LS = 'hm.data.v1';
  const S = (HM.store = {
    COLS, mode: 'wait', trip: null, canWrite: true, loaded: new Set(), tomb: {},
    c: Object.fromEntries(COLS.map(k => [k, new Map()])),
    on: f => (subs.add(f), () => subs.delete(f)),
    all: k => [...S.c[k].values()],
    get: (k, id) => S.c[k].get(id),
    get ready() { return S.mode === 'local' || (S.mode === 'db' && S.loaded.size > COLS.length); },
    id: () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
  });
  let raf = 0;
  const changed = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; subs.forEach(f => f()); }); };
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
    if (k === 'trip') S.trip = known || null; else if (known) S.c[k].set(id, { id, ...known }); else S.c[k]?.delete(id);
    HM.toast({ invalid_argument: '저장 권한이 없어요. 만든 사람에게 편집자로 초대해 달라고 하세요', not_granted: '저장 권한이 없어요. 만든 사람에게 편집자로 초대해 달라고 하세요', quota_exceeded: '저장 공간이 가득 찼어요. 안 쓰는 항목을 지워 주세요' }[e?.code] || '저장하지 못했어요. 인터넷 연결을 확인해 주세요'); changed();
  };
  const clean = o => { const r = {}; for (const k in o) if (k !== 'id' && o[k] !== undefined) r[k] = o[k]; return r; };
  let saveT;
  const persist = () => { clearTimeout(saveT); saveT = setTimeout(S.flush, 250); };
  S.flush = () => { if (S.mode !== 'local') return; const o = S.dump(), s = JSON.stringify(o); S.at = o.at; try { localStorage.setItem(LS, s); } catch { } HM.native?.save?.(s); HM.syncNative?.(); };
  S.dump = () => ({ app: 'honeymoon', v: 1, at: Date.now(), trip: S.trip, cols: Object.fromEntries(COLS.map(k => [k, Object.fromEntries([...S.c[k]].map(([id, d]) => [id, clean(d)]))])), tomb: S.tomb });

  S.put = (k, doc) => { const id = doc.id || S.id(), d = { ...doc, id, u: Date.now() }; S.c[k].set(id, d); delete S.tomb[k + '/' + id]; S.mode === 'db' ? send(`${k}/${id}`, { set: clean(d) }) : persist(); changed(); return id; };
  S.patch = (k, id, f) => { const o = S.c[k].get(id); if (!o) return; const p = {}; for (const x in f) if (JSON.stringify(o[x] ?? null) !== JSON.stringify(f[x] ?? null)) p[x] = f[x] ?? null; if (!Object.keys(p).length) return; p.u = Date.now(); S.c[k].set(id, { ...o, ...p }); S.mode === 'db' ? send(`${k}/${id}`, { patch: p }) : persist(); changed(); };
  S.del = (k, id) => { const o = S.c[k].get(id); if (!o) return; S.c[k].delete(id); S.tomb[k + '/' + id] = Date.now(); S.mode === 'db' ? send(`${k}/${id}`, { del: true }) : persist(); changed(); return () => S.put(k, o); };
  /* every field of the trip keeps its own time, the two names apart: one phone can change a photo and the other a date, and both stay */
  const flat = t => { const { u, at, who, ...o } = t || {}; if (who) [o.who0, o.who1] = who; return o; }, same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
  const times = t => { const a = { ...t?.at }; if (t && !t.at) for (const k in flat(t)) a[k] = t.u || 0; return a; };
  S.setTrip = (f, when) => { const u = Date.now(), p = { ...f, u }, had = !!S.trip; if (S.mode !== 'db') { const was = flat(S.trip), neu = flat(f); p.at = times(S.trip); for (const k in neu) if (when ? k in when : !same(neu[k], was[k])) p.at[k] = when ? when[k] : u; } S.trip = { ...S.trip, ...p }; S.mode === 'db' ? send('trip/main', had ? { patch: p } : { set: clean(S.trip) }) : persist(); changed(); };

  S.useDb = d => {
    db = d; S.mode = 'db'; S.server = {};
    const one = (path, data) => { if (data) S.server[path] = data; else delete S.server[path]; };
    const err = k => e => { S.loaded.add(k); S.error = e?.code || 'error'; changed(); };
    db.doc('trip/main').onSnapshot(s => { one('trip/main', s.exists ? s.data() : null); if (!queue.has('trip/main')) S.trip = s.exists ? { ...s.data() } : null; if (s.exists || !s.metadata?.fromCache) S.loaded.add('trip'); changed(); }, err('trip'));
    for (const k of COLS) db.collection(k).onSnapshot(s => {
      const seen = new Set();
      for (const x of s.docs) { const id = x.id, path = `${k}/${id}`; seen.add(id); one(path, x.data()); if (!queue.has(path)) S.c[k].set(id, { ...x.data(), id }); }
      for (const id of [...S.c[k].keys()]) if (!seen.has(id) && !queue.has(`${k}/${id}`)) { S.c[k].delete(id); one(`${k}/${id}`); }
      if (s.docs.length || !s.metadata?.fromCache) S.loaded.add(k); changed();
    }, err(k));
  };
  S.load = o => { S.trip = o.trip || S.trip; S.tomb = o.tomb || {}; for (const k of COLS) S.c[k] = new Map(Object.entries(o.cols?.[k] || {}).map(([id, d]) => [id, { ...d, id }])); };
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
  /* newest edit wins, item by item, so two phones can swap files in either order */
  S.merge = o => {
    if (o?.app !== 'honeymoon' || !o.cols) throw new Error('format'); let add = 0, upd = 0, del = 0;
    for (const k of COLS) for (const [id, d] of Object.entries(o.cols[k] || {})) { const m = S.c[k].get(id), t = S.tomb[`${k}/${id}`] || 0; if (!m && t > (d.u || 0)) continue; if (!m) add++; else if ((d.u || 0) > (m.u || 0)) upd++; else continue; const u = d.u; S.put(k, { ...d, id }); if (S.mode === 'local') S.c[k].get(id).u = u; }
    for (const [p, t] of Object.entries(o.tomb || {})) { const [k, id] = p.split('/'), m = S.c[k]?.get(id); if (m && t > (m.u || 0)) { S.del(k, id); del++; } }
    if (o.trip) {
      const a = flat(S.trip), b = flat(o.trip), ta = times(S.trip), tb = times(o.trip), f = {}, w = {};
      for (const k in b) if ((tb[k] || 0) > (ta[k] ?? -1)) { w[k] = tb[k] || 0; if (!same(a[k], b[k])) f[k] = b[k] ?? null; }
      if (Object.keys(f).length) { if ('who0' in f || 'who1' in f) f.who = [f.who0 ?? a.who0, f.who1 ?? a.who1]; delete f.who0; delete f.who1; const had = !!S.trip; S.setTrip(f, w); if (had) upd++; }
    }
    return { add, upd, del };
  };
})();
