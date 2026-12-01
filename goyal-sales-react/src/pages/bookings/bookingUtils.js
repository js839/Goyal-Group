/**
 * Display text for a JSON value — never renders "null"/"undefined".
 * Lists → items joined with ", " (objects show description / name / parts_no), maps → "k: v" pairs.
 */
export function jsonText(v, d = '-') {
  if (v === undefined || v === null || v === '') return d;
  if (Array.isArray(v)) {
    const parts = v.map((x) => jsonText(x, '')).filter((x) => x !== '');
    return parts.length ? parts.join(', ') : d;
  }
  if (typeof v === 'object') {
    const label = v.description ?? v.name ?? v.parts_no;
    if (label != null) return String(label);
    const parts = Object.entries(v).filter(([, x]) => x != null && x !== '').map(([k, x]) => `${k}: ${jsonText(x, '')}`);
    return parts.length ? parts.join(', ') : d;
  }
  return String(v);
}
