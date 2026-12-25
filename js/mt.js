/* Translation on the phone itself: fetched once when asked for, kept beside the app's own files, and running only while it is needed. */
(function () {
  const HM = (globalThis.HM = globalThis.HM || {}), LIST = {"engine":[["engine-0.bin",1816003,"cbb9e3dd8ffef7a81784"]],"ko-en/model":[["ko-en-model-0.bin",8000000,"f30db3781055dfe9f4d2"],["ko-en-model-1.bin",8000000,"c62e1db0b5365cd3d1d0"],["ko-en-model-2.bin",8000000,"1498dfb8282a6b5c126b"],["ko-en-model-3.bin",8000000,"085319c1d03edb6fd1ee"],["ko-en-model-4.bin",152814,"cb1318a8cbc82a660086"]],"ko-en/vocab":[["ko-en-vocab-0.bin",706864,"3b17fba7f58bde82f4eb"]],"en-no/model":[["en-no-model-0.bin",8000000,"29cee2b58d3515c29b3e"],["en-no-model-1.bin",4713727,"c34b3b10ca05ff90cf37"]],"en-no/vocab":[["en-no-vocab-0.bin",409037,"76e2cc7654d8282a8dc5"]],"en-es/model":[["en-es-model-0.bin",8000000,"75dea7ed279fc7ea7395"],["en-es-model-1.bin",8000000,"ea7cefd84b6303e1276e"],["en-es-model-2.bin",6698792,"d59192e0ab4a2acc378e"]],"en-es/vocab":[["en-es-vocab-0.bin",409312,"ae2760c04bc6eb5362b1"]]}; // part → [[file, bytes, hash], …], written by build.mjs from mt/list.json
  const CACHE = 'hm-mt-1', at = f => new URL('mt/' + f, document.baseURI).href, all = Object.values(LIST).flat(), size = all.reduce((n, x) => n + x[1], 0), mb = n => Math.max(1, Math.round(n / 1e6));
  const can = 'caches' in globalThis && 'DecompressionStream' in globalThis && 'WebAssembly' in globalThis && !!globalThis.crypto?.subtle;
  const LS = 'hm.mt', note = v => { try { v == null ? localStorage.removeItem(LS) : localStorage.setItem(LS, v); } catch { } }, noted = () => { try { return localStorage.getItem(LS); } catch { return null; } };
  let got = 0, state = can ? 'none' : 'off', stop = null;
  // a page that vanished in the middle of a translation ran out of memory: next time one model at a time, after that not at all
  let level = +(noted()?.match(/^level(\d)/)?.[1] || 0); if (/^level\d run/.test(noted() || '')) { level = Math.min(2, level + 1); note(`level${level}`); }
  const tell = () => HM.mt.on?.();

  const look = async () => { if (!can) return; let n = 0; const c = (await caches.has(CACHE)) && (await caches.open(CACHE)); if (c) for (const [f, b, h] of all) { const r = await c.match(at(f)); if (r && r.headers.get('x-hash') === h) n += b; } got = n; if (state !== 'busy') state = n === size ? 'ready' : 'none'; };
  const fetchOne = async (c, [f, bytes, hash], sig) => {
    const old = await c.match(at(f)); if (old?.headers.get('x-hash') === hash) return;
    for (let i = 0; ; i++) {
      let n = 0; try {
        const r = await fetch(at(f), { signal: sig, cache: 'no-store' }); if (!r.ok) throw new Error(`${f} ${r.status}`); const rd = r.body.getReader(), P = [];
        for (;;) { const { done, value } = await rd.read(); if (done) break; P.push(value); n += value.length; got += value.length; tell(); }
        const b = await new Blob(P).arrayBuffer(), h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 20); if (h !== hash) throw new Error(`${f} changed`);
        await c.put(at(f), new Response(b, { headers: { 'content-type': 'application/octet-stream', 'x-hash': hash } })); return;
      } catch (e) { got -= n; tell(); if (sig.aborted || i > 2 || e?.name === 'QuotaExceededError') throw e; await new Promise(ok => { const t = setTimeout(ok, 1500 * (i + 1)); sig.addEventListener('abort', () => { clearTimeout(t); ok(); }, { once: true }); }); }
    }
  };
  const get = async () => {
    if (state !== 'none') return state; state = 'busy'; stop = new AbortController(); await look(); state = 'busy'; tell(); navigator.storage?.persist?.().catch(() => 0);
    try { const c = await caches.open(CACHE), todo = [...all]; await Promise.all([1, 2, 3].map(async () => { while (todo.length) await fetchOne(c, todo.shift(), stop.signal); })); state = 'none'; await look(); }
    catch (e) { stop.abort(); state = 'none'; await look(); tell(); throw e; } tell(); return state;
  };

  /* ---- running it ---- */
  const W = new Map(); let idle = 0;
  const unpack = async k => { const c = await caches.open(CACHE), P = await Promise.all(LIST[k].map(async ([f]) => (await c.match(at(f))).blob())); return new Response(new Blob(P).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); };
  const open = name => {
    if (!W.has(name)) W.set(name, (async () => {
      const w = new Worker(new URL('js/mt-worker.js', document.baseURI)), wait = new Map(); let n = 0; const ask = (m, tr) => new Promise((ok, no) => { wait.set(++n, [ok, no]); w.postMessage({ ...m, id: n }, tr || []); });
      w.onmessage = e => { const p = wait.get(e.data.id); wait.delete(e.data.id); e.data.err ? p?.[1](new Error(e.data.err)) : p?.[0](e.data.out); }; w.onerror = e => { for (const p of wait.values()) p[1](new Error(e.message || 'worker')); wait.clear(); };
      const [wasm, model, vocab] = await Promise.all(['engine', `${name}/model`, `${name}/vocab`].map(unpack)); await ask({ wasm, model, vocab, beam: name === 'ko-en' ? 3 : 1 }, [wasm, model, vocab]); return { ask, end: () => w.terminate() };
    })().catch(e => { W.delete(name); throw e; }));
    return W.get(name);
  };
  const rest = () => { clearTimeout(idle); for (const p of W.values()) p.then(x => x.end(), () => 0); W.clear(); }, later = ms => { clearTimeout(idle); idle = setTimeout(rest, ms); };
  document.addEventListener('visibilitychange', () => { if (document.hidden && W.size) later(5000); });
  const tight = () => level > 0 || (navigator.deviceMemory || 4) < 8;

  /* ---- wording: Korean the model misreads is spelled out, blunt English is made polite ---- */
  const PRE = [[/캐리어/g, '여행 가방'], [/(^|\s)짐(?=이|을|은|도|들|\s|$)/g, '$1수하물'], [/(^|\s)회(?=를|가|는|도|랑|\s)/g, '$1생선회'], [/계산(?=할|해|하)/g, '결제'], [/세탁기에 돌려/g, '세탁기로 빨아'], [/싱거/g, '간이 약해'], [/(^|\s)도수(?=가|는)/g, '$1알코올 도수'], [/배가 아(프|픈|파)/g, '복통이 있어서 배가 아$1'], [/(^|\s)폰(?=이|을|은|도|\s)/g, '$1휴대폰'], [/와이프/g, '아내'], [/(^|\s)(우리 |저희 )?결혼기념일/g, '$1저희 결혼 기념일'], [/ 말고 다른 (?:데|곳)(?:을|를)?/g, '이 아닌 다른 곳을'], [/(예|이에)요요/g, '$1요']];
  const pre = t => PRE.reduce((s, [a, b]) => s.replace(a, b), t);
  const polish = (en, ko) => {
    en = en.trim().replace(/^-\s*/, '').replace(/\b(the )?(aurora borealis|aurora|northern light)\b/gi, 'the northern lights').replace(/\bmiss(ed)? (the|my|our) (ship|boat|bus|train|flight|plane|tram|ferry)\b/gi, (m, d, a, v) => (d ? `was too late for ${a} ${v}` : `am too late for ${a} ${v}`)).replace(/\bIf (we|you) am\b/g, 'If $1 are').replace(/card has been paid/g, 'card has been charged').replace(/\bthis dress\b/g, m => (/옷/.test(ko) ? 'this garment' : m));
    if (/주세요|주실|주시|부탁/.test(ko) && !/\?\s*$/.test(en)) en = en.replace(/^(?:Please,? )?give me (.+?)(,? please)?[.!]?$/i, 'Could I have $1, please?').replace(/^(?:please,? )(?!don't)([a-z]\w*)(.*?)(,? please)?[.!]?$/i, (m, v, r) => `Could you ${v.toLowerCase()}${r}, please?`).replace(/^(tell|show|take|let|help|bring|put|make|write|call|open|close|turn|change|pack|wait|hold|send|add|cut|move|stop|check|clean|heat|fill|wake|recommend|lend|remove|use|come|go|leave|keep|get)\b(.*?)(,? please)?[.!]?$/i, (m, v, r) => `Could you ${v.toLowerCase()}${r}, please?`).replace(/\byour (payment|booking|reservation|order|seat|room)\b/g, 'my $1');
    return en;
  };
  const tidy = s => s.trim().replace(/^-\s*/, '');

  HM.mt = {
    get state() { return level > 1 && state === 'ready' ? 'weak' : state; }, get part() { return size ? got / size : 0; }, size: mb(size), get left() { return mb(size - got); }, get, stop: () => stop?.abort(), rest,
    drop: async () => { rest(); await caches.delete(CACHE); note(null); level = 0; state = 'none'; got = 0; }, again: () => { level = 1; note('level1'); },
    warm: () => { if (HM.mt.state === 'ready' && !W.size) { note(`level${level} run`); open('ko-en').then(w => w.ask({ text: '네' })).catch(() => 0).then(() => (level ? note(`level${level}`) : note(null))); later(60000); } },
    // tr(text, 'no' | 'es' | 'en') → {en, [to]}
    tr: async (text, to) => {
      clearTimeout(idle); note(`level${level} run`); try {
        let en = text; if (/[가-힣]/.test(text)) { en = polish(await (await open('ko-en')).ask({ text: pre(text) }), text); if (tight() && to !== 'en') rest(); }
        return { en, ...(to === 'en' ? {} : { [to]: tidy(await (await open('en-' + to)).ask({ text: en })) }) };
      } finally { level ? note(`level${level}`) : note(null); later(60000); }
    },
  };
  look().then(() => HM.draw?.(), () => { state = 'off'; });
})();
