/* Installable web app: what a phone browser offers in place of an app store. Loaded first, and only in the hosted copy. */
(function () {
  const UA = navigator.userAgent, own = matchMedia('(display-mode: standalone)'), installed = () => own.matches || navigator.standalone === true;
  const ios = /iPhone|iPad|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), android = /Android/.test(UA), kakao = /KAKAOTALK/i.test(UA);
  // Only Chrome installs through Google Play. Installs from Samsung Internet can be stopped as unsafe, and pages opened inside another app cannot install at all.
  const chrome = /Chrome\/\d/.test(UA) && !/SamsungBrowser|; wv\)|KAKAOTALK|NAVER|Whale|EdgA|OPR\/|Instagram|FBA[NV]|Line\//i.test(UA);
  const away = android && !chrome ? ['크롬에서 열기', `intent://${location.host}${location.pathname}#Intent;scheme=https;package=com.android.chrome;end`, '설치는 크롬에서 해야 막히지 않아요. 크롬으로 이어서 여세요.']
    : ios && kakao ? ['사파리에서 열기', `kakaotalk://web/openExternal?url=${encodeURIComponent(location.href)}`, '설치는 사파리에서 할 수 있어요. 사파리로 이어서 여세요.'] : null;
  const HM = (globalThis.HM = globalThis.HM || {});
  let offer = null, done = false, here = false, offline = false; const redraw = () => HM.draw?.();
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); if (away) return; offer = e; redraw(); const n = document.getElementById('wNow'); if (n) n.innerHTML = '<button class="btn full" style="margin-bottom:18px" data-web="install">바로 설치하기</button>'; });
  addEventListener('appinstalled', () => { offer = null; done = true; HM.close?.(); redraw(); });

  const save = (name, text, mime) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: mime })); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); };
  const keep = () => navigator.storage?.persist?.().catch(() => 0);
  globalThis.HMNative = {
    http: (u, id) => { fetch(u, { credentials: 'omit', referrerPolicy: 'no-referrer' }).then(r => (r.ok ? r.text() : Promise.reject(r.status))).then(t => HM.onHttp(id, true, t), () => HM.onHttp(id, false, '')); },
    share: text => { if (navigator.share) navigator.share({ text }).catch(e => { if (e.name !== 'AbortError') HM.copy(text); }); else HM.copy(text); },
    // browsers hand a .txt file to other apps but refuse .json
    shareFile: (name, text, mime) => {
      const down = () => { save(name, text, mime); HM.toast(/calendar/.test(mime) ? '캘린더 파일을 내려받았어요. 열면 캘린더에 들어가요' : '백업 파일을 내려받았어요'); };
      const f = /json/.test(mime) && new File([text], name.replace(/json$/, 'txt'), { type: 'text/plain' });
      if (f && navigator.canShare?.({ files: [f] })) navigator.share({ files: [f] }).catch(e => { if (e.name !== 'AbortError') down(); }); else down();
    },
    bars: hex => { const [m, ...more] = document.querySelectorAll('meta[name=theme-color]'); more.forEach(x => x.remove()); if (m) { m.removeAttribute('media'); if (m.content !== hex) m.content = hex; } },
  };

  /* ---------- first opening: install, then bring in the travel data ---------- */
  const big = (t, x) => `<button class="btn full" style="margin-top:10px" ${x}>${t}</button>`;
  const pick = line => `<label class="btn full${line ? ' line' : ''}" style="position:relative;margin-top:${line ? 0 : 10}px">여행 자료 넣기<input type="file" id="frF" accept=".json,.txt,application/json,text/plain,application/octet-stream" style="position:absolute;inset:0;opacity:0;width:100%"></label><p class="sub sm">자료는 이 휴대폰에만 저장돼요.</p><button class="more" data-act="tripedit">자료 없이 새로 만들기</button>`;
  HM.firstRun = () => {
    const app = installed(), skip = '<button class="more" data-web="here">설치하지 않고 여기서 쓰기</button>';
    const [say, rest] = app || here ? ['받은 여행 자료 파일을 한 번만 넣으면 돼요.', pick()]
      : done ? ['설치했어요. 여행 자료를 넣고, 다음부터는 새로 생긴 아이콘으로 여세요.', pick()]
      : away ? [away[2], `<a class="btn full" style="margin-top:10px" href="${away[1]}">${away[0]}</a>${skip}`]
      // on an iPhone the installed app cannot see what was put into Safari, so the data goes in afterwards
      : ios ? ['앱으로 설치한 다음, 새로 생긴 아이콘으로 열어서 여행 자료를 넣으세요.', big('앱으로 설치하기', 'data-web="install"') + skip]
      : ['앱으로 설치한 다음 여행 자료를 넣으세요.', big('앱으로 설치하기', 'data-web="install"') + pick(1)];
    return `<div class="boot" data-k="first"><img src="icons/any-192.png" width="96" height="96" alt="" style="margin-bottom:6px"><p class="t" style="font-size:30px">우리 신혼여행</p><p class="sub" style="text-wrap:balance">${say}</p>${rest}</div>`;
  };
  document.addEventListener('change', async e => { if (e.target.id !== 'frF') return; const f = e.target.files[0]; e.target.value = ''; if (f && HM.mergeText(await f.text())) { HM.toast('여행 자료를 넣었어요'); keep(); } });

  const list = L => `<ol style="list-style:decimal;padding-left:24px;display:grid;gap:12px">${L.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const install = async () => {
    if (offer) { const o = offer; offer = null; HM.close(); o.prompt(); const r = await o.userChoice.catch(() => null); if (r?.outcome === 'accepted') HM.toast('설치하고 있어요. 곧 홈 화면이나 앱 목록에 생겨요'); redraw(); return; }
    HM.sheet('앱으로 설치하기', `<div id="wNow"></div>${ios ? list(['사파리에서 <b class="b">공유</b> 버튼을 누르세요.', '<b class="b">홈 화면에 추가</b>를 누르세요.', '새로 생긴 아이콘으로 열어서 여행 자료를 넣으세요.'])
      : android ? `${list(['크롬 오른쪽 위 <b class="b">⋮</b>를 누르세요.', '<b class="b">홈 화면에 추가</b>를 누르세요. ‘앱 설치’로 보일 때도 있어요.', '<b class="b">설치</b>를 누르세요. ‘바로가기 만들기’ 말고 ‘설치’예요.'])}<p class="sub" style="margin-top:16px">이런 메뉴가 안 보이면 다른 앱 안에서 연 화면이에요. 크롬에서 다시 여세요.</p><a class="btn line full" style="margin-top:10px" href="intent://${location.host}${location.pathname}#Intent;scheme=https;package=com.android.chrome;end">크롬에서 열기</a>`
      : list(['크롬 주소창 오른쪽의 <b class="b">설치</b> 버튼을 누르세요.'])}`);
  };
  const ACT = { install, here: () => { here = true; redraw(); }, invite: () => HMNative.share(`우리 신혼여행 앱이에요. 안드로이드는 크롬, 아이폰은 사파리로 열어서 설치하세요.\n${location.origin}${location.pathname}`) };
  document.addEventListener('click', e => ACT[e.target.closest?.('[data-web]')?.dataset.web]?.());

  /* ---------- the phone part of the settings page ---------- */
  HM.webPart = () => {
    const row = (i, h, p, web) => `<${web ? `button data-web="${web}"` : 'div'} class="row1">${HM.ic(i)}<div><b class="b">${h}</b><br><span class="sub sm">${p}</span></div>${web ? `${HM.ic('right')}</button>` : '</div>'}`;
    return `<section class="sec" data-k="d"><header><h2 class="t">휴대폰</h2></header><div class="rows">${installed() || done || away ? '' : row('plus', '앱으로 설치하기', '홈 화면에 아이콘이 생기고 전체 화면으로 열려요', 'install')}${row('two', '배우자 휴대폰에도 설치하기', '앱 주소를 보내요. 여행 자료는 위의 ‘배우자 휴대폰으로 보내기’로 보내세요', 'invite')}${row('map', '인터넷 없이 보기', offline ? '준비됐어요. 지도까지 이 휴대폰에 들어 있어요' : '지도를 내려받는 중이에요. 와이파이에서 잠시 켜 두세요')}${row('info', '알림은 캘린더로', '이 앱은 알림을 울리지 못해요. 위의 ‘휴대폰 캘린더에 넣기’를 쓰면 출발과 마감 전에 캘린더가 알려 줘요')}${row('copy', '자료는 이 휴대폰에만 있어요', `${ios ? '앱을 지우면' : '크롬에서 ‘쿠키 및 사이트 데이터’를 지우면'} 함께 지워져요. 가끔 파일로 보내 두세요`)}</div></section>`;
  };

  /* ---------- offline copy ---------- */
  if (installed()) keep();
  if ('serviceWorker' in navigator) addEventListener('load', async () => {
    const sw = navigator.serviceWorker, had = !!sw.controller, born = Date.now(); let reg, asked = born, fresh = false, used = false;
    // a new version is taken at once while nothing has been touched yet, otherwise when the app is put away
    const idle = () => !document.getElementById('sheet').open && !HM.mv?.route && !HM.picking, take = () => { if (!fresh || !idle()) return; fresh = false; HM.store.flush?.(); try { sessionStorage.hmNew = '1'; } catch { } setTimeout(() => location.reload(), 200); };
    for (const t of ['pointerdown', 'keydown']) addEventListener(t, () => (used = true), { once: true, capture: true });
    sw.addEventListener('controllerchange', () => { if (!had) return; fresh = true; if (!used || document.hidden) take(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) setTimeout(() => document.hidden && take(), 400); else if (reg && Date.now() - asked > 6e5) { asked = Date.now(); reg.update().catch(() => 0); } });
    try { if (sessionStorage.hmNew) { delete sessionStorage.hmNew; setTimeout(() => HM.toast('앱이 새로워졌어요'), 700); } } catch { }
    try { reg = await sw.register('sw.js'); await sw.ready; offline = true; redraw(); if (!had) HM.toast('이제 인터넷 없이도 열려요'); } catch (e) { console.warn(e); }
  });
})();
