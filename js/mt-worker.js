/* One translation model off the page, so the app stays smooth. The engine is Bergamot (MPL 2.0), the models are Mozilla's. */
(function () { // the engine script fills the global scope with its own names
const SPARE = { int8_prepare_a: 'int8PrepareAFallback', int8_prepare_b: 'int8PrepareBFallback', int8_prepare_b_from_transposed: 'int8PrepareBFromTransposedFallback', int8_prepare_b_from_quantized_transposed: 'int8PrepareBFromQuantizedTransposedFallback', int8_prepare_bias: 'int8PrepareBiasFallback', int8_multiply_and_add_bias: 'int8MultiplyAndAddBiasFallback', int8_select_columns_of_b: 'int8SelectColumnsOfBFallback' };
const CFG = { normalize: '1.0', 'word-penalty': 0, 'cpu-threads': 0, 'gemm-precision': 'int8shiftAlphaAll', alignment: 'soft', quiet: true, 'quiet-translation': true, 'max-length-break': 128, 'mini-batch-words': 1024, workspace: 128, 'max-length-factor': '4.0' };
let M, S, model;
const start = wasm => new Promise((ok, no) => {
  self.Module = { print: () => 0, printErr: () => 0, onAbort: e => no(new Error(String(e))), onRuntimeInitialized: () => ok(self.Module), instantiateWasm: (info, accept) => { WebAssembly.instantiate(wasm, { ...info, wasm_gemm: Object.fromEntries(Object.entries(SPARE).map(([k, n]) => [k, (...a) => self.Module.asm[n](...a)])) }).then(r => accept(r.instance), no); return {}; } };
  importScripts('../vendor/bergamot-translator-worker.js');
});
const load = async m => {
  M = await start(m.wasm); S = new M.BlockingService({ cacheSize: 0 }); const put = (b, a) => { const x = new M.AlignedMemory(b.byteLength, a); x.getByteArrayView().set(new Int8Array(b)); return x; };
  const v = new M.AlignedMemoryList(), voc = put(m.vocab, 64), mo = put(m.model, 256), lex = new M.AlignedMemory(0, 64); v.push_back(voc); // no word shortlist: it saves time but spoils short sentences
  model = new M.TranslationModel(Object.entries({ ...CFG, 'beam-size': m.beam, 'skip-cost': m.beam < 2 }).map(([k, x]) => `${k}: ${x}`).join('\n') + '\n', mo, lex, v, null); for (const x of [voc, mo, lex, v]) x.delete();
};
const run = text => { const I = new M.VectorString(), O = new M.VectorResponseOptions(); I.push_back(text); O.push_back({ alignment: false, html: false, qualityScores: false }); const r = S.translate(model, I, O), out = r.get(0).getTranslatedText(); I.delete(); O.delete(); r.delete(); return out; };
let line = Promise.resolve();
self.onmessage = e => { const m = e.data; line = line.then(async () => { try { self.postMessage({ id: m.id, out: m.wasm ? await load(m) : run(m.text) }); } catch (x) { self.postMessage({ id: m.id, err: String(x?.message || x) }); } }); };
})();
