// Port of pages/add_cancellation, pages/my_cancellations and pages/cacellation_details — same API calls & args.
import { useState } from 'react';
import { Ban, Car, FileText, MessageCircle, Phone, RefreshCw, Save, UserRound, XCircle } from 'lucide-react';
import { HyundaiBookingCall, HyundaiCancellationCall, HyundaiCancellationsCall, HyundaiRetailCall, HyundaiSaveCancellationCall } from '../../api/apiCalls';
import { useAppState } from '../../state/appState';
import { jf, useApi, useNav, useParams2, useSessionCheck } from '../../lib/hooks';
import { tryParseInt, vod } from '../../lib/dart';
import { Avatar, Button, Card, Empty, Field, Input, KV, Page, SearchBox, Select, SkeletonList, Textarea, TopBar, inr, useToast } from '../../components/ui';
import BrandLogo from '../../components/BrandLogo';
import { BookingCard, UserChip } from './BookingLists';
import { jsonText } from './bookingUtils';
import { whatsAppURL } from '../../lib/functions';

/* ====================================================================== */
/* AddCancellation                                                         */
/* ====================================================================== */

const READONLY_FIELDS = [
  // [key, label, record field, validator]
  ['bookingNo', 'Booking No', 'Booking_No', (v) => (!v ? 'Booking No is required' : null)],
  ['customerName', 'Customer Name', 'Customer_Name', (v) => (!v ? 'Customer Name is required' : null)],
  ['customerMobile', 'Customer Mobile No', 'Customer_Mobile_No', (v) => (!v ? 'Customer Mobile No is required' : v.length < 10 || v.length > 10 ? 'Enter Valid Mobile No' : null)],
  ['typeOfSale', 'Type Of Sale', 'Type_of_sale', (v) => (!v ? 'Type Of Sale is required' : null)],
  ['fuel', 'Fuel', 'Fuel_Type', (v) => (!v ? 'Fuel is required' : null)],
  ['model', 'Model', 'Model', (v) => (!v ? 'Model is required' : null)],
  ['variant', 'Variant', 'Variant', (v) => (!v ? 'Variant is required' : null)],
  ['bookingAmount', 'Booking Amount', 'Booking_Amount', (v) => (!v ? 'Booking Amount is required' : null)],
];

function CancellationForm({ bk, rt }) {
  const s = useAppState();
  const go = useNav();
  const toast = useToast();
  const isTVS = s.brand === 'TVS';
  // Prefill: non-TVS → HyundaiBookingCall record; TVS → HyundaiRetailCall record (nulls → '').
  const [vals] = useState(() => {
    const o = {};
    for (const [key, , field] of READONLY_FIELDS) {
      const path = `$.data.data[:].${field}`;
      o[key] = jsonText(jf(isTVS ? rt : bk, path), '');
    }
    return o;
  });
  const [reason, setReason] = useState(null);
  const [remark, setRemark] = useState('');
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const save = async () => {
    // validate form
    const e = {};
    for (const [key, , , fn] of READONLY_FIELDS) { const m = fn(vals[key]); if (m) e[key] = m; }
    if (!remark) e.remark = 'Remark is required';
    setErrors(e);
    if (Object.keys(e).length) return;
    if (reason == null) { toast('Kindly select cancellation reason.', 'error'); return; }
    setSaving(true);
    const r = await HyundaiSaveCancellationCall.call({
      location: s.Location, cluster: s.Cluster, userEmailId: s.EmailID, scName: s.Username, scMobileNo: s.MobileNo,
      typeOfSale: vals.typeOfSale, customerName: vals.customerName, customerMobileNo: vals.customerMobile, fuel: vals.fuel, model: vals.model,
      variant: vals.variant, bookingNo: vals.bookingNo, remark, cancellationReason: reason, bookingAmount: tryParseInt(vals.bookingAmount),
      brand: s.brand, userRole: s.Role,
    });
    setSaving(false);
    if (jf(r.jsonBody, '$.success')) go('/myCancellations', {}, { replace: true });
    else toast(String(jf(r.jsonBody, '$.data.msg') ?? ''), 'error');
  };

  return (
    <div className="grid lg-split">
      <div className="stack">
        <Card className="form-sec">
          <h4><FileText size={16} />Booking details</h4>
          <div className="grid md-g2">
            {READONLY_FIELDS.map(([key, label]) => (
              <Field key={key} label={label} required error={errors[key]}>
                <Input readOnly value={vals[key]} error={errors[key]} />
              </Field>
            ))}
          </div>
        </Card>
      </div>
      <div className="stack">
        <Card className="form-sec">
          <h4><Ban size={16} />Cancellation</h4>
          <div className="stack">
            <Field label="Reason" required>
              <Select options={s.CancellationReason || []} placeholder="Select Reason..." value={reason ?? ''} onChange={(e) => setReason(e.target.value === '' ? null : e.target.value)} />
            </Field>
            <Field label="Remark" required error={errors.remark}>
              <Textarea rows={4} value={remark} onChange={(e) => setRemark(e.target.value)} placeholder="Remark" />
            </Field>
            <Button block icon={Save} loading={saving} onClick={save} variant="danger">Save Cancellation</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

/** /addCancellation — waits on HyundaiBookingCall, then the form waits on HyundaiRetailCall. */
export function AddCancellation() {
  const s = useAppState();
  const p = useParams2();
  const bookingid = p.int('bookingid');
  const bk = useApi(() => HyundaiBookingCall.call({ userEmailId: s.EmailID, bookingid, brand: s.brand, userRole: s.Role }), [bookingid]);
  const rt = useApi(() => HyundaiRetailCall.call({ brand: s.brand, userEmailId: s.EmailID, userRole: s.Role, userId: s.UserID }), [], { enabled: !bk.loading });
  const loading = bk.loading || rt.loading || !rt.res;
  return (
    <>
      <TopBar back title="Make it Cancel" sub="Cancel this booking" right={<BrandLogo />} />
      <Page>
        {loading ? <SkeletonList n={4} /> : <CancellationForm bk={bk.body} rt={rt.body} />}
      </Page>
    </>
  );
}

/* ====================================================================== */
/* MyCancellations                                                         */
/* ====================================================================== */

/** /myCancellations — HyundaiCancellationsCall, cached (only refetched on refresh). */
export function MyCancellations() {
  const s = useAppState();
  const go = useNav();
  const [search, setSearch] = useState('');
  const [q, setQ] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);
  useSessionCheck();
  const { body, loading } = useApi(() => HyundaiCancellationsCall.call({
    userEmailId: s.EmailID, userRole: s.Role, search: q, brand: s.brand, userId: s.UserID,
  }), [q, refreshKey]);
  const refresh = () => setRefreshKey((k) => k + 1);
  const list = jf(body, '$.data.data', true) || [];
  return (
    <>
      <TopBar back title="My Cancellations" sub="Manage and track your sales opportunities" right={<UserChip />} />
      <Page>
        <div className="row">
          <SearchBox value={search} onChange={setSearch} onSubmit={() => { setQ(search); refresh(); }} placeholder="Search cancellation..." />
          <button className="icon-btn" style={{ height: 46, width: 46 }} onClick={refresh} aria-label="Refresh"><RefreshCw size={18} /></button>
        </div>
        <div className="sec-title"><h3>Recent Cancellation</h3>{!loading && <span className="small muted">{list.length}</span>}</div>
        <div className="stack">
          {loading ? <SkeletonList /> : list.length === 0 ? <Empty title="No cancellations found" icon={XCircle} /> : list.map((it, i) => (
            <BookingCard key={i} name={it.CustomerName} model={it.Model} bookingNo={it.BookingNo} date={it.Entry_Date} mobile={it.CustomerMobileNo}
              whatsapp={false} onOpen={() => go('/cacellationDetails', { cancellationid: it.bc_id })} />
          ))}
        </div>
      </Page>
    </>
  );
}

/* ====================================================================== */
/* CacellationDetails                                                      */
/* ====================================================================== */

/** /cacellationDetails — HyundaiCancellationCall. */
export function CancellationDetails() {
  const s = useAppState();
  const p = useParams2();
  const cancellationid = p.int('cancellationid');
  const { body, loading } = useApi(() => HyundaiCancellationCall.call({
    userEmailId: s.EmailID, userRole: s.Role, cancellationid, brand: s.brand,
  }), [cancellationid]);
  const raw = (k) => jf(body, `$.data.data[:].${k}`);
  const g = (k) => { const v = raw(k); return vod(v == null ? null : String(v), '-'); };
  // CustomerMobileNo ?? Customer_Mobile_No (original read only Customer_Mobile_No).
  const mobile = jsonText(raw('CustomerMobileNo') ?? HyundaiCancellationCall.customerMobile(body), '');

  if (loading) return (<><TopBar back title="Cancellation Details" right={<BrandLogo />} /><Page><SkeletonList n={4} /></Page></>);

  return (
    <>
      <TopBar back title="Cancellation Details" sub={raw('BookingNo') != null ? `#${g('BookingNo')}` : undefined} right={<BrandLogo />} />
      <Page>
        <div className="grid lg-split">
          <div className="stack">
            <div className="hero">
              <div className="row" style={{ gap: 14, position: 'relative', zIndex: 1 }}>
                <Avatar name={raw('CustomerName')} lg />
                <div style={{ minWidth: 0 }}>
                  <div className="eyebrow">Cancelled booking · {g('Entry_Date')}</div>
                  <h2 className="ellipsis">{g('CustomerName')}</h2>
                  <div style={{ color: '#B5D6DC' }} className="small">{g('CustomerMobileNo')}</div>
                </div>
              </div>
              <div className="row wrap mt16" style={{ position: 'relative', zIndex: 1, gap: 8 }}>
                <span className="badge" style={{ background: 'rgba(255,255,255,.12)', color: '#fff' }}><Car size={12} /> {g('Model')} {raw('Variant') != null ? g('Variant') : ''}</span>
                <span className="badge danger">Cancelled</span>
              </div>
            </div>

            <div className="grid g2">
              <Card hover className="tile" onClick={() => window.open(whatsAppURL(mobile), '_blank')}>
                <div className="ico" style={{ background: '#E6F6F1', color: '#128C7E' }}><MessageCircle size={20} /></div><div className="t">WHATSAPP</div>
              </Card>
              <Card hover className="tile" onClick={() => window.open(`tel:${mobile}`)}>
                <div className="ico"><Phone size={20} /></div><div className="t">CALL</div>
              </Card>
            </div>

            <Card className="form-sec">
              <h4><UserRound size={16} />Booking</h4>
              <KV two items={[
                ['Booking No', g('BookingNo')], ['Entry Date', g('Entry_Date')], ['Customer Name', g('CustomerName')], ['Customer Mobile No', g('CustomerMobileNo')],
                ['Fuel', g('FuelType')], ['Model', g('Model')], ['Variant', g('Variant')], ['Color', g('Color')], ['Booking Amount', inr(g('BookingAmount'))],
              ]} />
            </Card>
          </div>
          <div className="stack">
            <Card className="form-sec">
              <h4><Ban size={16} />Cancellation</h4>
              <Field label="Cancellation Reason"><Textarea readOnly rows={2} value={jsonText(raw('CancellationReason'))} /></Field>
              <div style={{ height: 12 }} />
              <Field label="Remarks"><Textarea readOnly rows={4} value={jsonText(raw('Remark'))} /></Field>
            </Card>
          </div>
        </div>
      </Page>
    </>
  );
}
