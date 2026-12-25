/* Shared pieces of interface: icons, sheets, forms, and the state that survives a reload. */
(function () {
  const HM = (globalThis.HM = globalThis.HM || {});
  const { $, esc } = HM, D = HM.date, S = HM.store;
  const I = {
    home: '<path d="M4 11.5 12 5l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-4V15h-5v5.5h-4A1.5 1.5 0 0 1 4 19Z"/>', plan: '<rect x="4" y="5.5" width="16" height="15" rx="3"/><path d="M4 10.5h16M8.5 3.5v4M15.5 3.5v4M8.5 14.5h3"/>', map: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.4"/>', ticket: '<path d="M4 9V7.5A1.5 1.5 0 0 1 5.5 6h13A1.5 1.5 0 0 1 20 7.5V9a3 3 0 0 0 0 6v1.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 16.5V15a3 3 0 0 0 0-6Z"/><path d="M14 6.5v2M14 11v2M14 15.5v2"/>', prep: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="m8.5 12.2 2.5 2.5 4.7-5.2"/>',
    plane: '<path d="M21 4.5c-1-1-2.6-.6-3.6.4L14 8.3 5.5 6 4 7.5l7 3.9-3.3 3.3-2.7-.4L4 15.5l3 1.5 1.5 3 1.2-1-.4-2.7 3.3-3.3 3.9 7 1.5-1.5L15.7 10l3.4-3.4c1-1 2-1.1 1.9-2.1Z"/>', ship: '<path d="M4 14.5 12 12l8 2.5-1.8 4.5M5.8 19 4 14.5M6.5 13.5V9h11v4.5M9 9V6h6v3M12 3.5V6M3 20.5c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1"/>', bed: '<path d="M3.5 18.5v-12M3.5 15.5h17v3M20.5 15.5V13a3 3 0 0 0-3-3H10v5.5"/><circle cx="6.8" cy="11.7" r="1.7"/>',
    train: '<rect x="6" y="4" width="12" height="13" rx="3.5"/><path d="M6 11h12M9 20l1.5-3M15 20l-1.5-3M9.5 14h.01M14.5 14h.01M12 4v7"/>', bus: '<rect x="4.5" y="5" width="15" height="12.5" rx="2.5"/><path d="M4.5 12h15M8 17.5v2M16 17.5v2M8 14.8h.01M16 14.8h.01"/>', tram: '<rect x="6.5" y="7" width="11" height="10.5" rx="2.5"/><path d="M6.5 12.5h11M12 7V3.5M8.5 3.5h7M9 20.5l1.5-3M15 20.5l-1.5-3"/>', taxi: '<path d="M5 16.5v-3l1.8-4.3A2 2 0 0 1 8.6 8h6.8a2 2 0 0 1 1.8 1.2L19 13.5v3M4 13.5h16v4H4ZM6.5 17.5v2M17.5 17.5v2M10 8V5.5h4V8"/>', walk: '<circle cx="13" cy="4.8" r="1.8"/><path d="m9 21 2.2-5.5L9.5 13l1-4.5L8 10v3M10.5 8.5l3.3.5 1.2 2.8 2.5.7M11.2 15.5l3 2L15.5 21"/>',
    fork: '<path d="M7 3.5v6a2.5 2.5 0 0 0 5 0v-6M9.5 3.5v17M16.5 20.5v-6H14.5c0-6 .5-10 3.5-11v11"/>', cup: '<path d="M5 9h11v5.5A4.5 4.5 0 0 1 11.5 19h-2A4.5 4.5 0 0 1 5 14.5ZM16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M8.5 3.5c-1 1.2 1 2 0 3.2M12.5 3.5c-1 1.2 1 2 0 3.2"/>', eye: '<path d="M4 8.5A1.5 1.5 0 0 1 5.5 7H8l1.5-2h5L16 7h2.5A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5Z"/><circle cx="12" cy="13" r="3.5"/>', bag: '<path d="M5.5 8.5h13l1 11.5h-15ZM9 11V7.5a3 3 0 0 1 6 0V11"/>', star: '<path d="m12 4 2.4 5 5.6.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.6-.8Z"/>', heart: '<path d="M12 20S4.5 15 4.5 9.7A4 4 0 0 1 12 7.6a4 4 0 0 1 7.5 2.1C19.5 15 12 20 12 20Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>', moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4 7 7 0 0 0 20 14.5Z"/>', temp: '<path d="M10 13.5V5.5a2 2 0 0 1 4 0v8a4 4 0 1 1-4 0ZM12 16.5V9"/>', sky: '<path d="M3 15c2-7 4-7 6-3s4 4 6-1 4-5 6-3M4.5 19.5c2-3 4-3 6-1s4 2 9-2M7 4.5h.01M16.5 4h.01M12 6.5h.01"/>', snow: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/>', wine: '<path d="M8 3.5h8l.5 5a4.5 4.5 0 0 1-9 0ZM12 13v7M8.5 20.5h7M7.7 8h8.6"/>', plug: '<path d="M9 3.5v5M15 3.5v5M6.5 8.5h11v2.5a5.5 5.5 0 0 1-11 0ZM12 16.5v4"/>', pass: '<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><circle cx="12" cy="10.5" r="3.5"/><path d="M8.5 10.5h7M9 17h6"/>', card: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="M3.5 10h17M7 15h3.5"/>',
    two: '<circle cx="8.5" cy="8.5" r="3"/><path d="M3 19c.4-3.4 2.4-5.2 5.5-5.2S13.6 15.6 14 19"/><circle cx="16.5" cy="9.5" r="2.5"/><path d="M16.5 14.2c2.7 0 4.2 1.6 4.5 4.3"/>', phone: '<path d="M6 4h3.5L11 8.5 9 10a11 11 0 0 0 5 5l1.5-2 4.5 1.5V18a2 2 0 0 1-2 2A14 14 0 0 1 4 6a2 2 0 0 1 2-2Z"/>', chat: '<path d="M4.5 6.5A2 2 0 0 1 6.5 4.5h11a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H11L6.5 19.5v-4a2 2 0 0 1-2-2Z"/><path d="M8.5 8.7h7M8.5 11.5h4.5"/>', coin: '<circle cx="12" cy="12" r="8.2"/><path d="M7.5 9.5 9.7 15 12 9.5l2.3 5.5 2.2-5.5M6.8 12h10.4"/>', info: '<circle cx="12" cy="12" r="8.2"/><path d="M12 11v5M12 8h.01"/>', book: '<path d="M5 5.5A2 2 0 0 1 7 3.5h12v14H7a2 2 0 0 0-2 2ZM5 19.5a2 2 0 0 0 2 1h12v-3M9 7.5h6"/>', plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="m6 6 12 12M18 6 6 18"/>', left: '<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>', down: '<path d="m5.5 9 6.5 6.5L18.5 9"/>', check: '<path d="m5 12.5 4.7 4.7L19.2 7.6"/>', dots: '<path d="M5.5 12h.01M12 12h.01M18.5 12h.01" stroke-width="3.4"/>', right: '<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>', copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 5.5A2 2 0 0 0 13.5 4H6.5A2.5 2.5 0 0 0 4 6.5v7a2 2 0 0 0 1.5 2"/>', nav: '<path d="M20 4 4 11l7 2 2 7Z"/>', gear: '<path d="M4 7.5h8.5M18.5 7.5H20M4 16.5h1.5M11.5 16.5H20"/><circle cx="15.5" cy="7.5" r="2.7"/><circle cx="8.5" cy="16.5" r="2.7"/>', alert: '<path d="M12 4.5 21 19.5H3ZM12 10.5v4M12 17h.01"/>', trash: '<path d="M5 7h14M9.5 7V4.5h5V7M7 7l.8 12.5h8.4L17 7M10.5 10.5v5.5M13.5 10.5v5.5"/>', edit: '<path d="m5 19 .8-3.8L16 5l3 3L8.8 18.2ZM14 7l3 3"/>', spark: '<path d="M11 4c.6 4.5 2 6 6.5 6.5C13 11 11.6 12.5 11 17c-.6-4.5-2-6-6.5-6.5C9 10 10.4 8.5 11 4ZM18 15c.3 2 1 2.7 3 3-2 .3-2.7 1-3 3-.3-2-1-2.7-3-3 2-.3 2.7-1 3-3Z"/>', play: '<path d="M8 5.5v13l11-6.5Z" fill="currentColor"/>', pause: '<path d="M8 5.5v13M16 5.5v13" stroke-width="3.5"/>', target: '<circle cx="12" cy="12" r="6"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M12 12h.01"/>', cube: '<path d="m12 3.5 7.5 4v9l-7.5 4-7.5-4v-9ZM4.5 7.5l7.5 4 7.5-4M12 11.5v9"/>', find: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>', drag: '<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" stroke-width="3"/>', sort: '<path d="M7 5v14M7 19l-3-3M7 5 4 8M12 7h8M12 12h6M12 17h4"/>', out: '<path d="M13.5 5H19v5.5M19 5l-8.5 8.5M17 14v3.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 5 17.5v-9A1.5 1.5 0 0 1 6.5 7H10"/>', swap: '<path d="M5 8.5h13l-3.5-3.5M19 15.5H6L9.5 19"/>', share: '<path d="M12 15V4M8 7.5 12 4l4 3.5M5.5 12.5V18A1.5 1.5 0 0 0 7 19.5h10a1.5 1.5 0 0 0 1.5-1.5v-5.5"/>',
    cake: '<path d="M5 20v-7.500a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2V20M3.500 20h17M5 15.500c1.200 1.300 2.300 1.300 3.500 0s2.300-1.300 3.500 0 2.300 1.300 3.500 0 2.300-1.300 3.500 0M12 10.500v-3M12 3.800c1 1.100 1 2.200 0 2.800-1-.6-1-1.700 0-2.800Z"/>', ring: '<circle cx="8.700" cy="14.700" r="5.700"/><circle cx="15.300" cy="14.700" r="5.700"/><path d="M8.700 9 6.500 6.300l1-2h2.400l1 2Z"/>',
    L: '<path d="M18 20V12a3 3 0 0 0-3-3H6M10 5 6 9l4 4"/>', R: '<path d="M6 20V12a3 3 0 0 1 3-3h9M14 5l4 4-4 4"/>', U: '<path d="M12 20V5M7.5 9.5 12 5l4.5 4.5"/>', stairs: '<path d="M4 19.5h4v-4h4v-4h4v-4h4"/>', sound: '<path d="M5 9.5v5h3.5l4.5 4v-13l-4.5 4ZM16 9.5a3.5 3.5 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10"/>',
  };
  I.cam = I.eye;
  const ic = (HM.ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n] || I.info}</svg>`);
  HM.KIND = { sight: ['볼거리', 'eye'], food: ['먹을 것', 'fork'], cafe: ['카페', 'cup'], shop: ['쇼핑', 'bag'], move: ['이동', 'train'], flight: ['비행기', 'plane'], ship: ['배', 'ship'], stay: ['숙소', 'bed'], tour: ['투어', 'star'], free: ['쉬기', 'heart'] };
  HM.stopIcon = s => (s.how && HM.HOW[s.how]?.opts[0].m) || { flight: 'plane', move: 'train', ship: 'ship', stay: 'bed', free: 'heart' }[s.kind] || (HM.KIND[s.kind] || HM.KIND.sight)[1];
  HM.PAID = { paid: '결제 완료', booked: '예약됨', due: '결제 필요', todo: '아직 미정' };

  /* ---- state ---- */
  const LSK = 'hm.ui'; let saved = {}; try { saved = JSON.parse(localStorage.getItem(LSK) || '{}'); } catch { }
  const ui = (HM.ui = { day: saved.day || null, area: 'all', step: 0 });
  HM.keep = () => { try { localStorage.setItem(LSK, JSON.stringify({ day: ui.day })); } catch { } };
  HM.act = {};
  HM.who = i => (S.trip?.who || ['나', '짝꿍'])[i] || '';
  HM.leg = date => S.get('days', date)?.leg || null;
  // the money of the open trip first, then won and the two that work almost anywhere
  const MONEY = { JP: 'JPY', CN: 'CNY', TW: 'TWD', HK: 'HKD', MO: 'MOP', VN: 'VND', TH: 'THB', PH: 'PHP', ID: 'IDR', MY: 'MYR', SG: 'SGD', KH: 'KHR', LA: 'LAK', IN: 'INR', NP: 'NPR', LK: 'LKR', MV: 'MVR', MN: 'MNT', UZ: 'UZS', KZ: 'KZT', GE: 'GEL', AE: 'AED', QA: 'QAR', TR: 'TRY', EG: 'EGP', MA: 'MAD', JO: 'JOD', IL: 'ILS', GB: 'GBP', CH: 'CHF', CZ: 'CZK', HU: 'HUF', PL: 'PLN', DK: 'DKK', SE: 'SEK', IS: 'ISK', RO: 'RON', RU: 'RUB', NO: 'NOK', CA: 'CAD', AU: 'AUD', NZ: 'NZD', MX: 'MXN', PE: 'PEN', BR: 'BRL', AR: 'ARS', CL: 'CLP', ZA: 'ZAR', KE: 'KES', PF: 'XPF', NC: 'XPF', FJ: 'FJD', US: 'USD', GU: 'USD', MP: 'USD', PW: 'USD', EC: 'USD', ...Object.fromEntries('AT BE HR CY EE FI FR DE GR IE IT LV LT LU MT NL PT SK SI ES MC SM VA ME XK AD'.split(' ').map(c => [c, 'EUR'])) };
  HM.monies = () => { if (HM.first()) return ['KRW', 'NOK', 'EUR', 'USD', 'QAR']; const own = [...new Set((S.trip?.where || []).map(w => MONEY[w.c]).filter(Boolean))]; return [...new Set([...own, 'KRW', 'USD', 'EUR'])]; };
  HM.moneyNow = () => (HM.first() ? null : HM.phase() === 'before' ? 'KRW' : HM.monies()[0]);
  const enc = s => encodeURIComponent(s).replace(/'/g, '%27');
  HM.gmap = p => `https://www.google.com/maps/search/?api=1&query=${enc(p.q || (p.lat ? `${p.lat},${p.lon}` : p.name))}`;
  HM.gdir = (a, b, mode, via) => `https://www.google.com/maps/dir/?api=1${a ? `&origin=${enc(a)}` : ''}&destination=${enc(b)}${via?.length ? `&waypoints=${enc(via.join('|'))}` : ''}&travelmode=${mode}`;
  HM.ext = (u, label, cls = 'btn line sm', icon = 'out') => (HM.url(u) ? `<a class="${cls}" href="${esc(u)}" target="_blank" rel="noopener">${ic(icon)}${esc(label)}</a>` : '');

  // outside the maps in this app: Kakao and Naver know Korea best, Google the rest
  HM.mapBtns = x => {
    const kr = HM.inKR(x), nm = String(x.name || x.title || '').replace(/\s*체크인$/, '').replace(/[,/\\?#%]/g, ' ').replace(/\s+/g, ' ').trim(), by = HM.nearName(x), q = by && !nm.includes(by) ? `${by} ${nm}` : nm, at = x.lat ? `${x.lat},${x.lon}` : '';
    return kr ? HM.ext(at ? `https://map.kakao.com/link/to/${enc(nm || '목적지')},${at}` : `https://map.kakao.com/link/search/${enc(q)}`, '카카오맵', 'btn', 'nav') + HM.ext(`https://map.naver.com/p/search/${enc(q)}`, '네이버 지도', 'btn line', 'nav')
      : HM.ext(HM.gdir(null, at || (x.local ? `${x.local} ${by}` : q), 'transit'), '구글 지도 길찾기', 'btn', 'nav') + HM.ext(HM.gmap({ q: x.local ? `${x.local} ${by}` : q }), '장소 보기', 'btn line');
  };

  /* ---- sheet ---- */
  const dlg = () => $('#sheet');
  HM.sheet = (title, html, o = {}) => {
    const d = dlg(); HM.formNow = null; d.className = o.cls || ''; d.innerHTML = `<header><h2 class="t" id="shT" tabindex="-1">${esc(title)}</h2>${o.head || ''}<button class="ic" type="button" data-act="close" aria-label="닫기">${ic('x')}</button></header><div>${html}</div>`;
    d.setAttribute('aria-labelledby', 'shT'); HM.sheetState = o.state || null; if (!d.open) d.showModal(); $('#shT').focus({ preventScroll: true }); d.querySelector(':scope>div').scrollTop = 0; o.ready?.(d); return d;
  };
  HM.close = () => { const d = dlg(); HM.sheetState = null; HM.formNow = null; if (d.open) d.close(); };
  // closed by a finger, not by saving: what was typed can be fetched back
  HM.leave = () => { const n = HM.formNow, r = n?.changed() && { ...n.read(), ...n.more?.() }; HM.close(); if (r) HM.toast('적던 내용을 닫았어요', () => HM.act[n.name](n.args, null, r), '다시 열기'); };
  HM.act.close = () => HM.leave();
  HM.ask = (title, text, yes, fn) => { HM.sheet(title, `<p>${esc(text)}</p><div class="foot"><button class="btn line" data-act="close">취소</button><button class="btn berry" id="askY">${esc(yes)}</button></div>`); $('#askY').onclick = () => { HM.close(); fn(); }; };

  /* ---- forms ---- */
  const input = (f, v) => {
    const id = 'f-' + f.k, a = `id="${id}" name="${f.k}" class="field"`;
    if (f.t === 'hide') return `<input type="hidden" ${a} value="${esc(v ?? '')}">`;
    if (f.t === 'spot') return `<span class="lb">${esc(f.l)}</span><input type="hidden" ${a} value="${esc(v ?? '')}"><div class="spot" id="sp-${f.k}"></div>`;
    if (f.t === 'area') return `<label for="${id}"><span>${esc(f.l)}</span><textarea ${a} ${f.ph ? `placeholder="${esc(f.ph)}"` : ''}>${esc(v ?? '')}</textarea></label>`;
    if (f.t === 'pick') return `<fieldset style="border:0;margin:0;padding:0"><legend class="lb">${esc(f.l)}</legend><div class="pick">${f.o.map(([val, lab, face]) => `<label><input type="radio" id="${id}-${val}" name="${f.k}" value="${val}" ${String(v ?? f.d) === String(val) ? 'checked' : ''}><span>${face || ''}${esc(lab)}</span></label>`).join('')}</div></fieldset>`;
    if (f.t === 'select') return `<label for="${id}"><span>${esc(f.l)}</span><select ${a}>${f.o.map(([val, lab]) => `<option value="${esc(val)}" ${String(v ?? f.d ?? '') === String(val) ? 'selected' : ''}>${esc(lab)}</option>`).join('')}</select></label>`;
    if (f.t === 'check') return `<label class="row1" for="${id}" style="min-height:48px;padding:0"><input type="checkbox" id="${id}" name="${f.k}" ${v ? 'checked' : ''} style="width:24px;height:24px;accent-color:var(--fjord)"><span style="margin:0;font-size:16px;color:var(--ink)">${esc(f.l)}</span></label>`;
    const ty = { date: 'date', time: 'time', dt: 'datetime-local', month: 'month' }[f.t] || 'text';
    return `<label for="${id}"><span>${esc(f.l)}</span><input ${a} type="${ty}" ${f.t === 'num' ? 'inputmode="decimal"' : ''} value="${esc(v ?? '')}" ${f.ph ? `placeholder="${esc(f.ph)}"` : ''} autocomplete="off" ${f.req ? 'required' : ''}></label>`;
  };
  // name: how to reopen this form after a page update; fields: [{k,l,t,o,half}]
  HM.form = (title, fields, val, save, o = {}) => {
    const dr = o.draft || {};
    HM.sheet(title, `${o.top || ''}<form class="form" id="fm" novalidate>${fields.map(f => (f.html ? `<div>${f.html}</div>` : `<div${f.half ? ' class="h"' : ''}${f.t === 'hide' ? ' hidden' : ''}>${input(f, f.k in dr ? dr[f.k] : val[f.k])}</div>`)).join('')}<div class="foot" style="margin-top:6px">${o.del ? `<button type="button" class="btn line" id="fmDel">지우기</button>` : ''}<button class="btn" type="submit">${esc(o.ok || '저장')}</button></div></form>`);
    const fm = $('#fm'), read = () => { const r = {}; for (const f of fields) { if (f.html) continue; const e = fm.elements[f.k]; if (!e) continue; let v = f.t === 'check' ? e.checked : e.value; if (typeof v === 'string') v = v.trim(); if (f.t === 'num') v = v === '' ? null : Number(v.replace(/[^\d.-]/g, '')) || 0; r[f.k] = v === '' ? null : v; } return r; };
    let was = ''; const now = (HM.formNow = o.name ? { name: o.name, args: o.args || {}, read, more: o.more, changed: () => JSON.stringify(read()) !== was || !!o.more?.()._dirty } : null);
    fm.addEventListener('submit', e => { e.preventDefault(); const r = read(), miss = fields.find(f => f.req && !r[f.k]); if (miss) { HM.toast(`${miss.l}${/[가-힣]$/.test(miss.l) && (miss.l.charCodeAt(miss.l.length - 1) - 44032) % 28 ? '을' : '를'} 적어 주세요`); fm.elements[miss.k].focus(); return; } HM.formNow = null; if (save(r) !== false) HM.close(); else if (dlg().open) HM.formNow = now; });
    for (const f of fields) { if (f.t === 'spot') HM.spotField(fm, f); if (f.sug) HM.suggest(fm.elements[f.k], f.sug(fm)); }
    if (o.del) $('#fmDel').onclick = () => { HM.close(); o.del(); };
    o.ready?.(fm); was = o.draft ? 'draft' : JSON.stringify(read());
  };
  HM.dayOpts = () => S.all('days').sort((a, b) => (a.id < b.id ? -1 : 1)).map(d => { const n = d.title || (HM.first() ? '' : HM.LEGS[d.leg]?.ko) || ''; return [d.id, D.short(d.id) + (n ? ` · ${n}` : '')]; });
  const CITYS = [['', '선택 안 함'], ['oslo', '오슬로'], ['kirkenes', '키르케네스'], ['tromso', '트롬쇠'], ['trondheim', '트론헤임'], ['bergen', '베르겐'], ['malaga', '말라가'], ['granada', '그라나다']];
  Object.defineProperty(HM, 'CITYOPT', { get: () => (HM.first() ? CITYS : [CITYS[0], ...HM.legKeys().filter(k => k !== 'home').map(k => [k, HM.LEGS[k].ko])]) });
})();
