/* City map decoder and on-device walking directions (A*). No network needed. */
(function () {
  const HM = (globalThis.HM = globalThis.HM || {});
  const R = Math.PI / 180;
  const FACTOR = { footway: 1, pedestrian: 1, path: 1.05, steps: 1.5, living_street: 1, residential: 1, service: 1.12, unclassified: 1.08, tertiary: 1.08, secondary: 1.18, primary: 1.3, trunk: 1.7, motorway: 9, cycleway: 1.06, track: 1.15, unknown: 1.15, bridleway: 1.2 };
  const WAY = { steps: '계단', footway: '보행로', pedestrian: '보행자 거리', path: '산책로', track: '비포장길', cycleway: '자전거·보행로' };

  HM.haversine = (a, b) => {
    const d = Math.sin((b[1] - a[1]) * R / 2) ** 2 + Math.cos(a[1] * R) * Math.cos(b[1] * R) * Math.sin((b[0] - a[0]) * R / 2) ** 2;
    return 2 * 6371008.8 * Math.asin(Math.sqrt(d));
  };

  // delta-coded integer rings / lines -> [lon,lat]
  HM.decodeLine = (a, q, ox = 0, oy = 0, close = false) => {
    const r = []; let x = 0, y = 0;
    for (let i = 0; i < a.length; i += 2) { x += a[i]; y += a[i + 1]; r.push([ox + x / q, oy + y / q]); }
    if (close && r.length) r.push(r[0]);
    return r;
  };
  HM.decodePolys = (ps, q, ox, oy) => ({ type: 'MultiPolygon', coordinates: ps.map(p => p.map(r => HM.decodeLine(r, q, ox, oy, true))) });

  const len = p => { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; };
  // sharp corners inside one polyline (metres): bends closer than 22 m count as one, 20 m clear on both sides
  const corners = p => {
    const s = [0]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const T = s[s.length - 1], out = []; if (T < 45) return out;
    const at = d => { d = Math.max(0, Math.min(T, d)); let i = 1; while (i < s.length - 1 && s[i] < d) i++; const t = (d - s[i - 1]) / (s[i] - s[i - 1] || 1); return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t]; };
    const dir = (a, b) => { const u = at(a), v = at(b); return Math.atan2(v[0] - u[0], v[1] - u[1]) / R; }, diff = (a, b) => ((b - a + 540) % 360) - 180, C = [];
    for (let i = 1; i < p.length - 1; i++) if (Math.abs(diff(dir(s[i] - 12, s[i]), dir(s[i], s[i] + 12))) > 50) { const l = C[C.length - 1]; l && s[i] - s[l.b] < 22 ? (l.b = i) : C.push({ a: i, b: i }); }
    let prev = 0; for (const c of C) { const deg = diff(dir(s[c.a] - 14, s[c.a]), dir(s[c.b], s[c.b] + 14)); if (Math.abs(deg) < 60 || s[c.a] - prev < 20 || T - s[c.b] < 20) continue; out.push({ i: c.a, deg }); prev = s[c.b]; }
    return out;
  };

  class City {
    constructor(j) {
      this.j = j; this.id = j.city; this.core = j.core; this.ext = j.ext;
      const [ox, oy] = j.o, q = j.q, lat0 = (j.core[1] + j.core[3]) / 2;
      this.ox = ox; this.oy = oy; this.kx = 111320 * Math.cos(lat0 * R); this.ky = 111132;
      const n = j.nodes.length / 2, X = this.X = new Float64Array(n), Y = this.Y = new Float64Array(n);
      let x = 0, y = 0;
      for (let i = 0; i < n; i++) { x += j.nodes[2 * i]; y += j.nodes[2 * i + 1]; X[i] = x / q * this.kx; Y[i] = y / q * this.ky; }
      const e = j.edges, E = this.E = []; let a = 0;
      for (let i = 0; i < e.length;) {
        a += e[i]; const b = a + e[i + 1], c = e[i + 2], nm = e[i + 3], k = e[i + 4]; i += 5;
        const p = new Float64Array(2 * k + 4); p[0] = X[a]; p[1] = Y[a];
        let u = Math.round(X[a] / this.kx * q), v = Math.round(Y[a] / this.ky * q);
        for (let s = 0; s < k; s++) { u += e[i++]; v += e[i++]; p[2 + 2 * s] = u / q * this.kx; p[3 + 2 * s] = v / q * this.ky; }
        p[2 * k + 2] = X[b]; p[2 * k + 3] = Y[b];
        let L = 0; for (let s = 2; s < p.length; s += 2) L += Math.hypot(p[s] - p[s - 2], p[s + 1] - p[s - 1]);
        E.push({ a, b, c: j.cls[c], n: nm ? j.names[Math.abs(nm) - 1] : '', side: nm < 0, p, L }); // side: a footway beside that street
      }
      const deg = new Uint32Array(n + 1); for (const d of E) { deg[d.a + 1]++; deg[d.b + 1]++; }
      for (let i = 0; i < n; i++) deg[i + 1] += deg[i];
      const fill = deg.slice(), adj = new Uint32Array(E.length * 2);
      E.forEach((d, i) => { adj[fill[d.a]++] = i; adj[fill[d.b]++] = i; });
      this.off = deg; this.adj = adj;
      this.cell = 120; this.grid = new Map();
      E.forEach((d, i) => {
        const seen = new Set();
        for (let s = 0; s < d.p.length - 2; s += 2) {
          const x0 = Math.floor(Math.min(d.p[s], d.p[s + 2]) / this.cell), x1 = Math.floor(Math.max(d.p[s], d.p[s + 2]) / this.cell), y0 = Math.floor(Math.min(d.p[s + 1], d.p[s + 3]) / this.cell), y1 = Math.floor(Math.max(d.p[s + 1], d.p[s + 3]) / this.cell);
          for (let gx = x0; gx <= x1; gx++) for (let gy = y0; gy <= y1; gy++) seen.add(gx * 1e5 + gy);
        }
        for (const k of seen) { const g = this.grid.get(k); g ? g.push(i) : this.grid.set(k, [i]); }
      });
    }
    toM([lon, lat]) { return [(lon - this.ox) * this.kx, (lat - this.oy) * this.ky]; }
    toLL(x, y) { return [this.ox + x / this.kx, this.oy + y / this.ky]; }
    has([lon, lat]) { const b = this.ext; return lon >= b[0] && lon <= b[2] && lat >= b[1] && lat <= b[3]; }
    snap(pt, avoid) {
      const [x, y] = this.toM(pt), cx = Math.floor(x / this.cell), cy = Math.floor(y / this.cell); let best = null;
      for (let r = 0; r < 14; r++) {
        if (best && best.d < (r - 1) * this.cell) break;
        for (let gx = cx - r; gx <= cx + r; gx++) for (let gy = cy - r; gy <= cy + r; gy++) {
          if (Math.max(Math.abs(gx - cx), Math.abs(gy - cy)) !== r) continue;
          for (const i of this.grid.get(gx * 1e5 + gy) || []) {
            const e = this.E[i]; if (e.c === 'motorway' || (avoid && e.c === 'steps')) continue;
            let run = 0;
            for (let s = 0; s < e.p.length - 2; s += 2) {
              const ax = e.p[s], ay = e.p[s + 1], dx = e.p[s + 2] - ax, dy = e.p[s + 3] - ay, l2 = dx * dx + dy * dy;
              const t = l2 ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / l2)) : 0, px = ax + t * dx, py = ay + t * dy, d = Math.hypot(px - x, py - y);
              if (!best || d < best.d) best = { e: i, s, t, x: px, y: py, d, at: run + t * Math.sqrt(l2) };
              run += Math.sqrt(l2);
            }
          }
        }
      }
      return best;
    }
    // part of an edge between two distances along it, as metres
    cut(e, from, to) {
      const rev = to < from, lo = rev ? to : from, hi = rev ? from : to, o = []; let run = 0;
      for (let s = 0; s < e.p.length - 2; s += 2) {
        const ax = e.p[s], ay = e.p[s + 1], dx = e.p[s + 2] - ax, dy = e.p[s + 3] - ay, l = Math.hypot(dx, dy);
        if (run + l >= lo && run <= hi) {
          const t0 = l ? Math.max(0, (lo - run) / l) : 0, t1 = l ? Math.min(1, (hi - run) / l) : 1;
          if (!o.length) o.push([ax + dx * t0, ay + dy * t0]);
          o.push([ax + dx * t1, ay + dy * t1]);
        }
        run += l;
      }
      return rev ? o.reverse() : o;
    }
    route(from, to, opt = {}) {
      const S = this.snap(from, opt.noSteps), T = this.snap(to, opt.noSteps);
      if (!S || !T || S.d > 1500 || T.d > 1500) return null;
      const E = this.E, f = e => (opt.noSteps && e.c === 'steps' ? 14 : FACTOR[e.c] || 1.1), legs = [];
      if (S.e === T.e) legs.push([E[S.e], S.at, T.at]);
      else {
        const X = this.X, Y = this.Y, N = X.length, g = new Float64Array(N).fill(Infinity), via = new Int32Array(N).fill(-1), done = new Uint8Array(N);
        const heap = []; const push = (k, n) => { let i = heap.push([k, n]) - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
        const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= heap[i][0]) break; [heap[c], heap[i]] = [heap[i], heap[c]]; i = c; } } return t; };
        const h = n => Math.hypot(X[n] - T.x, Y[n] - T.y), es = E[S.e], et = E[T.e];
        const seed = (n, d) => { if (d < g[n]) { g[n] = d; via[n] = -2; push(d + h(n), n); } };
        seed(es.a, S.at * f(es)); seed(es.b, (es.L - S.at) * f(es));
        const ta = T.at * f(et), tb = (et.L - T.at) * f(et); let best = Infinity, end = -1;
        while (heap.length) {
          const [k, n] = pop(); if (k >= best) break; if (done[n]) continue; done[n] = 1;
          if (n === et.a && g[n] + ta < best) { best = g[n] + ta; end = n; }
          if (n === et.b && g[n] + tb < best) { best = g[n] + tb; end = n; }
          for (let i = this.off[n]; i < this.off[n + 1]; i++) {
            const ei = this.adj[i], e = E[ei], m = e.a === n ? e.b : e.a, c = g[n] + e.L * f(e);
            if (c < g[m]) { g[m] = c; via[m] = ei; push(c + h(m), m); }
          }
        }
        if (end < 0) return null;
        const seq = []; let n = end;
        while (via[n] >= 0) { const e = E[via[n]], o = e.a === n ? e.b : e.a; seq.push([e, o === e.a ? 0 : e.L, o === e.a ? e.L : 0]); n = o; }
        legs.push([es, S.at, n === es.a ? 0 : es.L], ...seq.reverse(), [et, end === et.a ? 0 : et.L, T.at]);
      }
      return this.describe(legs.filter(l => Math.abs(l[1] - l[2]) > .5), from, to, S, T);
    }
    describe(legs, from, to, S, T) {
      const parts = []; let dist = 0, stairs = 0; const pts = [];
      for (const [e, a, b] of legs) {
        const p = this.cut(e, a, b), L = Math.abs(b - a); dist += L; if (e.c === 'steps') stairs += L;
        const name = e.c === 'steps' ? '계단' : e.n || WAY[e.c] || '', last = parts[parts.length - 1];
        if (last && last.name === name) { last.L += L; last.p.push(...p.slice(1)); } else parts.push({ name, street: !!e.n && e.c !== 'steps', steps: e.c === 'steps', L, p });
      }
      // fold tiny unnamed bits into their neighbours so the list reads like a person's directions
      for (let i = 0; i < parts.length; i++) {
        const c = parts[i]; if (parts.length < 2 || c.L >= (c.street ? 12 : c.steps ? 6 : 32)) continue;
        const k = i ? i - 1 : 1, t = parts[k];
        if (k < i) t.p.push(...c.p.slice(1)); else t.p.unshift(...c.p.slice(0, -1));
        t.L += c.L; parts.splice(i, 1); i = Math.max(-1, i - 2);
        for (let q = 1; q < parts.length; q++) if (parts[q].name === parts[q - 1].name) { parts[q - 1].L += parts[q].L; parts[q - 1].p.push(...parts[q].p.slice(1)); parts.splice(q--, 1); }
      }
      // the same way can still turn a sharp corner; people need to hear about it. A trail with many bends stays one step.
      for (let i = 0; i < parts.length; i++) {
        const c = parts[i], cut = corners(c.p); if (!cut.length || cut.length > 4) continue;
        const out = []; let from = 0, deg = c.deg; for (const k of [...cut, { i: c.p.length - 1 }]) { const p = c.p.slice(from, k.i + 1); out.push({ ...c, p, deg, L: len(p) }); from = k.i; deg = k.deg; }
        parts.splice(i, 1, ...out); i += out.length - 1;
      }
      const head = (p, end) => { const o = end ? p.slice().reverse() : p; let i = 1, L = 0; while (i < o.length - 1 && (L += Math.hypot(o[i][0] - o[i - 1][0], o[i][1] - o[i - 1][1])) < 14) i++; const d = [o[i][0] - o[0][0], o[i][1] - o[0][1]]; return Math.atan2(end ? -d[0] : d[0], end ? -d[1] : d[1]) / R; };
      const steps = parts.map((c, i) => {
        let turn = 'start', deg = 0;
        if (i) { deg = c.deg ?? ((head(c.p) - head(parts[i - 1].p, true) + 540) % 360) - 180; const a = Math.abs(deg); turn = a < 28 ? 'straight' : a > 155 ? 'back' : (deg < 0 ? 'left' : 'right') + (a < 58 ? '-slight' : ''); }
        for (const q of c.p) pts.push(this.toLL(q[0], q[1]));
        return { turn, name: c.name, street: c.street, steps: c.steps, dist: c.L, at: this.toLL(...c.p[0]), dir: ['북', '북동', '동', '남동', '남', '남서', '서', '북서'][Math.round(((head(c.p) + 360) % 360) / 45) % 8] };
      });
      dist += S.d + T.d;
      return { dist, stairs, walkIn: S.d, walkOut: T.d, coords: [from, ...pts.filter((p, i) => !i || p[0] !== pts[i - 1][0] || p[1] !== pts[i - 1][1]), to], steps };
    }
  }
  HM.City = City;
  HM.minutes = (r, kmh = 4.5) => Math.max(1, Math.round((r.dist + r.stairs * .9) / (kmh * 1000 / 60)));
  HM.meters = m => m < 1000 ? Math.max(10, Math.round(m / 10) * 10) + 'm' : (m / 1000).toFixed(m < 9950 ? 1 : 0) + 'km';
  HM.turnText = s => s.turn === 'start' ? `${s.dir}쪽으로 출발` : { straight: '직진', left: '왼쪽으로', right: '오른쪽으로', 'left-slight': '살짝 왼쪽으로', 'right-slight': '살짝 오른쪽으로', back: '뒤로 돌아' }[s.turn];
})();
