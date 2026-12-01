// Helpers that reproduce Dart/FlutterFlow formatting exactly.
const p2 = (n) => String(n).padStart(2, '0');

/** int.tryParse(s) — no trimming, digits only (optional sign). */
export const tryParseInt = (s) => (s != null && /^[+-]?\d+$/.test(String(s)) ? parseInt(s, 10) : null);

/** DateTime.toString(): "2026-12-05 00:00:00.000" */
export const dartDateToString = (d) => (d ? `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())} ${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}.${String(d.getMilliseconds()).padStart(3, '0')}` : null);

/** dateTimeFormat with intl patterns used in the app: d, M, m (minutes!), y */
export function dateTimeFormat(pattern, d) {
  if (!d) return '';
  return pattern.replace(/d|M|m|y/g, (t) => ({ d: d.getDate(), M: d.getMonth() + 1, m: d.getMinutes(), y: d.getFullYear() }[t]));
}

/** value?.toString() as Flutter text controller would show it ("null" for null like the original .toString()) */
export const dartToString = (v) => (v === undefined ? 'null' : v === null ? 'null' : String(v));

export const vod = (v, d) => (v == null || v === '' ? d : v);

export const toDateInput = (d) => (d ? `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}` : '');
export const fromDateInput = (s) => (s ? new Date(`${s}T00:00:00`) : null);
