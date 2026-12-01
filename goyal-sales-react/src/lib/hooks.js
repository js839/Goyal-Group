import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckUserLoginCall } from '../api/apiCalls';
import { getJsonField } from '../api/apiManager';
import { useAppState } from '../state/appState';

/** FutureBuilder equivalent: runs `fn` (returns ApiCallResponse) when deps change. */
export function useApi(fn, deps = [], { enabled = true } = {}) {
  const [res, setRes] = useState(null);
  const [loading, setLoading] = useState(enabled);
  const seq = useRef(0);
  const run = useCallback(async () => {
    if (!enabled) { setLoading(false); return null; }
    const id = ++seq.current;
    setLoading(true);
    const r = await fn();
    if (id === seq.current) { setRes(r); setLoading(false); }
    return r;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, ...deps]);
  useEffect(() => { run(); }, [run]);
  return { res, body: res?.jsonBody, loading, reload: run };
}

/** context.pushNamed('X', queryParameters) — same route paths & param names as nav.dart. */
export function useNav() {
  const nav = useNavigate();
  return useCallback((path, params = {}, { replace = false } = {}) => {
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) {
      if (v == null || v === '') continue;
      q.set(k, v instanceof Date ? v.toISOString() : String(v));
    }
    const s = q.toString();
    nav(`${path}${s ? `?${s}` : ''}`, { replace });
  }, [nav]);
}

/** Typed widget params from the query string (String / int / bool / DateTime like serialization_util). */
export function useParams2() {
  const { search } = useLocation();
  const q = new URLSearchParams(search);
  return {
    str: (k) => q.get(k) ?? null,
    int: (k) => (q.get(k) != null && q.get(k) !== '' ? parseInt(q.get(k), 10) : null),
    bool: (k, d = null) => (q.get(k) == null ? d : q.get(k) === 'true'),
    date: (k) => (q.get(k) ? new Date(q.get(k)) : null),
  };
}

/** True unless the server explicitly answered ok:false. Network/server errors keep the session
 *  (bug fix: original logged users out whenever the network dropped). */
export const sessionOk = (r) => (!r || !r.succeeded || r.jsonBody == null ? true : !!getJsonField(r.jsonBody, '$.ok'));

/** Shared session check used on page load (CheckUserLoginCall → $.ok else logout). */
export function useSessionCheck(onOk) {
  const s = useAppState();
  const nav = useNavigate();
  useEffect(() => {
    let alive = true;
    (async () => {
      const r = await CheckUserLoginCall.call({ username: s.EmailID, loginToken: s.Token, brand: s.brand });
      if (!alive) return;
      if (sessionOk(r)) onOk?.(r);
      else {
        s.update({ Username: '', EmailID: '', Location: '', Role: '', MobileNo: '', Cluster: '', Token: '' });
        nav('/login');
      }
    })();
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** FlutterFlow dateTimeFormat("d/M/y") */
export const dmy = (d) => (d ? `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}` : '');
export const jf = getJsonField;
