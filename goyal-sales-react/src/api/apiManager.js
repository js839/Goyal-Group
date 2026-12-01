// 1:1 port of FlutterFlow lib/backend/api_requests/api_manager.dart + flutter_flow_util helpers.
// Behaviour kept identical: same headers, same body string, multipart field naming, `succeeded` = 2xx.
import { mockResponse } from './mock';

// Demo switch: true = respond with dummy data (request is still built exactly & logged).
// Set VITE_USE_MOCK=false in .env to hit the real server https://mis.gitanshmotors.com/api/
export const USE_MOCK = (import.meta.env.VITE_USE_MOCK ?? 'true') !== 'false';

export class ApiCallResponse {
  constructor(jsonBody, headers = {}, statusCode = 400, exception = null) {
    this.jsonBody = jsonBody;
    this.headers = headers;
    this.statusCode = statusCode;
    this.exception = exception;
  }
  get succeeded() { return this.statusCode >= 200 && this.statusCode < 300; }
  get bodyText() { return typeof this.jsonBody === 'string' ? this.jsonBody : JSON.stringify(this.jsonBody); }
  get exceptionMessage() { return String(this.exception); }
}

const withoutNulls = (obj) => Object.fromEntries(Object.entries(obj || {}).filter(([, v]) => v != null));
const isFile = (v) => v instanceof File || v instanceof Blob || (v && v.bytes !== undefined && v.name !== undefined);

export async function makeApiCall({ callName, apiUrl, callType = 'POST', headers = {}, params = {}, body, bodyType = 'JSON' }) {
  const hdrs = { ...headers };
  let fetchBody;
  if (bodyType === 'MULTIPART') {
    const fd = new FormData();
    for (const [k, v] of Object.entries(params)) {
      if (v == null) continue;
      if (isFile(v)) fd.append(k, v instanceof Blob ? v : new Blob([v.bytes || new Uint8Array()]), v.name);
      else fd.append(k, String(v));
    }
    // Dart MultipartRequest overrides content-type with boundary; browser does the same when unset.
    for (const k of Object.keys(hdrs)) if (k.toLowerCase() === 'content-type') delete hdrs[k];
    fetchBody = fd;
  } else if (bodyType === 'JSON') {
    fetchBody = body ?? JSON.stringify(params ?? {});
    const ct = Object.keys(hdrs).find((h) => h.toLowerCase() === 'content-type');
    if (!ct) hdrs['Content-Type'] = 'application/json; charset=utf-8';
    else if (!/charset/i.test(hdrs[ct])) hdrs[ct] = `${hdrs[ct]}; charset=utf-8`;
  }

  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.debug(`[API] ${callName} → ${callType} ${apiUrl}`, bodyType === 'JSON' ? safeParse(fetchBody) : withoutNulls(params));
  }

  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 350));
    return new ApiCallResponse(mockResponse(callName, safeParse(fetchBody), params), {}, 200);
  }

  try {
    const res = await fetch(apiUrl, { method: callType, headers: hdrs, body: fetchBody });
    let jsonBody = null;
    try { jsonBody = JSON.parse(await res.text()); } catch { /* same as Dart: swallow */ }
    return new ApiCallResponse(jsonBody, Object.fromEntries(res.headers.entries()), res.status);
  } catch (e) {
    try { window.dispatchEvent(new CustomEvent('api-network-error', { detail: callName })); } catch { /* ignore */ }
    return new ApiCallResponse(null, {}, -1, e);
  }
}

function safeParse(s) { try { return typeof s === 'string' ? JSON.parse(s) : s; } catch { return s; } }

// ---------- serialisation helpers (api_calls.dart) ----------
export function escapeStringForJson(input) {
  if (input == null) return null;
  const e = JSON.stringify(String(input));
  return e.substring(1, e.length - 1);
}
export function serializeJson(v, isList = false) {
  if (v == null) v = isList ? [] : {};
  try { return JSON.stringify(v); } catch { return isList ? '[]' : '{}'; }
}
export function serializeList(list) {
  try { return JSON.stringify(list ?? []); } catch { return '[]'; }
}
// Mirrors Dart string interpolation of primitives.
export function dartStr(v) { return v == null ? 'null' : String(v); }

// ---------- getJsonField (JsonPath subset used by the app: $.a.b, [:], [*], [n]) ----------
function readPath(root, path) {
  const tokens = [];
  path.replace(/^\$/, '').replace(/\.([A-Za-z0-9_-]+)|\[(:|\*|\d+)\]/g, (_, key, idx) => {
    tokens.push(key !== undefined ? { key } : { idx });
    return '';
  });
  let nodes = [root];
  for (const t of tokens) {
    const next = [];
    for (const n of nodes) {
      if (n == null) continue;
      if (t.key !== undefined) { if (typeof n === 'object' && t.key in n) next.push(n[t.key]); }
      else if (Array.isArray(n)) {
        if (t.idx === ':' || t.idx === '*') next.push(...n);
        else if (n[+t.idx] !== undefined) next.push(n[+t.idx]);
      } else if (t.idx === '*' && typeof n === 'object') next.push(...Object.values(n));
    }
    nodes = next;
  }
  return nodes;
}

export function getJsonField(response, jsonPath, isForList = false) {
  const field = readPath(response, jsonPath);
  if (field.length === 0) return null;
  if (field.length > 1) return field;
  const value = field[0];
  if (isForList) return Array.isArray(value) ? value : [value];
  return value;
}

export function castToType(value, type) {
  if (value == null) return null;
  if (type === 'double') return Number(value);
  if (type === 'int' && typeof value === 'number' && Math.trunc(value) === value) return value;
  return value;
}
