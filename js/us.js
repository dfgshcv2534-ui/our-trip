/* The two of us: faces, the cover photo, days to remember, our record with its stamps, the "+" button and the photo viewer. */
(function () {
  const HM = (globalThis.HM = globalThis.HM || {});
  const { $, $$, esc } = HM, D = HM.date, S = HM.store, ic = HM.ic, ui = HM.ui, A = HM.act, V = HM.views;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- faces: a photo or the drawn one, set once as a background, so a list with forty of them costs nothing ---------- */
  HM.src = ref => (!ref ? '' : /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(ref) ? ref : /^a:[\w-]+$/.test(ref) ? '/_blob/' + ref.slice(2) : '');
  const bg = (i, ref) => `url("${HM.src(ref) || 'data:image/svg+xml,' + encodeURIComponent(HM.faceArt(i).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '))}")`, worn = [];
  HM.paintFaces = () => { for (const i of [0, 1]) { const r = S.trip?.['face' + i] || 'art'; if (worn[i] !== r) { worn[i] = r; document.documentElement.style.setProperty('--face' + i, bg(i, r)); } } };
  HM.face = i => `<span class="face f${i}"></span>`;
  HM.faces = w => `<span class="faces">${w === 0 || w === 1 ? HM.face(w) : HM.face(0) + HM.face(1)}</span>`;

  /* ---------- a photo picked from the phone: drag and pinch until it sits right ---------- */
  const file = (id, label, cls = 'btn line') => `<label class="${cls}" style="position:relative;overflow:hidden">${label}<input type="file" accept="image/*" id="${id}" aria-label="사진 고르기" style="position:absolute;inset:0;opacity:0;width:100%;cursor:pointer"></label>`;
  HM.crop = (f, o) => new Promise(done => {
    const url = URL.createObjectURL(f), img = new Image(); let fin = 0; const end = v => { if (fin++) return; $('#sheet').removeEventListener('close', none); setTimeout(() => URL.revokeObjectURL(url), 1000); done(v); }, none = () => end(null);
    img.onerror = () => { HM.toast('이 사진은 열 수 없어요. 다른 사진을 골라 주세요'); end(null); };
    img.onload = () => {
      HM.sheet(o.title, `<div class="crop${o.round ? ' rnd' : ''}" id="crS" style="aspect-ratio:${o.w}/${o.h}"></div><input type="range" id="crZ" min="1" max="4" step="0.01" value="1" aria-label="크기" style="margin-top:8px"><p class="sub sm" style="text-align:center">사진을 밀어서 자리를 맞추세요. 두 손가락으로 벌리면 커져요.</p><div class="foot"><button class="btn line" data-act="close">취소</button><button class="btn" id="crB">이대로 쓰기</button></div>`);
      const st = $('#crS'), zr = $('#crZ'), W = st.clientWidth, H = st.clientHeight, base = Math.max(W / img.naturalWidth, H / img.naturalHeight), at = new Map(); let z = 1, x = (W - img.naturalWidth * base) / 2, y = (H - img.naturalHeight * base) * .4;
      const put = () => { const w = img.naturalWidth * base * z, h = img.naturalHeight * base * z; x = Math.min(0, Math.max(W - w, x)); y = Math.min(0, Math.max(H - h, y)); img.style.cssText = `position:absolute;left:0;top:0;width:${w}px;height:${h}px;max-width:none;transform:translate(${x}px,${y}px)`; };
      const zoom = (n, cx = W / 2, cy = H / 2) => { n = Math.min(4, Math.max(1, n)); x = cx - (cx - x) * n / z; y = cy - (cy - y) * n / z; z = n; zr.value = n; put(); };
      img.draggable = false; img.alt = ''; st.append(img); put(); zr.oninput = () => zoom(+zr.value);
      const mid = () => { const [a, b] = [...at.values()], r = st.getBoundingClientRect(); return [Math.hypot(a.x - b.x, a.y - b.y) || 1, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top]; };
      st.onpointerdown = e => { st.setPointerCapture(e.pointerId); at.set(e.pointerId, { x: e.clientX, y: e.clientY }); };
      st.onpointermove = e => { const p = at.get(e.pointerId); if (!p) return; const two = at.size === 2, m = two && mid(); const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; if (two) { const n = mid(); x += n[1] - m[1]; y += n[2] - m[2]; zoom(z * n[0] / m[0], n[1], n[2]); } else if (at.size === 1) { x += dx; y += dy; put(); } };
      st.onpointerup = st.onpointercancel = e => at.delete(e.pointerId); st.onwheel = e => { e.preventDefault(); const r = st.getBoundingClientRect(); zoom(z * (e.deltaY < 0 ? 1.08 : .93), e.clientX - r.left, e.clientY - r.top); };
      $('#sheet').addEventListener('close', none);
      $('#crB').onclick = () => { const c = document.createElement('canvas'), k = base * z; c.width = o.w; c.height = o.h; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, -x / k, -y / k, W / k, H / k, 0, 0, o.w, o.h); c.toBlob(async b => { try { end(await HM.photo[o.put ? 'put' : 'keep'](b)); } catch (e) { console.warn(e); HM.toast('사진을 저장하지 못했어요'); end(null); } }, 'image/jpeg', o.q || .8); };
    };
    img.src = url;
  });
  const COVER = { title: '커버 사진', w: 900, h: 1125, q: .78 }, FACE = { title: '얼굴 사진', w: 240, h: 240, round: 1, q: .84 };
  const setCover = async (f, id = S.cur) => { const r = f && await HM.crop(f, { ...COVER, put: id !== 'main' }); if (r) HM.setCover(id, r, '커버를 바꿨어요'); };
  document.addEventListener('change', e => { if (e.target.id === 'cvF') { const f = e.target.files[0]; e.target.value = ''; setCover(f); } });
  A.cover = () => HM.sheet('커버 사진', `${file('cvF', `${ic('cam')}다른 사진 고르기`, 'btn full')}<button class="btn line full" style="margin-top:10px" id="cvX">처음 그림으로</button>`, { ready: () => { $('#cvX').onclick = () => HM.setCover(S.cur, null, '처음 그림으로 바꿨어요'); } });
  HM.coverBtn = () => (!HM.photo ? '' : !HM.first() && HM.tripDiary(S.cur).some(e => e.photos?.length) ? `<button class="ic" data-act="tripcover" data-id="${esc(S.cur)}" aria-label="커버 사진 바꾸기">${ic('cam')}</button>` : S.trip?.cover ? `<button class="ic" data-act="cover" aria-label="커버 사진 바꾸기">${ic('cam')}</button>` : file('cvF', ic('cam'), 'ic'));

  A.me = ({ i }, _, dr) => {
    i = +i; const t = S.trip || {}, val = { face: t['face' + i], name: t.who?.[i], born: t['born' + i] }, ref = dr && 'face' in dr ? dr.face : val.face;
    HM.form(HM.who(i), [{ k: 'face', t: 'hide' }, { k: 'name', l: '이름', req: 1 }, { k: 'born', l: '생일', t: 'date' }], val, r => { const who = [t.who?.[0] || '나', t.who?.[1] || '짝꿍'], p = {}; who[i] = r.name; for (const [k, v] of [['who', who], ['face' + i, r.face], ['born' + i, r.born]]) if (JSON.stringify(v ?? null) !== JSON.stringify(t[k] ?? null)) p[k] = v ?? null; if (Object.keys(p).length) S.setTrip(p); }, { name: 'me', args: { i }, draft: dr,
      top: `<div class="mp"><span class="face" id="meF" style="--s:112px"></span><div class="btns c">${HM.photo ? file('meP', `${ic('cam')}사진 고르기`, 'btn line sm') : ''}${HM.src(ref) ? '<button type="button" class="btn line sm" id="meX">그림으로</button>' : ''}</div></div>`,
      ready: () => { $('#meF').style.backgroundImage = bg(i, ref); const again = v => { const d = HM.formNow.read(); A.me({ i }, null, { ...d, face: v }); }; if ($('#meX')) $('#meX').onclick = () => again(null); if ($('#meP')) $('#meP').onchange = async e => { const d = HM.formNow.read(), f = e.target.files[0]; if (!f) return; const r = await HM.crop(f, FACE); A.me({ i }, null, r ? { ...d, face: r } : d); }; } });
  };

  /* ---------- a tap on the heart ---------- */
  const HEART = 'M12 21S3 15 3 8.800A5 5 0 0 1 12 6a5 5 0 0 1 9 2.800C21 15 12 21 12 21Z';
  HM.heart = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART}"/></svg>`;
  A.love = (_, el) => { navigator.vibrate?.(18); if (still()) return; const r = el.getBoundingClientRect(), x = r.left + r.width / 2 - 13, y = r.top + r.height / 2 - 12; for (let i = 0; i < 14; i++) { const p = document.createElement('div'); p.innerHTML = `<svg class="pop" viewBox="0 0 24 24" style="left:${x}px;top:${y}px;--x:${(Math.random() * 220 - 110).toFixed(0)}px;--y:${(-70 - Math.random() * 190).toFixed(0)}px;--r:${(Math.random() * 90 - 45).toFixed(0)}deg;--z:${(.6 + Math.random() * .9).toFixed(2)};animation-delay:${i * 28}ms${i % 3 ? '' : ';fill:#ff9db4'}"><path d="${HEART}"/></svg>`; const s = p.firstChild; document.body.append(s); setTimeout(() => s.remove(), 1700); } };

  /* ---------- days to remember ---------- */
  const move = (d, n) => D.str(new Date(+d.slice(0, 4) + n, +d.slice(5, 7) - 1, +d.slice(8, 10), 12));
  HM.dates = () => {
    const t = S.main || {}, nm = !t.title || /신혼/.test(t.title) ? '신혼여행' : t.title, now = HM.where().date, out = [], add = (id, h, d, k, x) => { if (d) out.push({ id, h, d, k, n: D.diff(now, d), ...x }); };
    const next = (from, n0 = 1) => { let n = Math.max(n0, +now.slice(0, 4) - +from.slice(0, 4)); if (move(from, n) < now) n++; return n; }, hundred = (id, from, word, k, many) => { if (!from || from > now) return; const past = D.diff(from, now) + 1; for (let i = 0, c = Math.ceil(past / 100) * 100 || 100; i < many; i++, c += 100) add(`${id}${c}`, `${word} ${c.toLocaleString('ko-KR')}일`, D.add(from, c - 1), k); const y = next(from); add(`${id}y${y}`, `${word} ${y}주년`, move(from, y), k, { year: 1 }); };
    add('wed', '결혼식', t.wedding, 'ring'); add('go', `${nm} 떠나는 날`, t.start, 'plane'); add('back', '집에 오는 날', t.end, 'home');
    for (const x of S.trips()) if (x.id !== 'main' && x.start && !x.rough && x.end >= now) add('t' + x.id, `${HM.tripName(x)} 떠나는 날`, x.start, 'plane', { trip: x.id });
    add('met', '처음 만난 날', t.met, 'heart'); hundred('m', t.met, '만난 지', 'heart', 2); hundred('w', t.wedding, '결혼', 'ring', 1); if (t.wedding && t.wedding > now) add('wy1', '결혼 1주년', move(t.wedding, 1), 'ring', { year: 1 });
    for (const i of [0, 1]) if (t['born' + i]) add('b' + i, `${HM.who(i)} 생일`, move(t['born' + i], next(t['born' + i], 0)), 'cake', { year: 1 });
    for (const x of S.all('dates')) if (x.date) add('x' + x.id, x.title, x.yearly && x.date < now ? move(x.date, next(x.date)) : x.date, x.yearly ? 'cake' : 'star', { own: x.id, year: x.yearly });
    return out.sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : 0));
  };
  HM.dn = n => (n > 0 ? `D-${n.toLocaleString('ko-KR')}` : n === 0 ? '오늘' : `D+${(-n).toLocaleString('ko-KR')}`);
  HM.together = () => { const m = S.trip?.met, now = HM.where().date; return m && m <= now ? D.diff(m, now) + 1 : 0; };
  const ACT = { wed: 'tripedit', go: 'tripedit', back: 'tripedit', met: 'met' }, tap = x => (x.trip ? `data-act="opentrip" data-id="${esc(x.trip)}"` : x.own ? `data-act="date" data-id="${esc(x.own)}"` : /^b\d$/.test(x.id) ? `data-act="me" data-i="${x.id[1]}"` : `data-act="${ACT[x.id] || (x.id[0] === 'm' ? 'met' : 'tripedit')}"`);
  const long = d => `${d.slice(0, 4)}년 ${D.ko(d)}`;
  A.met = (_, __, dr) => HM.form('처음 만난 날', [{ k: 'met', l: '언제 만났나요', t: 'date' }], { met: S.trip?.met }, r => { if (r.met && r.met > D.today()) { HM.toast('오늘보다 뒤예요. 날짜를 다시 봐 주세요'); return false; } S.setTrip({ met: r.met }); }, { name: 'met', draft: dr, top: '<p class="sub" style="margin-bottom:12px">만난 날을 1일로 세어서 100일마다, 해마다 알려 드려요.</p>' });
  const dtF = [{ k: 'title', l: '무슨 날', req: 1, ph: '예: 프러포즈한 날' }, { k: 'date', l: '날짜', t: 'date', req: 1 }, { k: 'yearly', l: '해마다 돌아와요', t: 'check' }];
  A.datenew = (_, __, dr) => HM.form('날짜 추가', dtF, { yearly: true }, r => { S.put('dates', r); HM.toast('우리 날짜에 넣었어요'); }, { name: 'datenew', draft: dr, ok: '추가' });
  A.date = ({ id }, _, dr) => { const x = S.get('dates', id); if (x) HM.form(x.title, dtF, x, r => S.patch('dates', id, r), { name: 'date', args: { id }, draft: dr, del: () => { const undo = S.del('dates', id); HM.toast('지웠어요', undo); } }); };
  const asks = () => { const t = S.trip || {}; return [!t.met && ['met', '처음 만난 날 넣기', 'heart', ''], ...[0, 1].map(i => !t['born' + i] && ['me', `${HM.who(i)} 생일 넣기`, 'cake', `data-i="${i}"`])].filter(Boolean); };
  HM.dateRow = () => {
    const L = HM.dates().filter(x => x.n >= 0 && x.id !== (HM.first() ? 'go' : 't' + S.cur) && !(x.id === 'back' && HM.phaseOf(S.main, HM.where().date) === 'before')).slice(0, 4), Q = asks().filter(q => q[0] !== 'met');
    return `<nav class="dts" data-k="dts" aria-label="우리 날짜">${L.map(x => `<a href="#dates" data-k="${esc(x.id)}"><i>${ic(x.k)}</i><b class="num">${HM.dn(x.n)}</b><span>${esc(x.h)}</span><small>${D.short(x.d)}</small></a>`).join('')}${L.length < 4 && Q.length ? `<a href="#dates" class="ask" data-k="ask" data-act="${Q[0][0]}" ${Q[0][3]}><i>${ic(Q[0][2])}</i><span>${esc(Q[0][1])}</span></a>` : ''}<a class="all" href="#dates" data-k="all"><i>${ic('right')}</i>모두 보기</a></nav>`;
  };
  V.dates = () => {
    const L = HM.dates(), up = L.filter(x => x.n >= 0), was = L.filter(x => x.n < 0).reverse(), n = HM.together(), row = x => `<button class="row1" data-k="${esc(x.id)}" ${tap(x)}><i class="ri">${ic(x.k)}</i><div><b class="b">${esc(x.h)}</b><br><span class="sub sm">${long(x.d)}</span></div><b class="num dn${x.n === 0 ? ' now' : ''}">${HM.dn(x.n)}</b></button>`, Q = asks();
    return `${HM.head('malaga', '우리 날짜', n ? `함께한 지 ${n.toLocaleString('ko-KR')}일째예요` : '다가오는 날을 세어 드려요')}<div class="wrap">${Q.length ? `<section class="sec" data-k="q"><header><h2 class="t">이날도 넣어 볼까요</h2></header><div class="btns" style="margin-top:4px">${Q.map(([a, h, i, x]) => `<button class="btn line sm" data-act="${a}" ${x}>${ic(i)}${esc(h)}</button>`).join('')}</div></section>` : ''}
<section class="sec" data-k="up"><header><h2 class="t">다가오는 날</h2></header>${up.length ? `<div class="rows">${up.map(row).join('')}</div>` : '<p class="sub">날짜를 넣으면 여기에서 세어 드려요.</p>'}</section>${was.length ? `<section class="sec" data-k="was"><header><h2 class="t">지나온 날</h2></header><div class="rows">${was.map(row).join('')}</div></section>` : ''}
<button class="btn full" style="margin-top:16px" data-act="datenew" data-k="add">${ic('plus')}날짜 추가</button><button class="btn line full" style="margin-top:10px" data-act="ics" data-k="ics">${ic('plan')}휴대폰 캘린더에 넣기</button></div>`;
  };

  /* ---------- our record: a stamp for every place, then lines and photos day by day ---------- */
  const PLACE = { oslo: ['OSLO', 'NORWAY'], kirkenes: ['KIRKENES', '69°43′N'], havila: ['HAVILA', '2,448 KM'], bergen: ['BERGEN', 'NORWAY'], malaga: ['MÁLAGA', 'ESPAÑA'] }, ICON = { oslo: 'map', kirkenes: 'sky', havila: 'ship', bergen: 'home', malaga: 'sun' };
  const stamps = HM.stamps = () => {
    const now = HM.where().date, all = S.raw('days').filter(d => !d.trip).sort(HM.by(d => d.id)), L = Object.keys(PLACE).map(k => [k, all.find(d => d.leg === k)?.id]).filter(x => x[1]); if (!L.length) return ''; const got = L.filter(x => x[1] <= now).length;
    return `<section class="sec" data-k="st"><header><h2 class="t">여행 도장</h2><span class="sub sm">${got}/${L.length}</span></header><div class="stamps">${L.map(([k, d], i) => { const on = d <= now, r = [-9, 7, -5, 10, -7][i % 5], [a, b] = PLACE[k]; return `<a class="L-${k}${on ? ' on' : ''}" href="#plan-${d}" data-k="${k}" aria-label="${HM.LEGS[k].ko} 도장, ${on ? '받았어요' : D.ko(d) + '에 받아요'}"><svg viewBox="0 0 120 120" style="transform:rotate(${on ? r : 0}deg)" aria-hidden="true"><defs><path id="sT${k}" d="M18 60a42 42 0 0 1 84 0"/><path id="sB${k}" d="M11 60a49 49 0 0 0 98 0"/></defs><circle cx="60" cy="60" r="56"/><circle cx="60" cy="60" r="35"/><text><textPath href="#sT${k}" startOffset="50%">${a}</textPath></text><text class="s"><textPath href="#sB${k}" startOffset="50%">${b}</textPath></text><text class="d" x="60" y="82">${+d.slice(5, 7)}.${+d.slice(8)}</text></svg>${ic(ICON[k])}<span>${HM.LEGS[k].ko}</span></a>`; }).join('')}</div></section>`;
  };
  const pics = (P, h) => (P?.length ? `<div class="photos n${P.length}">${P.map(p => `<button data-act="photo" data-p="${esc(p)}" data-k="${esc(p)}" aria-label="사진 크게 보기"><img data-keep data-photo="${esc(p)}"${P.length < 3 ? ' data-big="1"' : ''} alt="${esc(h)} 사진"></button>`).join('')}</div>` : '');
  const entry = e => `<article class="mem" data-k="${esc(e.id)}"><header>${e.by === 0 || e.by === 1 ? HM.face(e.by) : HM.faces(null)}<b>${esc(e.by === 0 || e.by === 1 ? HM.who(e.by) : '함께')}</b><button class="ic" data-act="diary" data-id="${esc(e.id)}" aria-label="고치기">${ic('edit')}</button></header>${e.text ? `<p>${esc(e.text)}</p>` : ''}${pics(e.photos, D.ko(e.date))}</article>`;
  const byDay = (a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : (b.at || 0) - (a.at || 0));
  // twenty days at a time; photos without a day stand under the name of their trip
  V.diary = () => {
    const E = S.all('diary').sort(byDay), n = E.reduce((x, e) => x + (e.photos?.length || 0), 0), of = e => (e.nd ? `nd${HM.tripOf(e)?.id || ''}` : e.date), G = [...new Set(E.map(of))], max = ui.dn || 20;
    return `${HM.head('oslo', '우리 기록', E.length ? `${G.length}일, 사진 ${n.toLocaleString('ko-KR')}장` : '한 줄이면 충분해요')}<div class="wrap">${E.length ? '' : `<section class="sec" data-k="no" style="text-align:center;padding-block:24px"><span class="faces" style="--s:76px">${HM.face(0)}${HM.face(1)}</span><p class="t" style="font-size:22px;margin:14px 0 4px">첫 페이지를 채워 볼까요</p><p class="sub">청첩장 나온 날, 짐 싸는 밤도 좋아요.</p></section>`}<button class="btn full" style="margin-top:14px" data-act="diarynew" data-k="new">${ic('edit')}한 줄 남기기</button>${HM.first() ? stamps() : ''}${G.slice(0, max).map(k => { const L = E.filter(e => of(e) === k), e = L[0], d = e.date, t = HM.tripOf(e), i = t && !t.rough && !e.nd && d >= t.start && d <= t.end ? D.diff(t.start, d) + 1 : 0; return `<section class="sec" data-k="d${esc(k)}"><header><h2 class="t">${e.nd ? esc(t ? HM.tripName(t) : '날짜 모름') : HM.koy(d)}</h2>${t && !e.nd ? `<a class="more sm" href="#trip-${esc(t.id)}">${esc(HM.tripName(t))}${i ? ` ${i}일째` : ''}${ic('right')}</a>` : e.nd && t ? `<a class="more sm" href="#trip-${esc(t.id)}">${esc(HM.span(t).split(',')[0])}${ic('right')}</a>` : ''}</header>${L.map(entry).join('')}</section>`; }).join('')}${G.length > max ? `<button class="btn line full" style="margin-top:14px" data-act="diarymore" data-k="more">지난 기록 더 보기</button>` : ''}</div>`;
  };
  // the same lines under a day of the plan
  A.diarymore = () => { ui.dn = (ui.dn || 20) + 20; HM.draw(); };
  HM.dayMem = date => { const E = S.all('diary').filter(e => e.date === date && !e.nd && (!e.trip || e.trip === S.cur)).sort(byDay); if (!E.length && date > HM.where().date) return ''; return `<section class="sec" data-k="mem"><header><h2 class="t">이날의 기록</h2><button class="more" data-act="diarynew" data-d="${date}">${ic('plus')}남기기</button></header>${E.map(entry).join('') || '<p class="sub">사진 한 장, 한 줄이면 돼요.</p>'}</section>`; };
  // the newest photos on the first page
  HM.memCard = () => {
    const E = S.all('diary').sort(byDay), P = E.flatMap(e => (e.photos || []).map(p => ({ p, e }))).slice(0, 4), last = E.find(e => e.text), ago = HM.yearsAgo(), sh = ago && HM.tripShot(ago.t);
    return `<section class="sec" data-k="mem"><header><h2 class="t">우리 기록</h2><a class="more" href="#diary">${E.length ? '모두 보기' : '열기'}</a></header>${ago ? `<a class="quo ago" href="#trip-${esc(ago.t.id)}" data-k="ago">${sh ? `<img data-keep data-photo="${esc(sh)}" data-k="${esc(sh.slice(0, 40))}" alt="">` : `<i class="ri">${ic('heart')}</i>`}<span>${ago.k}년 전 이맘때<small>${esc(HM.tripName(ago.t))}</small></span>${ic('right')}</a>` : ''}${last ? `<button class="quo" data-act="diary" data-id="${esc(last.id)}">${last.by === 0 || last.by === 1 ? HM.face(last.by) : HM.faces(null)}<span>${esc(last.text.length > 90 ? last.text.slice(0, 88) + '…' : last.text)}<small>${last.nd ? esc(HM.tripName(HM.tripOf(last))) : HM.koy(last.date)}</small></span></button>` : ''}${pics(P.map(x => x.p), '여행')}${E.length ? '' : `<button class="quo" data-act="diarynew">${HM.faces(null)}<span>오늘은 어떤 날이었나요<small>한 줄이나 사진 한 장을 남겨 보세요</small></span></button>`}</section>`;
  };

  // swiping stays inside the trip the photo belongs to
  A.photo = ({ p, t }) => {
    const own = e => HM.tripOf(e)?.id, tid = t && t !== 'x' ? t : own(S.all('diary').find(e => e.photos?.includes(p)) || {}), day = e => (e.nd || !e.date ? '' : HM.koy(e.date));
    const L = (tid ? [...HM.tripDiary(tid)] : S.all('diary').filter(e => !own(e)).sort((a, b) => byDay(b, a))).flatMap(e => (e.photos || []).map(x => ({ x, e }))); if (!L.some(o => o.x === p)) L.push({ x: p, e: {} }); let i = L.findIndex(o => o.x === p);
    HM.sheet(' ', `<div class="vw" id="vw">${L.map(({ x, e }) => `<figure><img data-p="${esc(x)}" alt="${day(e)} 사진"><figcaption>${day(e) ? `<b>${day(e)}</b>` : ''}${e.text ? `<br>${esc(e.text.length > 120 ? e.text.slice(0, 118) + '…' : e.text)}` : ''}</figcaption></figure>`).join('')}</div>`, { cls: 'full', head: `<button class="btn ghost sm" id="vwC">${ic('cam')}커버로</button>` });
    const v = $('#vw'), I = $$('img', v), load = () => [i, i + 1, i - 1].forEach(async n => { const m = I[n]; if (!m || m.src) return; const u = await HM.photo.url(m.dataset.p).catch(() => null); if (u) m.src = u; else m.alt = '이 사진은 찍은 휴대폰에만 있어요'; }), say = () => { $('#shT').textContent = `${i + 1} / ${L.length}`; load(); };
    v.scrollLeft = i * v.clientWidth; say(); v.onscroll = () => { const n = Math.round(v.scrollLeft / v.clientWidth); if (n !== i) { i = n; say(); } };
    $('#vwC').onclick = async () => { const id = tid || S.cur; if (id !== 'main') return HM.setCover(id, L[i].x); try { const b = await HM.photo.blob(L[i].x); if (!b) throw new Error('none'); setCover(b, id); } catch (e) { console.warn(e); HM.toast('이 사진은 이 휴대폰에 없어요'); } };
  };

  /* ---------- one button for everything that can be added ---------- */
  A.add = () => {
    const w = HM.where().date, days = HM.days(), day = ui.page === 'plan' && ui.day ? ui.day : days.some(d => d.id === w) ? w : ui.day || S.trip?.start || days[0]?.id;
    HM.sheet('무엇을 넣을까요', `${HM.tripTag()}<div class="tiles add">${[['stopnew', '일정', 'plan', 'havila', `data-d="${day || ''}"`], ['staypick', '숙소', 'bed', 'oslo', ''], ['booknew', '투어·표', 'ticket', 'kirkenes', 'data-kind="tour"'], ['spendnew', '쓴 돈', 'coin', 'bergen', ''], ['diarynew', '한 줄·사진', 'heart', 'malaga', ''], ['tasknew', '할 일', 'prep', 'fjord', ''], ['packnew', '짐', 'bag', 'home', ''], ['placenew', '맛집·장소', 'fork', 'malaga', 'data-city=""']].map(([a, n, i, c, x]) => `<button class="L-${c}" data-act="${a}" ${x}><i>${ic(i)}</i>${n}</button>`).join('')}</div><button class="btn line full" style="margin-top:14px" data-act="tripnew">${ic('plus')}지난 여행 넣기</button>`);
  };
  // the nights still without a bed first, since that is what is usually being typed in
  A.staypick = () => {
    const L = S.all('bookings').filter(b => b.kind === 'stay').sort(HM.by(b => b.dep || '9')), open = L.filter(b => b.paid === 'todo'), none = HM.nights().find(n => n.kind === 'none'), d = none?.d || S.trip?.start; if (!open.length) return A.booknew({ kind: 'stay', d });
    HM.sheet('어느 숙소인가요', `<div class="rows">${open.map(b => `<button class="row1" data-act="booking" data-id="${esc(b.id)}"><i class="ri">${ic('bed')}</i><div><b class="b">${esc(HM.LEGS[S.get('days', (b.dep || '').slice(0, 10))?.leg]?.ko || b.title)}</b><br><span class="sub sm">${b.dep ? D.short(b.dep.slice(0, 10)) : ''}${b.arr ? ` – ${D.short(b.arr.slice(0, 10))}, ${D.diff(b.dep.slice(0, 10), b.arr.slice(0, 10))}박` : ''}</span></div>${ic('right')}</button>`).join('')}</div><button class="btn line full" style="margin-top:14px" data-act="booknew" data-kind="stay" data-d="${d || ''}">${ic('plus')}다른 숙소 넣기</button>`);
  };
})();
