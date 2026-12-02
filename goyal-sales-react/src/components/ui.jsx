import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, AlertCircle, Inbox, Search as SearchIcon, X, Camera, Image as ImageIcon, FileUp, RefreshCw } from 'lucide-react';
import { getInitials } from '../lib/functions';

/* ---------- Toast (replaces ScaffoldMessenger.showSnackBar) ---------- */
const ToastCtx = createContext(() => {});
export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);
  const show = useCallback((msg, type = 'info') => {
    const id = Math.random();
    setItems((x) => [...x, { id, msg, type }]);
    setTimeout(() => setItems((x) => x.filter((t) => t.id !== id)), 3200);
  }, []);
  // Network failures anywhere → one friendly message (throttled)
  useEffect(() => {
    let last = 0;
    const onNet = () => { if (Date.now() - last > 5000) { last = Date.now(); show('No internet connection. Please check your network and try again.', 'error'); } };
    window.addEventListener('api-network-error', onNet);
    return () => window.removeEventListener('api-network-error', onNet);
  }, [show]);
  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div className="toast-wrap">
        {items.map((t) => (
          <div key={t.id} className={`toast ${t.type}`}>
            {t.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
            <span>{t.msg}</span>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
export const useToast = () => useContext(ToastCtx);

/* ---------- Dialogs (replaces showDialog AlertDialog) ---------- */
const DialogCtx = createContext(null);
export function DialogProvider({ children }) {
  const [d, setD] = useState(null);
  const api = {
    alert: (title, content, ok = 'Ok') => new Promise((res) => setD({ title, content, buttons: [{ label: ok, v: true, primary: true }], res })),
    confirm: (title, content, cancel = 'Cancel', ok = 'Confirm') =>
      new Promise((res) => setD({ title, content, buttons: [{ label: cancel, v: false }, { label: ok, v: true, primary: true }], res })),
  };
  const close = (v) => { d?.res(v); setD(null); };
  return (
    <DialogCtx.Provider value={api}>
      {children}
      {d && (
        <div className="overlay" style={{ alignItems: 'center' }} onClick={() => close(false)}>
          <div className="sheet" style={{ maxWidth: 400, borderRadius: 22, padding: 22, margin: 16 }} onClick={(e) => e.stopPropagation()}>
            <h3>{d.title}</h3>
            <p className="muted" style={{ margin: '8px 0 20px' }}>{d.content}</p>
            <div className="row" style={{ justifyContent: 'flex-end' }}>
              {d.buttons.map((b) => <button key={b.label} className={`btn sm ${b.primary ? 'primary' : 'ghost'}`} onClick={() => close(b.v)}>{b.label}</button>)}
            </div>
          </div>
        </div>
      )}
    </DialogCtx.Provider>
  );
}
export const useDialog = () => useContext(DialogCtx);

/* ---------- Top bar ---------- */
/* ---------- Central refresh (remounts the current screen → every API reloads) ---------- */
export const RefreshCtx = createContext(null);

export function TopBar({ title, sub, back, right }) {
  const nav = useNavigate();
  const rf = useContext(RefreshCtx);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 4);
    window.addEventListener('scroll', f);
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <header className={`topbar ${scrolled ? 'scrolled' : ''}`}>
      {back && (
        <button className="icon-btn" onClick={() => (typeof back === 'function' ? back() : nav(-1))} aria-label="Back">
          <ArrowLeft size={18} />
        </button>
      )}
      <div className="grow">
        <h1 className="ellipsis">{title}</h1>
        {sub && <div className="sub ellipsis">{sub}</div>}
      </div>
      {rf?.enabled && (
        <button className={`icon-btn ${rf.spinning ? "spin" : ""}`} onClick={rf.refresh} aria-label="Refresh" title="Refresh from server">
          <RefreshCw size={17} />
        </button>
      )}
      {right}
    </header>
  );
}

export const Page = ({ children, className = '' }) => <main className={`page ${className}`}>{children}</main>;

export const Card = ({ children, pad, hover, className = '', ...p }) => (
  <div className={`card ${pad ? 'pad' : ''} ${hover ? 'hover' : ''} ${className}`} {...p}>{children}</div>
);

export function Stat({ icon: Icon, label, value, tone = 'brand', onClick, hint }) {
  return (
    <Card hover={!!onClick} onClick={onClick} className={`stat tone-${tone}`}>
      <div className="row between">
        <div className="ico">{Icon && <Icon size={19} />}</div>
        {hint && <span className="tiny muted">{hint}</span>}
      </div>
      <div>
        <div className="val num">{value ?? '—'}</div>
        <div className="lbl">{label}</div>
      </div>
    </Card>
  );
}

export function Tile({ icon: Icon, title, sub, onClick, tone }) {
  return (
    <Card hover onClick={onClick} className="tile">
      <div className="ico" style={tone ? { background: `var(--${tone}-bg, var(--gold-100))`, color: `var(--${tone}, var(--gold-600))` } : undefined}>
        {Icon && <Icon size={20} />}
      </div>
      <div className="t">{title}</div>
      {sub && <div className="s">{sub}</div>}
    </Card>
  );
}

export const SectionTitle = ({ title, action, onAction }) => (
  <div className="sec-title"><h3>{title}</h3>{action && <a onClick={onAction}>{action}</a>}</div>
);

const STATUS_TONE = {
  hot: 'danger', warm: 'warning', moderate: 'warning', cold: 'info', booked: 'success', approved: 'success', yes: 'success',
  lost: 'neutral', pending: 'warning', rejected: 'danger', cancelled: 'danger', retail: 'gold', delivered: 'success', no: 'neutral',
  live: 'brand', active: 'brand', completed: 'success', success: 'success',
};
export function Badge({ children, tone, dot }) {
  const t = tone || STATUS_TONE[String(children ?? '').toLowerCase().trim()] || 'neutral';
  return <span className={`badge ${t}`}>{dot && <i className="d" />}{children}</span>;
}

export const Avatar = ({ name, lg }) => <div className={`avatar ${lg ? 'lg' : ''}`}>{getInitials(name || '') || '?'}</div>;

export function Button({ children, variant = 'primary', size, block, loading, icon: Icon, className = '', ...p }) {
  return (
    <button className={`btn ${variant} ${size || ''} ${block ? 'block' : ''} ${className}`} disabled={loading || p.disabled} {...p}>
      {loading ? <span className="spinner" /> : Icon && <Icon size={17} />}
      {children}
    </button>
  );
}

export function Field({ label, required, error, children, hint }) {
  return (
    <div className="field">
      {label && <label>{label}{required && <span className="req">*</span>}</label>}
      {children}
      {error ? <span className="error">{error}</span> : hint ? <span className="tiny muted">{hint}</span> : null}
    </div>
  );
}

export const Input = ({ error, ...p }) => <input className={`input ${error ? 'err' : ''}`} {...p} />;
export const Textarea = (p) => <textarea className="textarea" {...p} />;
export function Select({ options = [], placeholder = 'Select', error, ...p }) {
  return (
    <select className={`select ${error ? 'err' : ''}`} {...p}>
      <option value="">{placeholder}</option>
      {options.map((o) => {
        const v = typeof o === 'object' ? o.value : o;
        const l = typeof o === 'object' ? o.label : o;
        return <option key={String(v)} value={v}>{l}</option>;
      })}
    </select>
  );
}

export function Toggle({ options, value, onChange }) {
  return (
    <div className="toggle">
      {options.map((o) => <button type="button" key={o} className={value === o ? 'on' : ''} onClick={() => onChange(o)}>{o}</button>)}
    </div>
  );
}

export function Check({ label, checked, onChange }) {
  return (
    <label className={`check ${checked ? 'on' : ''}`}>
      <input type="checkbox" checked={!!checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="sb">{label}</span>
    </label>
  );
}

export function Tabs({ tabs, value, onChange }) {
  return (
    <div className="tabs">
      {tabs.map((t) => {
        const k = typeof t === 'object' ? t.key : t;
        const l = typeof t === 'object' ? t.label : t;
        return <button key={k} className={value === k ? 'on' : ''} onClick={() => onChange(k)}>{l}</button>;
      })}
    </div>
  );
}

export function Chips({ items, value, onChange }) {
  return (
    <div className="chips">
      {items.map((c) => {
        const k = typeof c === 'object' ? c.key : c;
        return (
          <button key={k} className={`chip ${value === k ? 'on' : ''}`} onClick={() => onChange(k)}>
            {typeof c === 'object' ? c.label : c}
            {typeof c === 'object' && c.count != null && <span className="n">{c.count}</span>}
          </button>
        );
      })}
    </div>
  );
}

export function SearchBox({ value, onChange, placeholder = 'Search…', onSubmit }) {
  return (
    <form className="search" onSubmit={(e) => { e.preventDefault(); onSubmit?.(); }}>
      <SearchIcon size={18} />
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </form>
  );
}

export function Sheet({ open, onClose, title, sub, children }) {
  if (!open) return null;
  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="grab" />
        {title && (
          <div className="row between" style={{ marginBottom: 14 }}>
            <div><h3>{title}</h3>{sub && <div className="small muted">{sub}</div>}</div>
            <button className="icon-btn" onClick={onClose}><X size={18} /></button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

export const KV = ({ items, two }) => (
  <dl className={`kv ${two ? 'two' : ''}`}>
    {items.filter(Boolean).map(([k, v]) => (
      <div key={k}><dt>{k}</dt><dd>{v === '' || v == null ? '—' : v}</dd></div>
    ))}
  </dl>
);

export const Empty = ({ title = 'Nothing here yet', sub, icon = Inbox }) => { const Icon = icon; return (
  <div className="empty"><div className="ico"><Icon size={26} /></div><div className="b" style={{ color: 'var(--ink)' }}>{title}</div>{sub && <div className="small mt8">{sub}</div>}</div>
); };

export const SkeletonList = ({ n = 4 }) => (
  <div className="stack">{Array.from({ length: n }).map((_, i) => <div key={i} className="skel" style={{ height: 92 }} />)}</div>
);

export const inr = (v) => {
  const n = Number(v);
  if (v == null || v === '' || Number.isNaN(n)) return v ?? '—';
  return '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 0 });
};

/* ---------- Multi-select (searchable) ---------- */
export function MultiSelect({ options = [], value, onChange, placeholder = 'Select' }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const sel = value || [];
  const shown = options.filter((o) => String(o.label).toLowerCase().includes(q.toLowerCase()));
  const toggle = (v) => onChange(sel.includes(v) ? sel.filter((x) => x !== v) : [...sel, v]);
  return (
    <>
      <button type="button" className="select" style={{ textAlign: 'left', cursor: 'pointer' }} onClick={() => setOpen(true)}>
        <span className={sel.length ? '' : 'muted'}>{sel.length ? `${sel.length} selected` : placeholder}</span>
      </button>
      {sel.length > 0 && (
        <div className="row wrap" style={{ gap: 6 }}>
          {sel.map((v) => <span key={v} className="badge brand">{options.find((o) => o.value === v)?.label ?? v}</span>)}
        </div>
      )}
      <Sheet open={open} onClose={() => setOpen(false)} title={placeholder} sub={`${sel.length} selected`}>
        {/* search + Done stay pinned at the top while the list scrolls */}
        <div className="ms-head">
          <SearchBox value={q} onChange={setQ} placeholder="Search…" />
          <Button size="sm" onClick={() => setOpen(false)}>Done{sel.length ? ` (${sel.length})` : ''}</Button>
        </div>
        <div className="stack mt12" style={{ gap: 8 }}>
          {shown.map((o) => <Check key={o.value} label={<span>{o.label}{o.extra ? <span className="muted small"> · {o.extra}</span> : null}</span>} checked={sel.includes(o.value)} onChange={() => toggle(o.value)} />)}
        </div>
        <div className="ms-foot">
          <Button block onClick={() => setOpen(false)}>Done{sel.length ? ` · ${sel.length} selected` : ''}</Button>
        </div>
      </Sheet>
    </>
  );
}

/* ---------- Image compression (prevents out-of-memory crash on upload) ---------- */
// Camera photos are 5–12 MB; the native HTTP bridge base64-encodes them in memory, which crashed
// the app (OutOfMemoryError). Images are resized to max 1600px and re-encoded as JPEG (~200–400 KB).
export async function compressImage(file, maxSide = 1600, quality = 0.78) {
  if (!file || !file.type?.startsWith('image/') || file.type === 'image/gif') return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
    const w = Math.round(bmp.width * scale);
    const h = Math.round(bmp.height * scale);
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    canvas.getContext('2d').drawImage(bmp, 0, 0, w, h);
    bmp.close?.();
    const blob = await new Promise((res) => canvas.toBlob(res, 'image/jpeg', quality));
    if (!blob || blob.size >= file.size) return file;
    const name = (file.name || 'photo').replace(/\.[^.]+$/, '') + '.jpg';
    return new File([blob], name, { type: 'image/jpeg', lastModified: Date.now() });
  } catch {
    return file;
  }
}

/* ---------- File upload (FFUploadedFile equivalent: File object) ---------- */
export function Upload({ label, file, onChange, accept = 'image/*' }) {
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState(null);
  useEffect(() => {
    if (!file || !file.type?.startsWith('image/')) { setPreview(null); return undefined; }
    const u = URL.createObjectURL(file);
    setPreview(u);
    return () => URL.revokeObjectURL(u);
  }, [file]);
  const pick = async (e) => {
    const f = e.target.files?.[0] || null;
    e.target.value = '';
    if (!f) return;
    setBusy(true);
    onChange(await compressImage(f));
    setBusy(false);
  };
  const kb = file ? Math.max(1, Math.round(file.size / 1024)) : 0;
  return (
    <div className={`check upl ${file ? 'on' : ''}`}>
      <div className="row" style={{ width: '100%', gap: 10 }}>
        {preview ? <img src={preview} alt="" className="upl-thumb" /> : <div className="upl-thumb upl-empty"><FileUp size={18} /></div>}
        <div style={{ minWidth: 0, flex: 1 }}>
          <div className="sb">{label}</div>
          <div className="tiny muted ellipsis">{busy ? 'Processing photo…' : file ? `${file.name} · ${kb} KB` : 'No file selected'}</div>
        </div>
        {file && <button type="button" className="icon-btn" style={{ width: 32, height: 32 }} onClick={() => onChange(null)} aria-label="Remove"><X size={15} /></button>}
      </div>
      <div className="row" style={{ width: '100%', gap: 8 }}>
        <label className="btn ghost sm" style={{ flex: 1 }}>
          <Camera size={15} /> Camera
          <input type="file" accept={accept} capture="environment" hidden onChange={pick} />
        </label>
        <label className="btn ghost sm" style={{ flex: 1 }}>
          <ImageIcon size={15} /> Gallery
          <input type="file" accept={accept} hidden onChange={pick} />
        </label>
      </div>
    </div>
  );
}
