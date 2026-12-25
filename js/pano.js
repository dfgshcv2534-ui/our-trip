/* The journey as one long picture: Oslo dusk, arctic night, the ship, Bergen morning, Malaga sunset, home. */
(function () {
  const HM = (globalThis.HM = globalThis.HM || {});
  let seed = 7; const rnd = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + (b - a) * (seed / 2147483647); };
  const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
  const B = (x, y, w, h, f, x2 = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${x2}/>`;
  const C = (x, y, r, f, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${x2}/>`;
  const L = (d, s, w, x = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" ${x}/>`;
  const G = (t, c, x = 0, y = 0, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"${c ? ` class="${c}"` : ''}>${t}</g>`;
  const wave = (x0, x1, y, amp, step, base) => { let d = `M${x0} ${base}L${x0} ${y}`; for (let x = x0; x < x1; x += step) d += `Q${x + step / 4} ${y - amp} ${x + step / 2} ${y}T${Math.min(x + step, x1)} ${y}`; return d + `L${x1} ${base}Z`; };

  // two of us, small enough to look for in every scene
  const couple = (a, b, o = {}) => {
    const one = (x, coat, hair, dress) => (dress ? P(`M${x - 4.5} 0Q${x - 4} -13 ${x} -15Q${x + 4} -13 ${x + 5.5} 0Z`, coat) : `${P(`M${x - 4} -7Q${x - 4.5} -16 ${x} -16.5Q${x + 4.5} -16 ${x + 4} -7Z`, coat)}${B(x - 3.4, -8, 2.8, 8, o.leg || '#22343c')}${B(x + .6, -8, 2.8, 8, o.leg || '#22343c')}`) + C(x, -20, 3.7, '#f3cdb0') + (o.hat ? P(`M${x - 4.2} -20.5Q${x - 4} -26 ${x} -26Q${x + 4} -26 ${x + 4.2} -20.5Z`, hair) + C(x, -26.6, 1.5, '#fff') : dress ? P(`M${x - 4.2} -17Q${x - 5} -25 ${x} -24.6Q${x + 5} -25 ${x + 4.4} -15.5Q${x + 2.8} -19 ${x + 2.4} -21.6Q${x - 1} -21 ${x - 2.6} -21.4Z`, hair) : P(`M${x - 3.9} -20.5Q${x - 4} -25 ${x} -24.6Q${x + 4} -25 ${x + 3.9} -20.5Q${x} -23.4 ${x - 3.9} -20.5Z`, hair));
    return L('M-4 -12L4 -12', '#f3cdb0', 1.8) + one(-7, a, o.h1 || '#2a2320') + one(7, b, o.h2 || '#3a2a22', o.dress);
  };
  const tree = (x, y, h, c = '#0f3a3c', snow = '#e9f5f4') => { let t = B(x - 1.5, y - 4, 3, 5, '#3b2a22'); for (let i = 0; i < 3; i++) { const w = h * (.44 - i * .1), yy = y - 3 - i * h * .27; t += P(`M${x - w} ${yy}L${x} ${yy - h * .46}L${x + w} ${yy}Z`, c) + P(`M${x - w * .5} ${yy - h * .23}L${x} ${yy - h * .46}L${x + w * .42} ${yy - h * .26}L${x + w * .1} ${yy - h * .3}L${x - w * .15} ${yy - h * .22}Z`, snow); } return t; };
  const win = (x, y, w, h, c = '#ffd98a') => B(x, y, w, h, c);

  function oslo() {
    let s = P('M0 262Q70 226 150 246T300 232T480 250L480 330L0 330Z', '#7e9db0');
    s += L('M96 236L112 196Q114 192 120 206Q128 226 146 240', '#dfe9ec', 3.2) + B(108, 197, 4, 38, '#9db3bf'); // Holmenkollen jump
    s += P('M0 292Q90 262 200 280T480 276L480 340L0 340Z', '#5e8399');
    // Akershus fortress on its rock
    s += P('M0 338L0 304Q30 292 58 296L128 300L150 338Z', '#6b6f6d') + B(18, 262, 78, 40, '#b0705a') + B(24, 232, 20, 70, '#bd7a62') + P('M20 234L34 206L48 234Z', '#3f5e58') + B(74, 240, 17, 62, '#a8674f') + P('M71 242L82.5 218L94 242Z', '#3f5e58') + [30, 52, 62].map(x => win(x, 274, 4, 8)).join('') + win(80, 256, 4, 7) + win(32, 246, 4, 8);
    // Barcode towers and MUNCH
    s += [[398, 226, 18, '#e8eef0'], [420, 206, 15, '#33505f'], [438, 218, 17, '#c9d6db'], [458, 196, 20, '#54707e']].map(([x, y, w, c]) => B(x, y, w, 334 - y, c) + Array.from({ length: 9 }, (_, i) => B(x + 3, y + 8 + i * 11, w - 6, 2.4, i % 3 ? 'rgba(255,217,138,.75)' : 'rgba(255,255,255,.35)')).join('')).join('');
    s += P('M340 334L340 214L350 184L394 172L384 214L384 334Z', '#8fa1a8') + P('M350 184L394 172L384 214L340 214Z', '#a9b9be') + Array.from({ length: 12 }, (_, i) => L(`M342 ${224 + i * 9}L382 ${224 + i * 9}`, 'rgba(255,255,255,.42)', 1.4)).join('') + win(346, 238, 32, 5, 'rgba(255,217,138,.8)');
    // Opera house: marble planes sliding into the fjord
    s += P('M148 336L214 270L322 262L330 336Z', '#f4f8f8') + P('M148 336L214 270L236 300L252 336Z', '#dfe9ea') + B(222, 240, 66, 34, '#eef4f4') + P('M206 300L226 254L304 248L300 300Z', '#5fa5ad') + Array.from({ length: 8 }, (_, i) => L(`M${230 + i * 9} ${253 - i * .6}L${220 + i * 10.5} 300`, 'rgba(255,255,255,.55)', 1.2)).join('') + P('M196 336L240 300L326 296L330 336Z', '#ffffff');
    s += G(couple('#c23a55', '#2e8d86', { hat: 1, h1: '#24434d', h2: '#f0b03c' }), 'bob', 278, 320, 1.05);
    s += P('M0 334H486V342H0Z', '#d9e6e8') + [[20, 350, 60], [120, 362, 90], [300, 352, 70], [390, 366, 60], [200, 378, 50], [40, 384, 44]].map(([x, y, w]) => L(`M${x} ${y}h${w}`, 'rgba(255,255,255,.2)', 2)).join('');
    s += [[60, 356, 34], [420, 350, 28], [352, 372, 24]].map(([x, y, w]) => P(`M${x} ${y}l${w * .3} -4l${w * .5} 1l${w * .3} 4l-${w * .2} 4l-${w * .7} 0Z`, '#e4f0f2')).join('');
    return s;
  }

  function aurora(x0, x1, y, h, id, cls, amp = 22, k = 1, soft = 0) { // the blur goes inside what moves, so it is painted once
    let s = ''; for (let x = x0; x < x1; x += 5) { const t = (x - x0) / (x1 - x0), e = Math.sin(Math.PI * t), yy = y + Math.sin(t * 7.2 + k) * amp + Math.sin(t * 17 + k * 2) * amp * .3, hh = h * (.55 + .45 * Math.sin(t * 23 + k * 3) * Math.sin(t * 5 + k)) * (.4 + .6 * e); s += `<rect x="${x}" y="${(yy - hh).toFixed(1)}" width="5.4" height="${hh.toFixed(1)}" fill="url(#${id})" opacity="${(.95 * Math.pow(Math.max(e, 0), .8)).toFixed(2)}"/>`; }
    return `<g class="${cls}">${soft ? `<g style="filter:blur(${soft}px)">${s}</g>` : s}</g>`;
  }

  function kirkenes() {
    let s = P('M476 340Q540 250 660 276T860 258Q960 262 1010 340Z', '#1c4152') + P('M446 384Q490 316 580 304Q650 298 700 306T940 302Q986 312 1012 384Z', '#a9cdd3');
    for (const [x, y, h] of [[496, 326, 58], [518, 330, 44], [540, 322, 66], [566, 328, 40], [884, 320, 52], [908, 326, 70], [934, 322, 48], [954, 330, 60]]) s += tree(x, y, h);
    // red cabin
    s += B(596, 292, 56, 34, '#a8323b') + P('M588 294L624 268L660 294Z', '#e8f4f4') + P('M588 294L624 268L660 294L654 294L624 273L594 294Z', '#c4dde0') + win(604, 302, 10, 11) + win(634, 302, 10, 11) + B(619, 304, 10, 22, '#6d1d26') + B(640, 262, 7, 16, '#6d5a55') + `<g class="smoke">${C(646, 254, 4, 'rgba(255,255,255,.35)')}${C(650, 244, 5.5, 'rgba(255,255,255,.25)')}${C(655, 232, 7, 'rgba(255,255,255,.16)')}</g>`;
    // snow hotel dome
    s += P('M744 334Q746 276 800 274Q854 276 856 334Z', '#dff0f2') + P('M744 334Q746 276 800 274Q776 290 774 334Z', '#f5fbfb') + P('M782 334L782 314Q800 292 818 314L818 334Z', '#0e5a66') + P('M787 334L787 316Q800 300 813 316L813 334Z', '#7be3cf');
    s += P('M436 440Q452 352 520 336Q590 320 660 332T860 326Q960 324 1000 372Q1016 398 1026 440Z', '#e3f0f2') + P('M428 440Q470 380 560 366Q660 352 760 366T940 366Q1000 380 1040 440Z', '#fbfefe') + L('M520 352Q640 340 700 350', '#cfe2e6', 2.4) + L('M528 357Q646 345 706 355', '#cfe2e6', 2.4);
    s += G(couple('#d8345f', '#2f9c8c', { hat: 1, h1: '#1f4150', h2: '#f0b03c' }), 'bob', 716, 358, 1.35);
    // husky
    s += G(P('M0 0L0 -9Q2 -13 9 -13L20 -13L23 -18L25 -14L29 -12L28 -9L23 -8L22 0L19 0L18 -6L5 -6L3 0Z', '#37505c') + L('M0 -10Q-6 -14 -4 -18', '#37505c', 2.6), '', 664, 356, 1.15);
    return s;
  }

  const peak = (x, w, h, y, c, sn) => P(`M${x} ${y}L${x + w * .22} ${y - h * .46}L${x + w * .34} ${y - h * .6}L${x + w * .47} ${y - h}L${x + w * .6} ${y - h * .66}L${x + w * .76} ${y - h * .4}L${x + w} ${y}Z`, c) + P(`M${x + w * .27} ${y - h * .52}L${x + w * .34} ${y - h * .6}L${x + w * .47} ${y - h}L${x + w * .6} ${y - h * .66}L${x + w * .66} ${y - h * .57}L${x + w * .56} ${y - h * .5}L${x + w * .5} ${y - h * .62}L${x + w * .43} ${y - h * .44}L${x + w * .36} ${y - h * .54}Z`, sn) + P(`M${x + w * .47} ${y - h}L${x + w * .6} ${y - h * .66}L${x + w * .76} ${y - h * .4}L${x + w} ${y}L${x + w * .62} ${y}L${x + w * .54} ${y - h * .5}Z`, 'rgba(6,24,36,.24)');
  function havila() {
    let s = peak(930, 170, 120, 338, '#28506a', '#dcecf0') + peak(1040, 200, 176, 338, '#2f5b75', '#eef7f8') + peak(1180, 180, 138, 338, '#2a546d', '#e2eff2') + peak(1286, 176, 156, 338, '#35657f', '#eff7f8');
    s += [[1322, '#b7323c'], [1352, '#c04a3a'], [1383, '#d9a441'], [1412, '#b7323c']].map(([x, c]) => B(x, 302, 22, 18, c) + P(`M${x - 3} 303L${x + 11} 288L${x + 25} 303Z`, '#e9f3f4') + win(x + 4, 307, 5, 6) + win(x + 13, 307, 5, 6) + L(`M${x + 3} 320V330M${x + 19} 320V330`, '#5b3a30', 1.8)).join('');
        // the ship
    let d = P('M0 0L10 26Q12 32 20 32L186 32Q196 32 201 24L214 -2L178 0Z', '#16293a') + P('M4 9L209 8L206 13L6 14Z', '#d8345f') + P('M20 0L26 -17L176 -17L184 0Z', '#f7fbfb') + P('M34 -17L38 -31L160 -31L168 -17Z', '#ecf4f5') + P('M50 -31L53 -43L140 -43L152 -31Z', '#f7fbfb') + P('M150 -31L156 -43L166 -43L172 -31Z', '#dbe8ea') + P('M78 -43L82 -60L104 -60L108 -43Z', '#1f5f86') + B(84, -56, 18, 4, '#fff') + L('M132 -43V-60M126 -54H138', '#dfe9ec', 1.8);
    for (const [y, a, b] of [[-11, 30, 172], [-25, 42, 156], [-38, 58, 136]]) for (let x = a; x < b; x += 9) d += win(x, y, 5, 5, rnd() < .8 ? '#ffd98a' : '#9fc4cf');
    d += G(couple('#d8345f', '#f0b03c', { h1: '#22343c' }), '', 24, -1, .72);
    s += `<g class="ship">${G(d, '', 1060, 318, 1.08)}</g>`;
    s += [[1070, 366, 150], [1110, 376, 90], [980, 362, 50], [1300, 364, 70], [1360, 380, 60]].map(([x, y, w], i) => L(`M${x} ${y}h${w}`, i < 2 ? 'rgba(255,217,138,.42)' : 'rgba(255,255,255,.16)', 2.2)).join('');
    return s;
  }

  function bergen() {
    let s = P('M1420 330Q1470 214 1580 176Q1660 152 1740 196Q1840 240 1930 330Z', '#4d7f74') + P('M1500 330Q1560 236 1650 214Q1740 232 1800 330Z', '#3f6f66');
    for (let i = 0; i < 90; i++) { const x = rnd(1476, 1850), y = 330 - (1 - Math.abs(x - 1650) / 250) * rnd(56, 142); s += P(`M${x - 6} ${y}L${x} ${y - 17}L${x + 6} ${y}Z`, i % 3 ? '#335f58' : '#5c8f80'); }
    s += L('M1700 318L1622 180', '#d9e4dd', 2.4, 'stroke-dasharray="1 5"') + G(B(-8, -7, 16, 12, '#c9343f', 'rx="2"') + win(-5, -4, 4, 5, '#eaf5f5') + win(1, -4, 4, 5, '#eaf5f5'), 'funi', 1642, 216, 1.15) + B(1612, 168, 26, 9, '#f7f4ea') + B(1616, 160, 18, 8, '#e8e2d2');
    s += `<g class="cloud">${P('M1480 172q10 -16 28 -10q12 -16 32 -4q20 -4 22 12q-40 6 -82 2Z', 'rgba(255,255,255,.75)')}</g><g class="cloud2">${P('M1770 142q12 -16 30 -8q18 -14 34 4q18 0 16 12q-44 4 -80 -8Z', 'rgba(255,255,255,.7)')}</g>`;
    // Bryggen
    const cs = ['#f3efe4', '#c8842a', '#a93338', '#e9b44c', '#8e2b33', '#f3efe4', '#d0692f', '#a93338', '#e3a03a'];
    cs.forEach((c, i) => { const x = 1476 + i * 45, w = 43, y = 262, dk = c === '#f3efe4' ? '#5d7a80' : '#fff6e2'; s += B(x, y, w, 76, c) + P(`M${x - 2} ${y + 1}L${x + w / 2} ${y - 34}L${x + w + 2} ${y + 1}Z`, c) + L(`M${x - 2} ${y + 1}L${x + w / 2} ${y - 34}L${x + w + 2} ${y + 1}`, '#5a4038', 3) + win(x + w / 2 - 4, y - 16, 8, 10, dk); for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) s += r === 2 && q === 1 ? B(x + 17, y + 54, 9, 22, '#4a2f2a') : win(x + 6 + q * 12, y + 8 + r * 22, 7, 11, (r + q + i) % 4 ? dk : '#ffd98a'); });
    s += P('M1448 336H1904V348H1448Z', '#a9b8ba') + P('M1448 348H1904L1896 364H1456Z', '#6c7f85') + Array.from({ length: 9 }, (_, i) => B(1470 + i * 50, 348, 5, 24, '#4a5b61')).join('') + Array.from({ length: 11 }, (_, i) => L(`M${1470 + i * 38} ${376 + (i % 3) * 7}h20`, ['rgba(243,239,228,.32)', 'rgba(233,180,76,.36)', 'rgba(200,70,70,.34)'][i % 3], 2.4)).join('');
    s += L('M1506 336V300M1500 300H1512', '#2f464e', 2.4) + C(1506, 296, 4.5, '#ffe3a1') + L('M1836 336V300M1830 300H1842', '#2f464e', 2.4) + C(1836, 296, 4.5, '#ffe3a1');
    s += G(couple('#24586a', '#d8345f', { h1: '#2a2320' }) + L('M0 -10V-34', '#22343c', 1.4) + P('M-17 -33Q0 -52 17 -33Q11 -37 5.7 -33Q0 -37 -5.7 -33Q-11 -37 -17 -33Z', '#f0b03c'), 'bob', 1790, 346, 1.3);
    return s;
  }

  const palm = (x, y, h) => { let s = P(`M${x - 3} ${y}Q${x + 5} ${y - h * .5} ${x + 1} ${y - h}L${x + 5} ${y - h}Q${x + 10} ${y - h * .5} ${x + 4} ${y}Z`, '#6b4634'); for (const [a, b] of [[-30, 4], [-26, -14], [-10, -26], [12, -25], [28, -12], [31, 6]]) s += P(`M${x + 3} ${y - h}Q${x + 3 + a * .5} ${y - h + b - 9} ${x + 3 + a} ${y - h + b + 9}Q${x + 3 + a * .5} ${y - h + b + 2} ${x + 3} ${y - h + 3}Z`, '#2f6b4f'); return s; };
  function malaga() {
    let s = `<g class="sun">${C(2140, 262, 92, 'rgba(255,244,214,.35)')}${C(2140, 262, 58, '#fff1c9')}</g>`;
    s += P('M1910 330Q1980 262 2060 286T2240 276T2420 318L2420 340L1910 340Z', '#d9775b') + [[2112, 332, 56], [2098, 342, 84], [2120, 352, 40]].map(([x, y, w]) => L(`M${x} ${y}h${w}`, '#ffe9b8', 3)).join('');
    // Alcazaba hill
    s += P('M2196 336Q2226 262 2300 250Q2386 246 2424 336Z', '#5f8a55') + P('M2224 300L2224 262L2262 262L2262 236L2290 236L2290 254L2330 254L2330 226L2362 226L2362 262L2402 262L2402 300Z', '#cf7f4d') + P('M2262 236h4v-5h5v5h5v-5h5v5h5v-5h4v24h-28ZM2330 226h4v-5h5v5h5v-5h5v5h6v-5h7v30h-32Z', '#dd925d') + [[2236, 274], [2250, 274], [2304, 266], [2318, 266], [2376, 274], [2390, 274]].map(([x, y]) => P(`M${x} ${y + 12}V${y + 4}Q${x + 3.5} ${y - 1} ${x + 7} ${y + 4}V${y + 12}Z`, '#7d3f2b')).join('') + P(`M2272 258V246Q2276 240 2280 246V258ZM2342 250V238Q2346 232 2350 238V250Z`, '#7d3f2b');
    for (const [x, y, h] of [[2212, 330, 34], [2222, 318, 30], [2412, 322, 40]]) s += P(`M${x - 5} ${y}Q${x} ${y - h * 1.4} ${x + 5} ${y}Z`, '#2f5f45');
    s += palm(1956, 352, 92) + palm(1990, 356, 66);
    // beach
    s += P('M1886 440Q1912 366 1990 354Q2070 344 2150 352T2380 346Q2438 356 2462 440Z', '#fbe9c8') + P('M1874 440Q1920 376 1996 364Q2080 354 2150 363T2376 358Q2436 372 2474 440Z', '#f2d3a0');
    // sardines on a stick over embers, in a little boat
    s += G(P('M0 0Q4 12 14 12L48 12Q58 12 62 0Z', '#2f8fa0') + P('M6 0h50v-3H6Z', '#5b3a30') + [16, 28, 40].map(x => L(`M${x} -2L${x + 3} -21`, '#8a5a3a', 1.6) + [0, 1, 2].map(i => P(`M${x - 4 + i * .8} ${-8 - i * 4.6}q6 -3.4 11 0q-5 3.4 -11 0Z`, '#a9c2c8')).join('')).join('') + `<g class="ember">${C(20, 0, 2, '#ff8a4c')}${C(32, 0, 2.2, '#ffc06a')}${C(44, 0, 2, '#ff8a4c')}</g>`, '', 2030, 368, 1.35);
    s += G(couple('#f7fbfb', '#ff7a6b', { dress: 1, leg: '#d9b98a' }), 'bob', 2186, 380, 1.4);
    s += L('M2256 372L2262 330', '#fff', 2.6) + P('M2232 340Q2246 314 2282 322Q2288 330 2290 346Q2262 330 2232 340Z', '#d8345f') + P('M2250 327Q2262 319 2272 321L2266 333Z', '#fff');
    return s;
  }

  function home() {
    let s = P('M2700 332Q2750 296 2810 304T2890 290L2890 336L2700 336Z', '#7a5a68');
    // Incheon bridge
    s += L('M2400 312H2890', '#fff3e6', 3.4) + [2500, 2640].map(x => P(`M${x - 5} 336L${x - 1.6} 224H${x + 1.6}L${x + 5} 336Z`, '#fff3e6') + Array.from({ length: 8 }, (_, i) => L(`M${x} ${230 + i * 5}L${x - 66 + i * 7} 311M${x} ${230 + i * 5}L${x + 66 - i * 7} 311`, 'rgba(255,243,230,.6)', .9)).join('')).join('') + [2430, 2570, 2710, 2770].map(x => B(x, 313, 4, 22, '#e9d8cf')).join('');
    // Seoul on the far shore: tower, apartments, a hanok roof
    s += [[2726, 268, 14], [2744, 258, 16], [2764, 272, 13]].map(([x, y, w]) => B(x, y, w, 316 - y, '#54495a') + Array.from({ length: 5 }, (_, i) => win(x + 3, y + 5 + i * 8, 3, 4) + win(x + w - 6, y + 5 + i * 8, 3, 4, i % 2 ? '#ffd98a' : '#8b7f92')).join('')).join('') + L('M2822 304V238', '#54495a', 4) + P('M2814 262h16l-3 -9h-10Z', '#54495a') + L('M2822 238V218', '#54495a', 1.6);
    s += P('M2788 318Q2800 304 2792 298Q2822 307 2852 298Q2846 304 2858 318Z', '#33454f') + B(2798, 316, 50, 16, '#f0e2cf') + win(2804, 320, 9, 9) + win(2820, 320, 9, 9) + win(2835, 320, 8, 9);
    // plane
    s += L('M2396 178Q2480 150 2560 128', 'rgba(255,255,255,.75)', 3, 'stroke-dasharray="2 9"');
    s += `<g class="plane">${G(P('M0 0Q26 -9 74 -9Q92 -8 98 0Q92 6 74 7L14 7Q4 6 0 0Z', '#fdfefe') + P('M34 4L10 28L20 28L58 5Z', '#d3e1e6') + P('M4 -2L-10 -22L0 -22L20 -5Z', '#8a1538') + P('M46 -8L34 -22L41 -22L62 -8Z', '#e3edf0') + Array.from({ length: 8 }, (_, i) => win(26 + i * 6.4, -3.6, 3, 3.6, '#4f7486')).join('') + P('M84 -5Q92 -4 94 -1L84 -1Z', '#4f7486'), '', 2566, 132, 1)}</g>`;
    return s;
  }

  /* five more, for any trip that has no photo yet: the sea, the hills, a city at night, the south, an old village */
  const cloud = (x, y, z, o = .6) => G(P('M0 0q10 -16 28 -10q12 -16 32 -4q20 -4 22 12q-40 6 -82 2Z', `rgba(255,255,255,${o})`), 'cloud', x, y, z), gull = (x, y, z) => L(`M${x} ${y}q${5 * z} ${-6 * z} ${10 * z} 0q${5 * z} ${-6 * z} ${10 * z} 0`, '#fff', 1.8);
  function sea() {
    let s = cloud(300, 74, 1) + cloud(170, 40, .7) + gull(250, 126, 1) + gull(286, 108, .8) + gull(222, 100, .7) + P('M0 336Q60 306 130 314T250 326L262 336Z', '#7fb7b4') + P('M330 340Q350 300 392 292Q440 286 480 296V348H330Z', '#5b8a6e') + P('M322 344Q352 322 392 326T480 322V356H322Z', '#c9a87f');
    s += P('M404 296L409 206H431L436 296Z', '#fdf6ee') + P('M406.3 264L407.700 238H432.400L433.800 264Z', '#d8445c') + P('M408.800 214L409 206H431L431.200 214Z', '#d8445c') + B(404, 200, 32, 6, '#33505f') + B(411, 182, 18, 18, '#ffe7a8') + P('M407 183Q420 164 433 183Z', '#d8445c') + L('M420 172V164', '#33505f', 2) + B(417, 274, 7, 12, '#33505f') + win(417, 224, 6, 8, '#7fb0bd');
    s += B(446, 276, 30, 22, '#fdf6ee') + P('M442 277L461 262L480 277Z', '#e08a5a') + win(452, 283, 6, 7, '#7fb0bd') + win(464, 283, 6, 7, '#7fb0bd');
    s += G(P('M-26 0H26L18 10H-18Z', '#fdf6ee') + L('M0 0V-46', '#6b5a50', 2.2) + P('M2 -45Q24 -26 24 -5H2Z', '#fff') + P('M-2 -38Q-16 -20 -17 -5H-2Z', '#ff9db4'), 'ship', 236, 348, 1.05);
    s += P('M150 440Q250 386 370 392T480 380V440Z', '#f6dfb6') + P('M150 440Q250 392 370 398T480 386', 'none') + L('M160 436Q252 388 370 393T480 381', 'rgba(255,255,255,.85)', 5) + P('M-900 440V414Q-700 398 -500 420T-240 440Z', '#7fb7b4', 'opacity=".5"');
    s += G(L('M0 0L0 -48', '#fdf6ee', 3) + P('M-32 -40Q-26 -66 0 -68Q26 -66 32 -40Q0 -50 -32 -40Z', '#fff') + P('M-32 -40Q-26 -66 0 -68Q-14 -58 -14 -45.500ZM0 -68Q14 -58 14 -45.500L32 -40Q26 -66 0 -68Z', '#ff8fab'), '', 432, 428, 1) + G(couple('#fff', '#ff8fab', { dress: 1 }), '', 372, 424, 1.18);
    return s;
  }
  function hill() {
    let s = C(210, 96, 30, '#fff3cf', 'opacity=".95"') + cloud(300, 70, 1, .7) + cloud(120, 128, .8, .6) + P('M-900 340V270L-820 214L-740 262L-640 196L-560 250L-470 214L-390 262L-300 204L-220 254L-130 210L-60 252L0 236L70 206L128 250L206 176L262 232L330 148L394 226L436 190L480 224V340Z', '#8db4bb') + P('M206 176L262 232L240 224L222 232L200 212L184 197ZM330 148L394 226L366 212L346 222L322 198L304 183Z', '#e9f3f1', 'opacity=".8"');
    s += P('M-900 360V296Q-780 262 -660 288T-420 280T-200 290T0 292Q70 252 140 282T280 262T400 268T480 246V360Z', '#5f978b') + P('M-900 440V330Q-760 306 -600 328T-300 322T0 330Q90 300 180 324T340 306T480 312V440Z', '#3f7b69') + P('M-900 440V404Q-600 372 -330 396T0 384Q110 340 230 362T480 346V440Z', '#e0a458') + P('M-900 440V424Q-560 396 -300 414T0 404Q130 366 260 384T480 372V440Z', '#c9813f');
    s += L('M176 232L470 168', '#33505f', 1.6) + G(L('M0 0V9', '#33505f', 2) + '<rect x="-14" y="9" width="28" height="20" rx="6" fill="#d8345f"/>' + win(-10, 13, 8, 8, '#ffe7ee') + win(2, 13, 8, 8, '#ffe7ee'), 'plane', 316, 201.500, 1);
    s += [[196, 352, 46], [228, 360, 62], [300, 340, 40], [462, 350, 66]].map(([x, y, h]) => tree(x, y, h, '#1f5a4c', '#7fb39a')).join('') + [[258, 356, 17, '#d9603f'], [274, 346, 14, '#eab04a'], [430, 352, 18, '#d9603f'], [404, 344, 13, '#eab04a']].map(([x, y, r, c]) => B(x - 1.500, y, 3, 14, '#5a4034') + C(x, y - r * .5, r, c)).join('');
    s += G(P('M-34 0L-28 -8H28L34 0Z', '#8a5a3c') + [-24, -8, 8, 24].map(x => B(x - 1.700, -38, 3.400, 31, '#a5452f')).join('') + P('M-44 -36Q-30 -42 -26 -52Q0 -60 26 -52Q30 -42 44 -36Q0 -48 -44 -36Z', '#33454f') + L('M-24 -51Q0 -58 24 -51', '#56707c', 2), '', 362, 352, 1.050) + G(couple('#2b9385', '#d8345f', { hat: 1, h1: '#f0b03c', h2: '#fff' }), '', 336, 402, 1.200);
    return s;
  }
  function city() {
    let s = ''; for (let i = 0; i < 40; i++) s += C(rnd(-200, 480).toFixed(0), rnd(6, 150).toFixed(0), rnd(.6, 1.500).toFixed(1), '#fff', `opacity="${rnd(.3, .9).toFixed(2)}"${i % 6 ? '' : ' class="tw"'}`);
    s += C(236, 70, 20, '#ffeec2') + C(228, 64, 17, '#2a2a5a');
    const tower = (x, y, w, c, k) => B(x, y, w, 336 - y, c) + Array.from({ length: Math.floor((330 - y) / 13) }, (_, i) => Array.from({ length: Math.floor((w - 4) / 8) }, (_, j) => ((i * 7 + j * 5 + k) % 4 ? win(x + 4 + j * 8, y + 7 + i * 13, 4, 6, (i + j + k) % 3 ? '#ffd98a' : '#ff9db4') : '')).join('')).join('');
    s += [[150, 262, 34, 1], [186, 236, 28, 2], [292, 226, 30, 4], [326, 252, 38, 3], [440, 232, 40, 5]].map(([x, y, w, k]) => tower(x, y, w, '#3b3f78', k)).join('') + [[214, 208, 32, 2], [250, 250, 40, 6], [366, 196, 34, 1], [402, 240, 34, 3]].map(([x, y, w, k]) => tower(x, y, w, '#24285a', k)).join('');
    s += P('M340 336L349 190H351L360 336Z', '#ff8f6b') + L('M343 290H357M345.500 250H354.500M347.500 214H352.500', '#ffd3a8', 2.400) + B(344, 238, 12, 7, '#ffe7c4') + L('M350 190V158', '#ff8f6b', 2.200) + C(350, 156, 2.600, '#ff4d6d', 'class="ember"');
    s += B(-900, 332, 1380, 5, '#1c1f4a') + [168, 226, 268, 318, 384, 430].map(x => B(x, 346, 3, 40, 'rgba(255,217,138,.4)') + B(x + 8, 352, 3, 24, 'rgba(255,157,180,.4)')).join('');
    s += P('M-900 440V404H480V440Z', '#171a40') + L('M-900 392H480', '#fff3e6', 2.200) + Array.from({ length: 47 }, (_, i) => B(-896 + i * 30, 392, 2.400, 14, '#fff3e6')).join('') + G(L('M0 0V-52', '#e9d8cf', 2.600) + C(0, -56, 7, '#ffe7a8'), '', 452, 404, 1) + G(couple('#d8345f', '#f0b03c', { dress: 1 }), '', 392, 408, 1.250);
    return s;
  }
  function south() {
    const palm = (x, y, h, t) => L(`M${x} ${y}Q${x + t * .2} ${y - h * .5} ${x + t} ${y - h}`, '#8a6244', 7) + [[-46, 12], [-40, -16], [-14, -32], [20, -30], [44, -12], [44, 16]].map(([a, b]) => P(`M${x + t} ${y - h}Q${x + t + a * .55} ${y - h + b - 16} ${x + t + a} ${y - h + b}Q${x + t + a * .5} ${y - h + b * .5 - 2} ${x + t} ${y - h}Z`, a % 4 ? '#2f8f6b' : '#247a5b')).join('') + C(x + t - 4, y - h + 5, 4, '#7a4d2e') + C(x + t + 5, y - h + 6, 4, '#7a4d2e');
    let s = C(212, 126, 36, '#fff0c4') + cloud(270, 62, 1.050, .75) + cloud(120, 92, .75, .65) + P('M0 336Q40 306 96 312T196 336Z', '#4fa38d') + P('M250 338Q300 312 360 318T480 306V340Z', '#6bb59a');
    s += [0, 1].map(i => G(L('M-22 0V22M0 0V24M22 0V22', '#8a6244', 3) + B(-28, -3, 56, 5, '#a9774d') + B(-22, -24, 44, 21, '#e8c193') + win(-15, -19, 9, 10, '#7fb7bd') + B(3, -20, 10, 17, '#8a5a3c') + P('M-34 -22Q-10 -34 0 -48Q10 -34 34 -22Q0 -28 -34 -22Z', '#c28a4c'), '', 218 + i * 72, 346 - i * 5, 1 - i * .150)).join('') + L('M246 344H262M300 340H342', '#a9774d', 4);
    s += P('M180 440Q280 378 388 384T480 372V440Z', '#fbe6bd') + L('M190 436Q284 380 388 385T480 373', 'rgba(255,255,255,.9)', 5) + palm(440, 424, 172, -34) + palm(470, 430, 128, -8);
    return s + G(couple('#fff', '#ffd24d', { dress: 1 }), '', 366, 424, 1.200) + G(C(0, 0, 8, '#fff') + P('M0 -8A8 8 0 0 1 8 0L0 0ZM0 8A8 8 0 0 1 -8 0L0 0Z', '#ff5d7d'), '', 326, 424, 1);
  }
  function han() {
    const house = (x, y, z, c = '#33454f') => G(B(-46, -30, 92, 32, '#f6ead6') + [-46, -18, 14, 42].map(q => B(q, -30, 4, 32, '#7a4d2e')).join('') + B(-38, -22, 16, 24, '#e2c79c') + L('M-30 -22V2M-38 -10H-22', '#7a4d2e', 1.400) + B(22, -22, 16, 14, '#e2c79c') + L('M30 -22V-8M22 -15H38', '#7a4d2e', 1.400) + P('M-66 -26Q-50 -32 -42 -48Q0 -58 42 -48Q50 -32 66 -26Q58 -26 52 -29Q0 -40 -52 -29Q-58 -26 -66 -26Z', c) + L('M-40 -48.500Q0 -58 40 -48.500', '#56707c', 3) + [-32, -20, -8, 4, 16, 28].map(q => L(`M${q} -49L${q * 1.350} -34`, 'rgba(255,255,255,.16)', 1.600)).join(''), '', x, y, z);
    let s = C(230, 92, 28, '#fff6da') + cloud(130, 60, .9, .7) + cloud(330, 52, .8, .7) + P('M-900 340V262Q-760 226 -620 252T-340 246Q-160 236 0 262Q70 220 150 250T300 226T480 236V340Z', '#a3bfa6') + P('M-900 440V306Q-700 280 -500 300T-180 300T0 306Q110 270 230 292T480 276V440Z', '#7ba386') + P('M-900 440V372Q-600 344 -330 360T0 348Q160 322 300 332T480 324V440Z', '#d9c39a');
    s += house(214, 340, .800, '#4a5f69') + house(322, 330, .860, '#3f545e') + house(420, 350, 1.080) + house(276, 368, 1.080) + P('M-900 414Q-400 392 150 392Q320 376 480 384V404Q320 396 150 412Q-400 412 -900 434Z', '#a99a86') + P('M-900 414Q-400 392 150 392Q320 376 480 384V379Q320 370 150 386Q-400 386 -900 408Z', '#33454f') + Array.from({ length: 16 }, (_, i) => C(160 + i * 21, 397 - Math.sin(i / 5) * 4, 4.500, i % 2 ? '#bfb19d' : '#94866f')).join('');
    s += P('M464 440Q458 380 470 330L478 332Q474 390 480 440Z', '#6b4a38') + L('M470 344Q446 316 428 312M472 332Q480 300 474 282', '#6b4a38', 4) + [[424, 306, 20], [446, 290, 24], [472, 274, 24], [404, 318, 12], [462, 312, 16]].map(([x, y, r]) => C(x, y, r, '#ffc1d0', 'opacity=".94"') + C(x - r * .3, y - r * .3, r * .55, '#ffdbe4')).join('') + [[380, 356], [352, 330], [398, 372], [330, 398], [440, 398]].map(([x, y]) => C(x, y, 2.200, '#ffb3c6')).join('');
    return s + G(couple('#3b6ea5', '#e85d86', { dress: 1 }), '', 356, 430, 1.250);
  }

  /* one place on its own, for the head of a page: the picture stands on the right, open sky for the words on the left */
  const AT = { oslo: [0, oslo, '#1d4a68', '#6c9db6', '#2b6079', 1], kirkenes: [480, kirkenes, '#061a29', '#17495e', '#0e3448', 1], havila: [960, havila, '#0f3147', '#4c8ba2', '#164a62', 1], bergen: [1440, bergen, '#a6cfd4', '#fde4ba', '#2f8392', 0], malaga: [1920, malaga, '#ffc393', '#f0806a', '#2b8b98', 0], home: [2400, home, '#4c5d88', '#eaa892', '#3c6f86', 1],
    sea: [0, sea, '#8fd0e0', '#fff0d2', '#3f9fae', 0], hill: [0, hill, '#a9d3dc', '#fdeccb', '#3f7b69', 0], city: [0, city, '#1c1f4a', '#7a5a92', '#2a2d63', 1], south: [0, south, '#7fd3e6', '#ffe9c2', '#35b3b4', 0], han: [0, han, '#bcdde4', '#ffeccf', '#7ba386', 0] };
  HM.sceneLight = k => !(AT[k] || AT.home)[5]; HM.sceneTop = k => (AT[k] || AT.home)[2];
  HM.scene = k => {
    const [x, art, t, b, w] = AT[k] || AT.home, l = x - 900, id = 'S' + k; seed = 11; let far = '';
    if (k === 'kirkenes' || k === 'havila') for (let i = 0; i < 70; i++) far += C(rnd(l, x + 480).toFixed(0), rnd(6, 210).toFixed(0), rnd(.6, 1.6).toFixed(1), '#fff', `opacity="${rnd(.3, .9).toFixed(2)}"${i % 7 ? '' : ' class="tw"'}`);
    if (k === 'kirkenes') far += aurora(x - 330, x + 520, 190, 170, id + 'a', 'au a1', 24, 1, 2.5) + aurora(x - 60, x + 560, 130, 110, id + 'a', 'au a2', 18, 2.4, 2.5);
    if (k === 'oslo') far += `<g transform="scale(-1 1)">${P('M0 262Q70 226 150 246T300 232T480 250T900 240L900 330L0 330Z', '#7e9db0')}${P('M0 292Q90 262 200 280T476 276T900 284L900 340L0 340Z', '#5e8399')}</g>`;
    if (k === 'home') far += L(`M${l} 312H${x}`, '#fff3e6', 3.4) + [x - 60, x - 200, x - 340, x - 480, x - 620].map(q => B(q, 313, 4, 22, '#e9d8cf')).join('');
    if (k === 'malaga' || k === 'bergen') far += [[x + 330, 52, .9], [x + 120, 26, .6]].map(([q, y, z]) => G(P('M0 0q10 -16 28 -10q12 -16 32 -4q20 -4 22 12q-40 6 -82 2Z', 'rgba(255,255,255,.55)'), 'cloud', q, y, z)).join('');
    const snow = k === 'kirkenes' ? Array.from({ length: 40 }, () => C(rnd(l + 300, x + 480).toFixed(0), rnd(0, 440).toFixed(0), rnd(1, 2.4).toFixed(1), '#fff', 'opacity=".7"')).join('') : '';
    return `<svg viewBox="${l} 0 1380 440" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false"><defs><linearGradient id="${id}s" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${t}"/><stop offset=".78" stop-color="${b}"/></linearGradient><linearGradient id="${id}a" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#d95f9a" stop-opacity="0"/><stop offset=".4" stop-color="#6fd6b4" stop-opacity=".3"/><stop offset=".88" stop-color="#66f3b2" stop-opacity=".9"/><stop offset="1" stop-color="#b8ffd9" stop-opacity=".1"/></linearGradient></defs><rect x="${l}" width="1380" height="440" fill="url(#${id}s)"/>${far}<path d="${wave(l, x + 480, 334, 1.5, 60, 440)}" fill="${w}"/><path d="${wave(l, x + 480, 376, 2.2, 96, 440)}" fill="rgba(4,32,44,.16)"/>${art()}${snow}</svg>`;
  };

  /* the two of us. Faces for a name badge, and from behind under the northern lights for the cover */
  const TWO = [{ coat: '#d8345f', dark: '#b32349', hat: '#24606b', band: '#2f7884', bg: '#ffdfe6', hair: '#3a2a26' }, { coat: '#2b9385', dark: '#1f7468', hat: '#f0b03c', band: '#f7c869', bg: '#cfeee8', hair: '#4a3128' }];
  HM.faceArt = i => {
    const c = TWO[i] || TWO[0];
    return `<svg viewBox="0 0 96 96" aria-hidden="true" focusable="false"><rect width="96" height="96" fill="${c.bg}"/>${P('M12 98Q13 77 34 73L62 73Q83 77 84 98Z', c.coat)}${P('M31 70Q48 82 65 70L68 78Q48 91 28 78Z', '#fff')}${P('M57 79Q63 84 61 97L51 97Q54 88 50 82Z', '#fff')}${L('M53 91.500H60', c.coat, 2)}
${P('M24 50Q21 66 30 68Q26 58 29 48ZM72 50Q75 66 66 68Q70 58 67 48Z', c.hair)}${P('M26.500 47Q26.500 30 48 30T69.500 47Q70 73.500 48 73.500T26.500 47Z', '#f8d5bb')}${C(35.5, 59.5, 4.6, '#f59a92', 'opacity=".6"')}${C(60.5, 59.5, 4.6, '#f59a92', 'opacity=".6"')}${i ? L('M36 53.500Q39 49.800 42 53.500M54 53.500Q57 49.800 60 53.500', '#33231f', 2.4) : C(39, 52.8, 2.5, '#33231f') + C(57, 52.8, 2.5, '#33231f')}${L('M43.500 61.500Q48 66 52.500 61.500', '#33231f', 2.2)}
${P('M23.500 43Q22 16 48 16T72.500 43Z', c.hat)}${P('M21.500 38.500Q21 34.500 25 34.500H71Q75 34.500 74.500 38.500L74 43.500Q73.700 47 70 47H26Q22.300 47 22 43.500Z', c.band)}${L('M31 37.500V44M39.500 37.500V44M48 37.500V44M56.500 37.500V44M65 37.500V44', 'rgba(255,255,255,.4)', 2)}${C(48, 14, 7.5, '#fff')}</svg>`;
  };
  const back = (c, turn, x, y) => G(`<g transform="rotate(${turn} 0 -62)">${P('M-15 -78Q-17 -58 -9 -53L9 -53Q17 -58 15 -78Z', c.hair)}${P('M-18.500 -74Q-20 -101 0 -101T18.500 -74Z', c.hat)}${P('M-20 -78Q-20 -81.500 -17 -81.500H17Q20 -81.500 20 -78V-73.500Q20 -70 17 -70H-17Q-20 -70 -20 -73.500Z', c.band)}${L('M-12 -79V-72.500M-4 -79V-72.500M4 -79V-72.500M12 -79V-72.500', 'rgba(255,255,255,.35)', 1.800)}${C(0, -104, 6.5, '#fff')}</g>`, '', x, y);
  HM.coverArt = () => {
    seed = 5; let sky = '', snow = ''; for (let i = 0; i < 70; i++) sky += C(rnd(-190, 600).toFixed(0), rnd(4, 235).toFixed(0), rnd(.5, 1.5).toFixed(1), '#fff', `opacity="${rnd(.35, .95).toFixed(2)}"${i % 6 ? '' : ' class="tw"'}`); for (let i = 0; i < 34; i++) snow += C(rnd(-190, 600).toFixed(0), rnd(-460, 0).toFixed(0), rnd(1, 2.4).toFixed(1), '#fff', 'opacity=".7"');
    const [a, b] = TWO, body = (c, x, f) => P(`M${x - 31 * f} 6Q${x - 35 * f} -36 ${x - 17 * f} -51Q${x} -59 ${x + 15 * f} -51Q${x + 29 * f} -38 ${x + 27 * f} 6Z`, c.coat) + P(`M${x - 31 * f} 6Q${x - 35 * f} -36 ${x - 17 * f} -51Q${x - 12 * f} -53 ${x - 8 * f} -54Q${x - 23 * f} -34 ${x - 20 * f} 6Z`, 'rgba(160,255,220,.28)');
    return `<svg viewBox="-190 0 790 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false"><defs><linearGradient id="Cs" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#081a30"/><stop offset=".55" stop-color="#10405a"/><stop offset=".78" stop-color="#3f8a92"/></linearGradient><linearGradient id="Ca" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e86aa4" stop-opacity="0"/><stop offset=".32" stop-color="#c977b4" stop-opacity=".3"/><stop offset=".62" stop-color="#63dcb4" stop-opacity=".62"/><stop offset=".92" stop-color="#8dffcb" stop-opacity=".95"/><stop offset="1" stop-color="#d6ffe9" stop-opacity=".1"/></linearGradient><linearGradient id="Cw" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#57a79f"/><stop offset="1" stop-color="#174e63"/></linearGradient><linearGradient id="Ch" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3f7f90"/><stop offset=".5" stop-color="#1d5064"/><stop offset="1" stop-color="#123a4c"/></linearGradient></defs>
<rect x="-190" width="790" height="460" fill="url(#Cs)"/>${sky}${aurora(-200, 420, 196, 190, 'Ca', 'au a1', 30, 1.2, 3)}${aurora(120, 640, 132, 150, 'Ca', 'au a2', 24, 3.1, 3)}
${P('M-190 292L-140 250L-104 272L-52 218L-14 262L30 236L74 278L126 244L168 280L222 226L268 272L312 240L356 284L410 232L462 274L510 246L600 290V320H-190Z', '#1b5166')}${P('M-52 218L-14 262L-28 256L-44 262L-62 246ZM222 226L268 272L250 262L232 266L210 248ZM410 232L462 274L438 262L422 266L398 250ZM-140 250L-104 272L-132 270L-152 262ZM126 244L168 280L140 268L112 260ZM312 240L356 284L328 266L300 258Z', '#cfe9ea', 'opacity=".75"')}
<rect x="-190" y="300" width="790" height="70" fill="url(#Cw)"/>${[[-120, 314, 90], [20, 322, 120], [180, 312, 80], [300, 328, 110], [-40, 336, 60], [430, 318, 90]].map(([x, y, w]) => L(`M${x} ${y}h${w}`, 'rgba(178,255,224,.38)', 2)).join('')}
${P('M-190 372Q-60 326 90 344T330 338T600 366V460H-190Z', 'url(#Ch)')}${L('M-190 372Q-60 326 90 344T330 338T600 366', 'rgba(205,250,238,.55)', 2)}${tree(-128, 366, 84, '#0d3440', '#8fc4c6')}${tree(-88, 356, 58, '#0f3a47', '#8fc4c6')}${tree(372, 350, 78, '#0d3440', '#8fc4c6')}${tree(408, 356, 104, '#0c303c', '#8fc4c6')}${tree(452, 362, 66, '#0f3a47', '#8fc4c6')}${tree(520, 366, 88, '#0d3440', '#8fc4c6')}
<g transform="translate(292 372)">${P('M-62 8Q0 -6 66 8Q0 16 -62 8Z', 'rgba(3,24,34,.35)')}${body(a, -24, 1)}${body(b, 25, -1)}${back(a, 9, -20, 0)}${back(b, -9, 21, 0)}${P('M-42 -57Q-20 -46 0 -54Q20 -46 43 -57L41 -46Q20 -36 0 -44Q-20 -36 -41 -46Z', '#fff')}${P('M-8 -48L6 -48L10 -14L-3 -12Z', '#fff')}${P('M-3 -12L10 -14L10.500 -8L-2.500 -6Z', '#ff9db4')}${L('M-6 -40L8 -41M-5 -32L8.500 -33', '#ff9db4', 2.6)}</g>
<g class="snow">${snow}<g transform="translate(0 -460)">${snow}</g></g></svg>`;
  };

  const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - t) + parseInt(b.substr(i, 2), 16) * t).toString(16).padStart(2, '0')).join('');
  const stops = (k, n) => Array.from({ length: n + 1 }, (_, i) => { const x = i / n; let j = 0; while (j < k.length - 2 && x > k[j + 1][0]) j++; const t = Math.max(0, Math.min(1, (x - k[j][0]) / (k[j + 1][0] - k[j][0]))); return `<stop offset="${x.toFixed(4)}" stop-color="${mix(k[j][1], k[j + 1][1], t * t * (3 - 2 * t))}"/>`; }).join('');
  HM.pano = () => {
    seed = 7;
    let stars = ''; for (let i = 0; i < 120; i++) { const x = rnd(470, 1440), y = rnd(4, 190), o = Math.min(1, (x - 440) / 160, (1500 - x) / 220); stars += C(x.toFixed(1), y.toFixed(1), rnd(.5, 1.5).toFixed(1), '#fff', `opacity="${(o * rnd(.35, .95)).toFixed(2)}"${i % 6 ? '' : ' class="tw"'}`); }
    let snow = ''; for (let i = 0; i < 46; i++) snow += C(rnd(0, 960).toFixed(1), rnd(-440, 0).toFixed(1), rnd(.9, 2.2).toFixed(1), '#fff', 'opacity=".75"');
    return `<svg viewBox="0 0 2880 440" preserveAspectRatio="xMinYMid slice" aria-hidden="true" focusable="false"><defs>
<linearGradient id="sky" gradientUnits="userSpaceOnUse" x1="0" x2="2880" y1="0" y2="0">${stops([[0, '#7fabc2'], [.09, '#4f82a0'], [.18, '#16405a'], [.27, '#0a2233'], [.4, '#0b2739'], [.48, '#2a6480'], [.55, '#93bfc8'], [.62, '#dfe6d8'], [.69, '#fbd9a6'], [.76, '#ffab78'], [.84, '#f1826a'], [.92, '#a77086'], [1, '#4d6f8c']], 96)}</linearGradient>
<linearGradient id="sea" gradientUnits="userSpaceOnUse" x1="0" x2="2880" y1="0" y2="0">${stops([[0, '#2b6079'], [.15, '#1f5066'], [.35, '#0e3448'], [.48, '#164a62'], [.56, '#3a6f80'], [.65, '#2f8392'], [.76, '#2b8b98'], [.85, '#2f7f92'], [1, '#27586f']], 72)}</linearGradient>
<linearGradient id="deep" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#04202c" stop-opacity="0"/><stop offset="1" stop-color="#04202c" stop-opacity=".42"/></linearGradient>
<linearGradient id="haze" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#ffe9d2" stop-opacity=".55"/></linearGradient>
<linearGradient id="au1" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#d95f9a" stop-opacity="0"/><stop offset=".35" stop-color="#6fd6b4" stop-opacity=".32"/><stop offset=".86" stop-color="#66f3b2" stop-opacity=".92"/><stop offset="1" stop-color="#b8ffd9" stop-opacity=".15"/></linearGradient>
<linearGradient id="au2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4bc7d6" stop-opacity="0"/><stop offset=".6" stop-color="#39cfa8" stop-opacity=".5"/><stop offset="1" stop-color="#8dffd0" stop-opacity=".12"/></linearGradient></defs>
<rect width="2880" height="440" fill="url(#sky)"/><rect y="150" width="2880" height="190" fill="url(#haze)" opacity=".8"/>
${stars}${aurora(500, 1130, 172, 150, 'au1', 'au a1', 26, 1)}${aurora(620, 1330, 122, 110, 'au2', 'au a2', 20, 2.4)}${aurora(470, 900, 224, 96, 'au2', 'au a3', 14, 4)}
<path d="${wave(0, 2880, 334, 1.5, 60, 440)}" fill="url(#sea)"/><path d="${wave(0, 2880, 372, 2.2, 96, 440)}" fill="url(#deep)"/>${oslo()}${home()}${havila()}${malaga()}${bergen()}${kirkenes()}
<g class="snow">${snow}<g transform="translate(0 -440)">${snow}</g></g></svg>`;
  };
})();
