/* Photos: when and where they were taken, small copies for the pages, putting many in at once, and files for the other phone. */
(function () {
  const HM = (globalThis.HM = globalThis.HM || {});
  const { $, $$, esc } = HM, D = HM.date, S = HM.store, ic = HM.ic, A = HM.act;
  const p2 = n => String(n).padStart(2, '0'), local = ms => { const d = new Date(ms); return `${D.str(d)}T${p2(d.getHours())}:${p2(d.getMinutes())}`; };

  /* ---------- the day a picture was taken ---------- */
  const good = (y, m, d, h = 12, i = 0) => { y = +y; m = +m; d = +d; if (y < 1990 || m < 1 || m > 12 || d < 1 || d > 31 || +h > 23 || +i > 59) return null; const s = `${y}-${p2(m)}-${p2(d)}`; return s > D.add(D.str(new Date()), 1) || D.str(D.of(s)) !== s ? null : `${s}T${p2(h)}:${p2(i)}`; };
  const exif = v => { // the camera's own note inside the file
    let p = -1; for (let i = 0; i < v.byteLength - 20; i++) if (v.getUint32(i) === 0x45786966 && !v.getUint16(i + 4)) { p = i + 6; break; } if (p < 0) return {};
    const le = v.getUint16(p) === 0x4949, u2 = o => v.getUint16(p + o, le), u4 = o => v.getUint32(p + o, le), out = {}, dir = (o, f) => { if (!o || p + o + 2 > v.byteLength) return; for (let i = 0, n = u2(o); i < n && i < 200; i++) { const e = o + 2 + i * 12; if (p + e + 12 > v.byteLength) return; f(u2(e), e); } };
    const text = e => { const n = u4(e + 4), o = n > 4 ? u4(e + 8) : e + 8; let s = ''; for (let i = 0; i < Math.min(n, 24); i++) s += String.fromCharCode(v.getUint8(p + o + i)); return s; }, when = s => { const m = s.match(/(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d)/); return m && good(...m.slice(1)); }, deg = e => { const o = u4(e + 8), r = i => u4(o + i * 8) / (u4(o + i * 8 + 4) || 1); return r(0) + r(1) / 60 + r(2) / 3600; };
    let sub = 0, gps = 0, plain = null; dir(u4(4), (t, e) => { if (t === 0x8769) sub = u4(e + 8); else if (t === 0x8825) gps = u4(e + 8); else if (t === 0x132) plain = when(text(e)); });
    dir(sub, (t, e) => { if (t === 0x9003 || (t === 0x9004 && !out.t)) out.t = when(text(e)) || out.t; }); out.t ||= plain;
    const g = {}; dir(gps, (t, e) => { if (t === 1 || t === 3) g[t] = String.fromCharCode(v.getUint8(p + e + 8)); else if (t === 2 || t === 4) g[t] = deg(e); }); if (g[2] && g[4]) { const la = g[1] === 'S' ? -g[2] : g[2], lo = g[3] === 'W' ? -g[4] : g[4]; if (Math.abs(la) <= 90 && Math.abs(lo) <= 180) out.at = [lo, la]; } return out;
  };
  // sure: from the camera or a camera's file name; the rest (chat apps, the day a file was saved) is only a guess
  HM.photoMeta = async f => {
    let o = {}; try { o = exif(new DataView(await f.slice(0, 262144).arrayBuffer())); } catch { } if (o.t) return { ...o, sure: true };
    const n = f.name || ''; let m = n.match(/^PXL_(20\d\d)(\d\d)(\d\d)_(\d\d)(\d\d)/); if (m) return { ...o, t: local(Date.UTC(+m[1], m[2] - 1, +m[3], +m[4], +m[5])), sure: true };
    m = n.match(/(?:^|\D)(20\d\d)[-_.]?([01]\d)[-_.]?([0-3]\d)[-_ T.]{1,3}([0-2]\d)[-_.:]?([0-5]\d)[-_.:]?[0-5]\d/); let t = m && good(...m.slice(1)); if (t) return { ...o, t, sure: !/kakao|screenshot|line_/i.test(n) };
    m = n.match(/(?:^|\D)(20\d\d)[-_.]?([01]\d)[-_.]?([0-3]\d)(?=\D|$)/); t = m && good(...m.slice(1)); if (t) return { ...o, t, sure: false };
    m = n.match(/(?:^|\D)(1[0-9]{12})(?=\D|$)/); if (m && +m[1] < Date.now()) return { ...o, t: local(+m[1]), sure: false };
    return { ...o, t: f.lastModified && Date.now() - f.lastModified > 36 * 36e5 ? local(f.lastModified) : null, sure: false };
  };
  // the longest run of days without a gap of more than four: that is the trip, stray pictures do not stretch it
  HM.photoSpan = L => { const n = {}; for (const x of L) if (x.t) n[x.t.slice(0, 10)] = (n[x.t.slice(0, 10)] || 0) + (x.sure ? 3 : 1); const R = []; for (const d of Object.keys(n).sort()) { const r = R[R.length - 1]; if (r && D.diff(r.b, d) <= 4) { r.b = d; r.n += n[d]; } else R.push({ a: d, b: d, n: n[d] }); } return R.sort((a, b) => b.n - a.n)[0] || null; };

  /* ---------- keeping them ---------- */
  const open = f => createImageBitmap(f, { imageOrientation: 'from-image' }).catch(() => { throw new Error('image'); });
  const size = (b, max, q) => { const k = Math.min(1, max / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(b.width * k)); c.height = Math.max(1, Math.round(b.height * k)); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(b, 0, 0, c.width, c.height); return new Promise((ok, no) => c.toBlob(x => { c.width = c.height = 0; x ? ok(x) : no(new Error('blob')); }, 'image/jpeg', q)); };
  const shrink = async (f, max = 1600, q = .84) => { const b = await open(f); try { return await size(b, max, q); } finally { b.close?.(); } };
  const toUrl = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => no(r.error); r.readAsDataURL(b); });
  let idb; const box = () => (idb ||= new Promise((ok, no) => { const r = indexedDB.open('hm-photos', 1); r.onupgradeneeded = () => r.result.createObjectStore('p'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }));
  const run = async (m, f) => { const d = await box(); return new Promise((ok, no) => { const t = d.transaction('p', m), q = f(t.objectStore('p')); if (m === 'readonly') { q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); } else { t.oncomplete = () => ok(q.result); t.onerror = t.onabort = () => no(t.error || q.error); } }); };
  const get = k => run('readonly', s => s.get(k)), put = (b, k) => run('readwrite', s => s.put(b, k)), urls = {}, asUrl = (k, b) => (urls[k] ||= URL.createObjectURL(b));
  // the same file gets the same name, so choosing a photo twice does not keep it twice
  const nameOf = async f => { try { const a = await new Blob([f.slice(0, 131072), f.slice(Math.max(0, f.size - 65536)), String(f.size)]).arrayBuffer(); return 'i:h' + [...new Uint8Array(await crypto.subtle.digest('SHA-256', a))].slice(0, 10).map(b => b.toString(16).padStart(2, '0')).join(''); } catch { return 'i:' + S.id(); } };
  // one after the other: a page full of old photos must not open forty big pictures at once
  let line = Promise.resolve(); const turn = f => { const p = line.then(f, f); line = p.catch(() => 0); return p; };
  const small = async r => { if (urls['t' + r]) return urls['t' + r]; let b = await get('t' + r); if (!b) b = await turn(async () => { const old = await get('t' + r); if (old) return old; const big = await get(r); if (!big) return null; const t = await shrink(big, 480, .74); put(t, 't' + r).catch(() => 0); return t; }); return b ? asUrl('t' + r, b) : null; };
  const own = r => /^(data:|a:)/.test(r);
  const phone = {
    keep: toUrl, blob: r => (own(r) ? fetch(HM.src(r)).then(x => x.blob()) : get(r)), url: async r => { if (own(r)) return HM.src(r); if (urls[r]) return urls[r]; const b = await get(r); return b ? asUrl(r, b) : null; }, thumb: async r => (own(r) ? HM.src(r) : small(r)),
    put: async b => { const k = 'i:' + S.id(); await put(b, k); return k; },
    add: async f => { const k = await nameOf(f); if (await get(k)) return k; const b = await open(f); try { const big = await size(b, 1600, .84), t = await size(b, 480, .74); await put(big, k); await put(t, 't' + k); } finally { b.close?.(); } return k; },
    drop: L => run('readwrite', s => { let q; for (const r of L) for (const k of [r, 's' + r, 't' + r]) { q = s.delete(k); if (urls[k]) { URL.revokeObjectURL(urls[k]); delete urls[k]; } } return q || s.count(); }),
    // they travel with the file for the other phone, a size smaller
    pack: async (refs, tell) => { const out = {}; let n = 0; for (const r of refs) { const x = (await get('s' + r)) || (await get(r).then(b => b && shrink(b, 1100, .72))); if (x) out[r] = await toUrl(x); tell?.(++n); } return out; },
    unpack: async o => { let n = 0; for (const [k, u] of Object.entries(o)) { if (!/^i:[\w-]+$/.test(k) || !/^data:image\/jpeg;base64,/.test(u) || (await get(k))) continue; const s = atob(u.slice(u.indexOf(',') + 1)), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); await put(new Blob([a], { type: 'image/jpeg' }), k); n++; } return n; },
  };
  const shared = assets => { const up = async b => 'a:' + (await assets.upload(b)).id, url = async r => HM.src(r) || null; return { keep: up, put: up, blob: async r => (await fetch(HM.src(r))).blob(), add: async f => up(await shrink(f)), url, thumb: url }; };
  HM.usePhotos = assets => { HM.photo = assets ? shared(assets) : phone; };

  /* ---------- on the page: small ones, and only when they are about to be seen ---------- */
  // the first trip's own cover sits in the data itself, too long to be written into the page
  const fill = async i => { const r = i.dataset.photo === '@main' ? S.main?.cover : i.dataset.photo; if (!r) return; try { const u = await (i.dataset.big ? HM.photo.url(r) : HM.photo.thumb(r)); if (u) i.src = u; else { i.alt = '이 사진은 찍은 휴대폰에만 있어요'; i.closest('button')?.classList.add('gone'); } } catch (e) { console.warn(e); } };
  // the page and the sheet each scroll inside their own box, so each needs its own watcher to look a screen ahead
  const eyes = {}, eye = i => { const r = i.closest('#view') ? '#view' : '#sheet>div', o = eyes[r]?.box === $(r) ? eyes[r] : (eyes[r] = { box: $(r), io: new IntersectionObserver((L, io) => { for (const x of L) if (x.isIntersecting) { io.unobserve(x.target); fill(x.target); } }, { root: $(r), rootMargin: '900px 0px', scrollMargin: '0px 300px' }) }); o.io.observe(i); };
  HM.fillPhotos = () => { if (HM.photo) for (const i of $$('img[data-photo]')) if (!i.src && !i._on) { i._on = 1; 'IntersectionObserver' in globalThis ? eye(i) : fill(i); } };

  /* ---------- many at once: straight into the days they were taken on ---------- */
  HM.photoJob = null; const wait = []; let busy = false;
  // L: [{f, t, sure}], t = local time taken or null
  HM.photoImport = (id, L) => { wait.push({ id, L }); if (!busy) go(); };
  const go = async () => {
    busy = true; let lock = null, bad = 0, full = false, last; try { lock = await navigator.wakeLock?.request('screen'); } catch { } HM.native?.keep?.();
    while (wait.length && !full) {
      const { id, L } = wait.shift(), t = S.trips().find(x => x.id === id); if (!t) continue; last = id; const job = (HM.photoJob = { id, n: 0, all: L.length }), docs = new Map(), has = new Set(HM.tripDiary(id).flatMap(e => e.photos || [])); S.changed();
      L.sort((a, b) => ((a.t || '9') < (b.t || '9') ? -1 : 1));
      for (const x of L) {
        try {
          const k = await HM.photo.add(x.f); if (!S.trips().some(q => q.id === id)) break;
          if (!has.has(k)) { has.add(k); const day = x.t && x.t.slice(0, 10), inside = day && !t.rough && day >= D.add(t.start, -1) && day <= D.add(t.end, 1), nd = !day || !(inside || x.sure), at = nd ? 'nd' : day, date = nd ? t.start : day; const doc = docs.get(at) && S.get('diary', docs.get(at)); if (doc) S.patch('diary', doc.id, { photos: [...(doc.photos || []), k] }); else docs.set(at, S.put('diary', { date, ...(nd ? { nd: 1 } : {}), trip: id, by: null, text: null, photos: [k], at: Date.now() })); }
        } catch (e) { console.warn(e); if (/quota/i.test(e?.name + e?.message)) { full = true; bad += L.length - job.n; break; } bad++; }
        job.n++; S.changed();
      }
    }
    HM.photoJob = null; busy = false; wait.length = 0; lock?.release?.().catch?.(() => 0); S.flush(); S.changed();
    HM.toast(full ? `휴대폰 저장 공간이 부족해서 ${bad}장은 넣지 못했어요` : bad ? `사진 ${bad}장은 열 수 없는 형식이라 빠졌어요. 갤러리에서 JPG로 저장한 뒤 다시 넣어 주세요` : '사진을 다 넣었어요'); if (last) HM.photosIn?.(last);
  };
  addEventListener('beforeunload', e => { if (HM.photoJob) e.preventDefault(); });

  /* ---------- a file for the other phone; more than a hundred photos go in several files ---------- */
  const PER = 120;
  HM.send = async (title, name, data, refs) => {
    refs = [...new Set(refs)].filter(r => /^i:/.test(r)); if (!HM.photo?.pack) refs = []; const n = Math.max(1, Math.ceil(refs.length / PER)), text = async (i, tell) => { const o = i ? { app: 'honeymoon', v: 1, at: Date.now(), cols: {}, tomb: {} } : data, p = refs.slice(i * PER, (i + 1) * PER); return JSON.stringify({ ...o, ...(Object.keys(o.cols.trips || {}).length ? { app: 'our-trip' } : {}), ...(p.length ? { photos: await HM.photo.pack(p, tell) } : {}) }); }, file = i => `${name}${n > 1 ? `-${i + 1}` : ''}.json`;
    if (refs.length < 13) return HM.saveFile(file(0), await text(0), 'application/json');
    // the pictures are read first, so that the share menu opens on the very tap
    HM.sheet(title, `<p>${n > 1 ? `사진이 ${refs.length}장이라 파일 ${n}개로 나눴어요. 차례로 모두 보내 주세요. 받는 쪽은 어떤 순서로 넣어도 돼요.` : `사진 ${refs.length}장을 함께 담아요.`}</p><div class="rows" id="sdL" style="margin-top:8px"></div><p class="sub sm" style="margin-top:12px">받은 사람은 설정의 ‘백업 파일 합치기’에서 파일을 고르면 돼요.</p>`);
    const st = Array.from({ length: n }, () => ({ s: '', n: 0 })); let made = null, busy = false; const all = i => Math.min(PER, refs.length - i * PER), row = (x, i) => `<div class="row1" data-k="s${i}"><div><b class="b">${n > 1 ? `${i + 1}번째 파일` : '여행 파일'}</b><br><span class="sub sm">${x.s === 'done' ? '보냈어요' : x.s === 'ready' ? '준비됐어요' : x.s === 'busy' ? `사진을 담고 있어요 ${x.n}/${all(i)}` : `사진 ${all(i)}장`}</span></div><button class="btn sm${x.s === 'done' ? ' line' : ''}" data-i="${i}" ${x.s === 'busy' ? 'disabled' : ''}>${x.s === 'done' ? '다시' : x.s === 'ready' ? '보내기' : '준비'}</button></div>`, show = () => { const e = $('#sdL'); if (e) HM.render(e, st.map(row).join('')); return e; };
    const make = async i => { if (busy) return; busy = true; if (made) st[made.i].s = st[made.i].s === 'done' ? 'done' : ''; made = null; st[i].s = 'busy'; st[i].n = 0; show(); try { const t = await text(i, k => { st[i].n = k; if (!(k % 5)) show(); }); made = { i, t }; st[i].s = 'ready'; } catch (e) { console.warn(e); st[i].s = ''; HM.toast('사진을 담지 못했어요. 다시 눌러 주세요'); } busy = false; show(); };
    show(); $('#sdL').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i; if (made?.i !== i) return make(i); HM.saveFile(file(i), made.t, 'application/json'); st[i].s = 'done'; show(); const nx = st.findIndex(x => !x.s); if (nx >= 0) setTimeout(() => make(nx), 1500); }; make(0);
  };
})();
