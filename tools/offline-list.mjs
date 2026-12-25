// Run after changing any file:  node tools/offline-list.mjs
// Phones take a new version only when sw.js names every file with its current content, so this rewrites that list.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..'), hash = (b, n) => createHash('sha256').update(b).digest('hex').slice(0, n);
const walk = d => readdirSync(d).filter(n => !n.startsWith('.')).flatMap(n => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const list = walk(root).map(p => relative(root, p).replaceAll('\\', '/')).filter(f => !/^(tools\/|mt\/|README\.md$|sw\.js$)/.test(f)).sort();
const files = Object.fromEntries(list.map(f => [f, hash(readFileSync(join(root, f)), 20)])), version = hash(JSON.stringify(files), 10);
const sw = readFileSync(join(root, 'sw.js'), 'utf8').replace(/const FILES = \{[^}]*\};/, () => `const FILES = ${JSON.stringify(files, null, 1)};`).replace(/const CACHE = 'trip-[^']*'/, () => `const CACHE = 'trip-${version}'`);
writeFileSync(join(root, 'sw.js'), sw); console.log(list.length, 'files', version);
