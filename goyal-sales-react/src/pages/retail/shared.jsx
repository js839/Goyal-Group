// Shared building blocks for the Retail / TVS screens (forms + detail pages).
import { CalendarDays, Car, ChevronRight, Hash, MessageCircle, Phone } from 'lucide-react';
import { jf } from '../../lib/hooks';
import { vod } from '../../lib/dart';
import { whatsAppURL } from '../../lib/functions';
import { Avatar, Card, Field, Input, Select, Toggle, inr } from '../../components/ui';

/** Renders an icon component passed as a prop. */
export const Ico = ({ as, ...p }) => { const C = as; return C ? <C {...p} /> : null; };

/* ---------- form helpers ---------- */
export const Sw = ({ label, value, onChange }) => (
  <Field label={label}><Toggle options={['No', 'Yes']} value={value === true ? 'Yes' : 'No'} onChange={(o) => onChange(o === 'Yes')} /></Field>
);
export const Clearable = ({ label, onClear, children }) => (
  <Field label={<span className="row between" style={{ width: '100%' }}>{label}<a className="link tiny" onClick={onClear}>Clear</a></span>}>{children}</Field>
);
export const Sec = ({ icon, title, children, cols = 'md-g2' }) => (
  <Card className="form-sec"><h4><Ico as={icon} size={16} />{title}</h4><div className={`grid ${cols}`}>{children}</div></Card>
);
export const Full = ({ children }) => <div style={{ gridColumn: '1/-1' }}>{children}</div>;
export const digits = (n) => (v) => v.replace(/[^0-9]/g, '').slice(0, n);
export const upper = (n, alnum) => (v) => (alnum ? v.replace(/[^a-zA-Z0-9]/g, '') : v).toUpperCase().slice(0, n);
export const maxLen = (n) => (v) => v.slice(0, n);

/** Text input bound to a controller map `t` with validation errors `E`. */
export function makeInput(t, setT, E) {
  return (k, label, props = {}) => (
    <Field label={label} required={props.required} error={E[k]}>
      <Input
        value={t[k] ?? ''} error={E[k]} readOnly={props.readOnly} placeholder={props.ph}
        inputMode={props.numeric ? 'numeric' : undefined}
        style={props.readOnly ? { background: 'var(--surface-2)' } : undefined}
        onChange={(e) => { let v = e.target.value; if (props.filter) v = props.filter(v); setT((x) => ({ ...x, [k]: v })); }}
        onFocus={props.onFocus} onBlur={props.onBlur}
      />
    </Field>
  );
}

/** Dropdown bound to a value map `d`. '' maps to null (FF dropdown unset). */
export function makeSelect(d, setD) {
  return (k, label, options, props = {}) => (
    <Field label={label} required={props.required}>
      <Select
        options={options || []} value={d[k] ?? ''} placeholder={props.ph || 'Select'}
        onChange={(e) => { const v = e.target.value === '' ? null : e.target.value; setD((x) => ({ ...x, [k]: v })); props.onPick?.(v); }}
      />
    </Field>
  );
}

/** Price summary row (values from GetOnRoadCall only, default '0'). */
export const PriceRow = ({ label, v, neg, show = true }) => (show ? (
  <div className="price-row"><span className="muted">{label}</span><span className={`num sb ${neg ? 'neg' : ''}`}>{neg ? '− ' : ''}{inr(v ?? '0')}</span></div>
) : null);
export const PriceTotal = ({ label, v, accent }) => (
  <div className="price-row total" style={accent ? { color: 'var(--brand-700)' } : undefined}><span>{label}</span><span className="num">{inr(v ?? '0')}</span></div>
);

/* ---------- detail helpers ---------- */
/** valueOrDefault<String>(getJsonField(body, '$.data.data[:].k')?.toString(), d) */
export const detailGetter = (body) => {
  const raw = (k) => jf(body, `$.data.data[:].${k}`);
  const g = (k, d = '-') => { const v = raw(k); return vod(v == null ? null : String(v), d); };
  return { raw, g };
};

/** Inert WHATSAPP / CALL tiles (original wires no action to them). */
export const InertTile = ({ icon, label, tone }) => (
  <Card className="tile" style={{ cursor: 'default' }}>
    <div className="ico" style={tone}><Ico as={icon} size={20} /></div><div className="t">{label}</div>
  </Card>
);
export const ActionTile = ({ icon, label, onClick, tone }) => (
  <Card hover className="tile" onClick={onClick}>
    <div className="ico" style={tone}><Ico as={icon} size={20} /></div><div className="t" style={{ whiteSpace: 'pre-line' }}>{label}</div>
  </Card>
);
export const WA_TONE = { background: '#E6F6F1', color: '#128C7E' };
export const GOLD_TONE = { background: 'var(--gold-100)', color: 'var(--gold-600)' };

/** Retail / booking list card. */
export function RecordCard({ name, initials, no, date, model, extra, mobile, onOpen, onNo, showContact }) {
  return (
    <Card hover className="list-item" onClick={onOpen}>
      {initials != null ? <div className="avatar">{initials}</div> : <Avatar name={name} />}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="b ellipsis">{name ?? '-'}</div>
        <div className="meta">
          {no != null && (
            <span className="sb" style={{ color: 'var(--brand-700)', cursor: onNo ? 'pointer' : undefined }}
              onClick={(e) => { if (onNo) { e.stopPropagation(); onNo(); } }}><Hash size={13} />{no}</span>
          )}
          {model != null && <span><Car size={13} />{model}</span>}
          {date != null && <span><CalendarDays size={13} />{date}</span>}
        </div>
        {extra}
      </div>
      {showContact ? (
        <div className="row" style={{ gap: 6 }} onClick={(e) => e.stopPropagation()}>
          <a className="icon-btn" href={`tel:${mobile}`} aria-label="Call"><Phone size={16} /></a>
          <a className="icon-btn" href={whatsAppURL(mobile)} target="_blank" rel="noreferrer" aria-label="WhatsApp" style={{ color: '#128C7E' }}><MessageCircle size={16} /></a>
        </div>
      ) : <ChevronRight size={18} className="muted" style={{ alignSelf: 'center' }} />}
    </Card>
  );
}
