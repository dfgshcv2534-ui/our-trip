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

  function aurora(x0, x1, y, h, id, cls, amp = 22, k = 1) {
    let s = ''; for (let x = x0; x < x1; x += 5) { const t = (x - x0) / (x1 - x0), e = Math.sin(Math.PI * t), yy = y + Math.sin(t * 7.2 + k) * amp + Math.sin(t * 17 + k * 2) * amp * .3, hh = h * (.55 + .45 * Math.sin(t * 23 + k * 3) * Math.sin(t * 5 + k)) * (.4 + .6 * e); s += `<rect x="${x}" y="${(yy - hh).toFixed(1)}" width="5.4" height="${hh.toFixed(1)}" fill="url(#${id})" opacity="${(.95 * Math.pow(Math.max(e, 0), .8)).toFixed(2)}"/>`; }
    return `<g class="${cls}">${s}</g>`;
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
