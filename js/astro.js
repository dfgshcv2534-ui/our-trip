/* Sun and moon, good to about a minute. Used for daylight, darkness and aurora hours. */
(function () {
  const HM = (globalThis.HM = globalThis.HM || {});
  const R = Math.PI / 180, DAY = 864e5, J2000 = 946728000000, OB = 23.4397 * R;
  const days = ms => (ms - J2000) / DAY;
  const sunLon = d => { const M = (357.5291 + 0.98560028 * d) * R; return M + (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M) + 102.9372 + 180) * R; };
  const eq = (l, b) => ({ ra: Math.atan2(Math.sin(l) * Math.cos(OB) - Math.tan(b) * Math.sin(OB), Math.cos(l)), dec: Math.asin(Math.sin(b) * Math.cos(OB) + Math.cos(b) * Math.sin(OB) * Math.sin(l)) });
  const alt = (d, lon, lat, c) => { const H = (280.16 + 360.9856235 * d + lon) * R - c.ra; return Math.asin(Math.sin(lat * R) * Math.sin(c.dec) + Math.cos(lat * R) * Math.cos(c.dec) * Math.cos(H)) / R; };
  const moon = d => { const L = (218.316 + 13.176396 * d) * R, M = (134.963 + 13.064993 * d) * R, F = (93.272 + 13.22935 * d) * R; return { ...eq(L + 6.289 * R * Math.sin(M), 5.128 * R * Math.sin(F)), r: 385001 - 20905 * Math.cos(M) }; };
  HM.sunAlt = (ms, lon, lat) => { const d = days(ms); return alt(d, lon, lat, eq(sunLon(d), 0)); };
  HM.moonAlt = (ms, lon, lat) => { const d = days(ms); return alt(d, lon, lat, moon(d)); };
  HM.moonLit = ms => { const d = days(ms), s = eq(sunLon(d), 0), m = moon(d), sd = 149598000, ph = Math.acos(Math.sin(s.dec) * Math.sin(m.dec) + Math.cos(s.dec) * Math.cos(m.dec) * Math.cos(s.ra - m.ra)), i = Math.atan2(sd * Math.sin(ph), m.r - sd * Math.cos(ph)); return (1 + Math.cos(i)) / 2; };
  // times the sun crosses `h` degrees between two instants; pos(ms) lets the observer move (the ship)
  HM.crossings = (from, to, h, pos) => {
    const f = t => { const p = pos(t); return HM.sunAlt(t, p[0], p[1]) - h; }, out = []; const st = 10 * 6e4; let a = f(from);
    for (let t = from + st; t <= to; t += st) { const b = f(t); if (a * b < 0) { let l = t - st, r = t, fl = a; while (r - l > 2e4) { const m = (l + r) / 2, x = f(m); if (fl * x <= 0) r = m; else { l = m; fl = x; } } out.push({ t: (l + r) / 2, up: b > 0 }); } a = b; }
    return out;
  };
})();
