/* Dates are kept as 2026-12-31. */
export const dayOf = iso => { const [y, m, d] = String(iso).split('-').map(Number); return new Date(y, m - 1, d); };
export const isoOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const TODAY = () => isoOf(new Date());
export const plus = (iso, n) => { const d = dayOf(iso); d.setDate(d.getDate() + n); return isoOf(d); };
export const gap = (a, b) => Math.round((dayOf(b) - dayOf(a)) / 864e5);
export const say = (iso, o) => dayOf(iso).toLocaleDateString('en-US', o);
export const hm = t => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}${m ? ':' + String(m).padStart(2, '0') : ''} ${h < 12 ? 'am' : 'pm'}`; };
export const later = t => { const [h, m] = t.split(':').map(Number); return h > 21 ? '23:59' : `${String(h + 2).padStart(2, '0')}:${String(m).padStart(2, '0')}`; };
// The next time a repeating task is due: always after today, and the 31st becomes the last day of a short month
export function nextDue(iso, rep, today) {
  const start = dayOf(iso); let n = 0, out;
  do {
    n++;
    if (rep === 'Weekly') out = plus(iso, 7 * n);
    else { const m = start.getMonth() + (rep === 'Monthly' ? n : 12 * n), last = new Date(start.getFullYear(), m + 1, 0).getDate(); out = isoOf(new Date(start.getFullYear(), m, Math.min(start.getDate(), last))); }
  } while (out <= today);
  return out;
}
