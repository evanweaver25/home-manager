/* Builds docs/, the folder GitHub Pages serves. No packages to install.
   node build.mjs          builds with the version in version.txt
   node build.mjs 1.2.3    sets a new version first, so installed copies offer Update now */
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
process.chdir(dirname(fileURLToPath(import.meta.url)));
const OUT = 'docs', read = f => readFileSync(f, 'utf8');
if (process.argv[2]) { if (!/^\d+\.\d+\.\d+$/.test(process.argv[2])) throw new Error('a version looks like 1.2.3'); writeFileSync('version.txt', process.argv[2] + '\n'); }
const version = read('version.txt').trim();

/* page.html to view.js. The page is plain HTML plus:
   {{a.b}}                          a value from renderVals()
   <if test="{{x}}">…</if>          shown when x is true
   <each of="{{list}}" as="x">…     repeated */
function compile(html) {
  const VOID = new Set(['img', 'input', 'br']), used = new Set;
  const text = t => t.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
  const look = (p, scope) => { p = p.trim(); if (p === 'true' || p === 'false') return p; const [a, ...r] = p.split('.'); if (![a, ...r].every(x => /^\w+$/.test(x))) throw new Error('bad value ' + p); if (!scope.includes(a)) used.add(a); return [scope.includes(a) ? '$' + a : 'v.' + a, ...r].join('.'); };
  const value = (s, scope) => { const m = /^\{\{([^}]*)\}\}$/.exec(s); if (m) return look(m[1], scope); const parts = s.split(/\{\{([^}]*)\}\}/); return parts.length === 1 ? JSON.stringify(text(s)) : parts.map((x, i) => i % 2 ? `t(${look(x, scope)})` : JSON.stringify(text(x))).filter(x => x !== '""').join('+'); };
  const root = { kids: [], scope: [] }, stack = [root];
  for (const m of html.matchAll(/<!--[\s\S]*?-->|<(\/?)([a-z][\w-]*)((?:\s+[\w:-]+(?:="[^"]*")?)*)\s*(\/?)>|([^<]+)|</gi)) {
    const top = stack.at(-1), [all, end, tag, attrs, self, words] = m;
    if (all.startsWith('<!--')) continue;
    if (words !== undefined) { if (words.trim() || !/\n/.test(words) && words) top.kids.push(value(words.replace(/\s*\n\s*/g, ' '), top.scope)); continue; }
    if (!tag) throw new Error('stray < near ' + html.slice(m.index, m.index + 80));
    if (end) { if (top.tag !== tag) throw new Error(`</${tag}> closes <${top.tag}> near ${html.slice(m.index - 120, m.index)}`); stack.pop(); stack.at(-1).kids.push(out(top)); continue; }
    const at = Object.fromEntries([...attrs.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map(a => [a[1], a[2] ?? '']));
    const node = { tag, at, scope: tag === 'each' ? [...top.scope, at.as] : top.scope, up: top.scope, kids: [] };
    if (self || VOID.has(tag)) top.kids.push(out(node)); else stack.push(node);
  }
  function out({ tag, at, scope, up, kids }) {
    const inside = kids.length === 1 ? kids[0] : `[${kids.join(',')}]`;
    if (tag === 'if') return `(${value(at.test, up)}?${inside}:null)`;
    if (tag === 'each') return `(${value(at.of, up)}||[]).map($${at.as}=>h(F,{key:${at.key ? value(at.key, scope) : 'undefined'}},${kids.join(',')}))`;
    const props = Object.entries(at).map(([k, x]) => {
      if (k === 'onChange' && (tag === 'textarea' || tag === 'input' && at.type !== 'file')) k = 'onInput';
      return JSON.stringify(k) + ':' + (x === '' && ['disabled', 'hidden'].includes(k) ? 'true' : value(x, up)); });
    return `h(${JSON.stringify(tag)},{${props.join(',')}}${kids.length ? ',' + kids.join(',') : ''})`;
  }
  if (stack.length > 1) throw new Error('not closed: ' + stack.at(-1).tag);
  return { code: `/* Made by build.mjs from src/page.html */\nimport { h, Fragment as F } from './vendor/preact.js';\nconst t=x=>x??'';\nexport const used=${JSON.stringify([...used])};\nexport default v=>h(F,null,${root.kids.join(',\n')});\n` };
}

rmSync(OUT, { recursive: true, force: true }); mkdirSync(OUT);
for (const f of readdirSync('src')) if (!['page.html', 'sw.js', 'offline.js'].includes(f)) cpSync(join('src', f), join(OUT, f), { recursive: true });
writeFileSync(join(OUT, 'view.js'), compile(read('src/page.html')).code);
writeFileSync(join(OUT, 'offline.js'), read('src/offline.js').replace('__VERSION__', version));
writeFileSync(join(OUT, '.nojekyll'), '');

const walk = d => readdirSync(d).flatMap(f => statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]);
const files = Object.fromEntries(walk(OUT).filter(f => !/nojekyll|LICENSE|OFL/.test(f)).sort().map(f => [relative(OUT, f).replaceAll('\\', '/'), 'sha256-' + createHash('sha256').update(readFileSync(f)).digest('base64')]));
const names = JSON.stringify(files, null, 1), worker = read('src/sw.js'), build = version + '-' + createHash('sha256').update(names + worker).digest('hex').slice(0, 10);
writeFileSync(join(OUT, 'sw.js'), worker.replace('__FILES__', () => names).replaceAll('__BUILD__', build));
const outside = walk(OUT).filter(f => /\.(js|css|html)$/.test(f) && /(?:src|href|url)\s*[=(]\s*["']?https?:|import\s*\(?\s*['"]https?:/i.test(read(f)));
if (outside.length) throw new Error('loads something from another site: ' + outside.join(', '));
console.log(`docs/ is version ${version}, build ${build}, ${Object.keys(files).length} files`);
