/* Everything is kept on this device, in IndexedDB. One record for each kind of thing, and photos on their own,
   so ticking a box never rewrites the photos. */
const NAME = 'home-manager';
export const KEYS = ['homes', 'trips', 'stock', 'cars', 'jewels', 'art', 'wines', 'log', 'visits', 'people', 'lists', 'templates', 'prefs'];
const opened = new Promise((ok, no) => {
  const r = indexedDB.open(NAME, 1);
  r.onupgradeneeded = () => { r.result.createObjectStore('data'); r.result.createObjectStore('photos'); };
  r.onsuccess = () => { r.result.onversionchange = () => r.result.close(); ok(r.result); };
  r.onerror = () => no(r.error);
});
opened.catch(() => {});
const tx = async (names, mode, work) => { const d = await opened; return new Promise((ok, no) => { const t = d.transaction(names, mode); let out; t.oncomplete = () => ok(out); t.onerror = t.onabort = () => no(t.error || Error('storage')); work(t, x => out = x); }); };
const all = name => tx([name], 'readonly', (t, set) => { const s = t.objectStore(name), k = s.getAllKeys(), v = s.getAll(); v.onsuccess = () => set(Object.fromEntries(k.result.map((id, i) => [id, v.result[i]]))); });
const other = 'BroadcastChannel' in window ? new BroadcastChannel(NAME) : null;

/* ---------- photos ---------- */
const photos = {};
let failed = () => {};
export const onFail = f => { failed = f; };
export const src = x => typeof x === 'string' && x.startsWith('photo:') ? photos[x.slice(6)] || '' : x || '';
export function putPhoto(data) {
  const id = crypto.randomUUID ? crypto.randomUUID() : 'p' + Date.now() + Math.random().toString(36).slice(2);
  photos[id] = data; tx(['photos'], 'readwrite', t => t.objectStore('photos').put(data, id)).catch(e => failed(e));
  return 'photo:' + id;
}
const inUse = d => new Set([...(d.art || []).map(a => a.src), ...(d.lists || []).flatMap(l => (l.photos || []).map(p => p.src))].filter(x => String(x).startsWith('photo:')).map(x => x.slice(6)));

/* ---------- reading and saving ---------- */
export async function load() {
  const [d, p] = await Promise.all([all('data'), all('photos')]);
  Object.assign(photos, p); return d;
}
// Photos nothing points to any more. Only at the start, when there is nothing left to undo.
export async function tidy(d) { const keep = inUse(d), gone = Object.keys(photos).filter(id => !keep.has(id)); if (gone.length) await tx(['photos'], 'readwrite', t => gone.forEach(id => { t.objectStore('photos').delete(id); delete photos[id]; })); }
let waiting = {}, timer = 0;
export function save(d) { Object.assign(waiting, d); clearTimeout(timer); timer = setTimeout(flush, 200); }
export async function flush() {
  clearTimeout(timer); const d = waiting; waiting = {}; if (!Object.keys(d).length) return;
  try { await tx(['data'], 'readwrite', t => { for (const k in d) t.objectStore('data').put(d[k], k); }); other?.postMessage('changed'); }
  catch (e) { waiting = { ...d, ...waiting }; failed(e); }
}
addEventListener('pagehide', flush); document.addEventListener('visibilitychange', () => document.hidden && flush());
export const onOther = f => { if (other) other.onmessage = f; };

/* ---------- backup ---------- */
export function backup(state) {
  const data = Object.fromEntries(KEYS.map(k => [k, state[k]])), keep = inUse(state);
  return JSON.stringify({ app: NAME, format: 1, saved: new Date().toISOString(), data, photos: Object.fromEntries(Object.entries(photos).filter(([id]) => keep.has(id))) });
}
export async function readBackup(text) {
  let b; try { b = JSON.parse(text); } catch { throw Error('format'); }
  if (b?.app !== NAME || b.format !== 1 || !b.data || !Array.isArray(b.data.homes)) throw Error('format');
  const isMap = k => k === 'stock' || k === 'prefs', out = {};
  for (const k of KEYS) { const x = b.data[k]; out[k] = isMap(k) ? (x && typeof x === 'object' && !Array.isArray(x) ? x : {}) : Array.isArray(x) ? x.filter(y => y && typeof y === 'object') : []; }
  const pics = Object.entries(b.photos || {}).filter(([, x]) => /^data:image\/(png|jpeg|webp);base64,/.test(x));
  await tx(['photos'], 'readwrite', t => pics.forEach(([id, x]) => t.objectStore('photos').put(x, id)));
  for (const [id, x] of pics) photos[id] = x;
  return out;
}
export async function saveFile(name, text) {
  const f = new File([text], name, { type: 'application/json' }), link = () => { const a = document.createElement('a'), u = URL.createObjectURL(f); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); };
  if (!matchMedia('(pointer:coarse)').matches || !navigator.canShare?.({ files: [f] })) { link(); return true; }
  try { await navigator.share({ files: [f] }); return true; } catch (e) { if (e.name === 'AbortError') return false; link(); return true; }
}
export const keepForGood = () => { if (navigator.standalone || matchMedia('(display-mode:standalone)').matches) navigator.storage?.persist?.(); };
