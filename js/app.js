/* Boot, routing and the one draw loop. */
(function () {
  const HM = globalThis.HM, { $, $$, esc } = HM, S = HM.store, ui = HM.ui, V = HM.views, ic = HM.ic, claude = globalThis.claude;
  const TABS = [['home', '홈', 'home'], ['plan', '일정', 'plan'], ['map', '지도', 'map'], ['wallet', '예약', 'ticket'], ['prep', '준비', 'prep']];
  const scrolls = {}; let shown = '', booted = false, late = false;

  const parse = () => { const m = location.hash.slice(1).match(/^([a-z]+)(?:-(.+))?$/); let page = m?.[1] || 'home'; const rest = m?.[2]; if (page !== 'map' && !V[page]) page = 'home'; const args = !rest ? [] : page === 'map' ? (rest.match(/^([a-z]+)(?:-(.+))?$/) || []).slice(1).filter(Boolean) : [rest]; ui.args = args; ui.tab = page === 'map' ? 'map' : TABS.some(t => t[0] === page) ? page : 'home'; ui.page = page; };
  V.moves = () => `<header class="band" data-k="b"><h1 class="t">가는 길 한눈에</h1><p class="sub">누르면 지도에서 보여 줘요</p></header><div class="wrap" data-k="m">${HM.moveList()}</div>`;

  const pair = `<div class="bf">${HM.face(0)}${HM.heart}${HM.face(1)}</div>`;
  const loading = () => `<div class="boot">${pair}<p class="t" style="font-size:30px">우리 여행</p><p class="sub">${late ? '저장 공간에서 답이 없어요. 인터넷 연결을 확인하고 잠시 기다려 주세요.' : '일정을 불러오고 있어요'}</p></div>`;
  const blank = () => HM.firstRun?.() || `<div class="boot">${pair}<p class="t" style="font-size:30px">첫 여행을 만들어요</p><p class="sub">이름과 날짜만 적으면 시작할 수 있어요.</p><button class="btn" data-act="tripedit">시작하기</button></div>`;

  let queued = 0;
  HM.draw = () => { if (queued) return; queued = requestAnimationFrame(() => { queued = 0; draw(); }); };
  const ADD = ['home', 'plan', 'wallet', 'prep', 'diary', 'food'];
  const draw = () => {
    if (S.ready) { if (!$('#sheet').open) S.turn(); if (HM.setLegs() && booted) HM.liveStart(); }
    const own = HM.first(); HM.paintFaces(); const v = $('#view'), page = ui.page === 'map' ? (!own ? 'pins' : HM.wide() ? 'moves' : null) : ui.page, key = `${page}-${ui.args.join('-')}${own ? '' : '@' + S.cur}`;
    HM.nomap = !own || page === 'trips' || page === 'trip'; $('#app').toggleAttribute('data-nomap', HM.nomap); $('#app').toggleAttribute('data-fab', !!S.trip?.start && S.ready && ADD.includes(page));
    if (!S.ready) { HM.render(v, loading()); return; }
    if (!S.trip?.start && !S.trips().length) { HM.render(v, blank()); return; }
    if (page) {
      if (key !== shown) { const same = shown.split('-')[0] === page && page === 'plan' && shown.split('@')[1] === key.split('@')[1]; ui.came = shown.split('-')[0]; if (shown) scrolls[shown] = v.scrollTop; if (!same) v.textContent = ''; }
      // a card put in front would pull a strip that stands at its beginning along with the old first card
      const front = $$('.dts,.sh', v).filter(e => e.scrollLeft < 8); HM.render(v, V[page](ui.args[0])); for (const e of front) if (e.scrollLeft) e.scrollLeft = 0;
      if (key !== shown) { v.scrollTop = ui.back ? scrolls[key] || 0 : 0; ui.back = false; shown = key; if (page === 'wallet' && ui.args[0] === 'stay') $('#w-stay')?.scrollIntoView(); if (booted) v.focus({ preventScroll: true }); }
      after();
    }
    $('#app').dataset.tab = ui.tab; $$('#tabs a').forEach(a => (a.dataset.t === ui.tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    HM.map.sync(); booted = true; bars();
  };
  /* Android app: the status bar takes the colour at the top of the page */
  const bars = () => { if (HM.native?.bars && !$('#sheet').open) requestAnimationFrame(() => { let e = document.elementFromPoint(innerWidth / 2, 3), c = [255, 255, 255]; for (; e; e = e.parentElement) { const m = getComputedStyle(e).backgroundColor.match(/[\d.]+/g)?.map(Number); if (m && (m.length < 4 || m[3] > .9)) { c = m.slice(0, 3).map(Math.round); break; } } HM.native.bars('#' + c.map(n => n.toString(16).padStart(2, '0')).join(''), (c[0] * 299 + c[1] * 587 + c[2] * 114) / 1000 > 150); }); };
  // the photo's own colour at the top edge goes behind it, and from there to the status bar
  const cover = async cv => { const k = HM.homeShot(), r = k && (HM.src(k) || (await HM.photo?.url(k).catch(() => null))); if (!r) { cv.innerHTML = HM.first() ? HM.coverArt() : HM.scene(HM.sceneTrip(S.trip)); return; } const im = new Image(); im.alt = '우리 사진'; im.onload = () => { try { const c = document.createElement('canvas'); c.width = c.height = 1; const g = c.getContext('2d'); g.drawImage(im, 0, 0, im.naturalWidth, im.naturalHeight / 14, 0, 0, 1, 1); cv.style.background = `rgb(${[...g.getImageData(0, 0, 1, 1).data].slice(0, 3)})`; bars(); } catch { } }; im.src = r; cv.append(im); };
  const after = () => {
    const art = $('#panoArt'); if (art && !art.firstChild) art.innerHTML = HM.pano(); const cv = $('#cv'); if (cv && !cv.firstChild) cover(cv);
    for (const e of $$('[data-sc]')) if (!e.firstChild) { e.innerHTML = HM.scene(e.dataset.sc); e.style.background = HM.sceneTop(e.dataset.sc); }
    const s = $('#panoS'); if (s && ui.pano == null) { const w = HM.where(), i = ['oslo', 'kirkenes', 'havila', 'bergen', 'malaga'].indexOf(HM.phase() === 'during' ? S.get('days', w.date)?.leg : 'oslo'); ui.pano = 1; if (i > 0) s.scrollLeft = i * s.querySelector('.scene').offsetWidth; }
    const d = $('#days [aria-selected=true]'), n = $('#days'); if (d && n && n.dataset.at !== d.dataset.d) { n.scrollLeft = d.offsetLeft - n.clientWidth / 2 + d.offsetWidth / 2; n.dataset.at = d.dataset.d; }
    if ($('[data-atlas]')) HM.atlasDraw(); if ($('img[data-photo]')) HM.fillPhotos();
  };

  /* ---------- events ---------- */
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-go]'); if (g) { location.hash = g.dataset.go; return; }
    const el = e.target.closest('[data-act]'); if (!el) return; const f = HM.act[el.dataset.act]; if (!f) return; if (el.tagName === 'A' && el.dataset.act !== 'close') e.preventDefault(); f({ ...el.dataset }, el);
  });
  document.addEventListener('change', e => {
    const c = e.target.dataset?.ck; if (c) { const [k, id] = c.split('/'), on = e.target.checked; S.patch(k, id, { done: on }); if (on && k === 'tasks') HM.toast('끝냈어요', () => S.patch(k, id, { done: false })); }
    if (e.target.matches?.('[data-notify]')) { ui.notify = e.target.checked; HM.native?.setNotify?.(ui.notify); HM.syncNative(); if (ui.notify) HM.toast('알림을 켰어요'); }
  });
  addEventListener('hashchange', () => { const d = $('#sheet'); if (d.open) HM.leave(); parse(); if (HM.picking && ui.tab !== 'map') HM.picking(); draw(); });
  addEventListener('popstate', () => { ui.back = true; });
  $('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet') HM.leave(); }); $('#sheet').addEventListener('close', () => { if (HM.formNow) HM.leave(); });
  $('.grip').addEventListener('click', () => $('#mapPanel').classList.toggle('min'));
  document.addEventListener('keydown', e => { const s = e.target.closest?.('#panoS, .scene'); if (s && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); HM.act.pano({ n: e.key === 'ArrowRight' ? 1 : -1 }); } const t = e.target.closest?.('[role=tab]'); if (t && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { const L = $$('[role=tab]', t.parentElement), n = L[L.indexOf(t) + (e.key === 'ArrowRight' ? 1 : -1)]; if (n) { e.preventDefault(); n.focus(); n.click(); } } });
  let w0 = HM.wide(); addEventListener('resize', () => { if (HM.wide() !== w0) { w0 = HM.wide(); shown = ''; HM.draw(); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden) S.flush(); else if (S.ready) { S.reread(); HM.draw(); HM.liveStart(); } });
  setInterval(() => { if (!document.hidden && S.ready && !$('#sheet').open && (ui.page === 'home' || ui.page === 'ship')) HM.draw(); }, 30000);

  /* Android hardware back: close the sheet, then directions, then walk back home; false means leave the app */
  HM.back = () => { if ($('#sheet').open) { HM.close(); return true; } if (HM.picking) { HM.picking(); return true; } if (HM.mv.route) { HM.act.rtclose(); return true; } if (ui.page !== 'home') { ui.back = true; if (['plan', 'map', 'wallet', 'prep'].includes(ui.page) && !ui.args.length) location.hash = '#home'; else history.back(); return true; } return false; };
  HM.open = h => { if (/^#[a-z0-9-]+$/.test(h)) location.hash = h; }; // from a notification or a long press on the icon
  HM.notifyDenied = () => { ui.notify = false; HM.draw(); HM.toast('휴대폰 설정에서 이 앱의 알림을 허용해 주세요'); };
  const askNotify = () => { try { if (ui.notify || localStorage.hmAsked || !HM.native.setNotify) return; localStorage.hmAsked = '1'; } catch { return; } HM.ask('알림을 켤까요?', '비행기 전날과 출발 3시간 전, 할 일 마감 전날, 하빌라 잔금 마감, 깜깜해지는 시각을 알려 드려요. 설정에서 언제든 끌 수 있어요.', '알림 켜기', () => { ui.notify = true; HM.native.setNotify(true); HM.syncNative(); HM.draw(); HM.toast('알림을 켰어요'); }); };
  HM.incoming = t => { try { const o = JSON.parse(t); if (o.app === 'honeymoon' || o.app === 'our-trip') return HM.ask('받은 파일 합치기', '배우자가 보낸 여행 자료예요. 내 내용과 합칠까요? 같은 항목은 나중에 고친 쪽이 남아요.', '합치기', () => HM.mergeText(t)); } catch { } HM.act.import(); $('#imT').value = t; };

  /* ---------- start ---------- */
  const start = async st => {
    if (st?.hash && !location.hash) location.hash = st.hash; if (st?.day) ui.day = st.day; if (st?.shift) HM.shift = st.shift; if (st?.notify != null) ui.notify = st.notify;
    $('#fab').innerHTML = ic('plus'); $('#tabs').innerHTML = TABS.map(([k, n, i]) => `<a href="#${k}" data-t="${k}">${ic(i)}<span>${n}</span></a>`).join('');
    parse(); S.on(HM.draw); draw(); claude?.hot?.snapshot?.(() => ({ hash: location.hash, day: ui.day, shift: HM.shift, y: $('#view').scrollTop, form: HM.formNow ? { name: HM.formNow.name, args: HM.formNow.args, v: HM.formNow.read() } : null }));
    if (HM.native) { ui.notify = !!HM.native.getNotify?.(); HM.usePhotos(); await S.useLocal(); HM.syncNative(); const t = HM.native.takeIncoming?.(); setTimeout(() => (t ? HM.incoming(t) : askNotify()), t ? 400 : 1200); HM.liveStart(); }
    else if (claude?.use) {
      const tm = setTimeout(() => { late = true; HM.draw(); }, 10000), db = await claude.use('db').catch(() => null);
      if (db) S.useDb(db); else { await S.useLocal(); HM.toast('공유 저장 공간을 열 수 없어서 이 기기에만 저장해요'); } const un = S.on(() => { if (S.ready) { clearTimeout(tm); un(); } });
      claude.use('downloads').then(x => (HM.downloads = x)).catch(() => 0); claude.use('tts').then(x => (HM.live.tts = x)).catch(() => 0); claude.use('sample').then(x => (HM.live.sample = x)).catch(() => 0); claude.use('assets').then(x => { if (x) { HM.usePhotos(x); HM.draw(); } }).catch(() => 0); claude.use('mcp').then(x => { HM.live.digo = x; if (x) HM.draw(); }).catch(() => 0);
    } else { HM.usePhotos(); await S.useLocal(); }
    if (st?.form && HM.act[st.form.name]) { const un = S.on(() => { if (!S.ready) return; un(); requestAnimationFrame(() => HM.act[st.form.name](st.form.args || {}, null, st.form.v)); }); S.changed(); }
    if (st?.y) requestAnimationFrame(() => requestAnimationFrame(() => ($('#view').scrollTop = st.y)));
  };
  claude?.hot?.ready ? claude.hot.ready(start) : start(claude?.hot?.data ?? {});
})();
