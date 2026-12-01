// Ports of extra/test_drive_book, todays_test_drive, test_drive_detail — spec core_dashboard.md §20–22 (with bug fixes).
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarClock, Car, List, MapPin, MessageCircle, Phone, RefreshCw } from 'lucide-react';
import { HyundaiLeadCall, HyundaiSaveTestDriveCall, HyundaiTestDriveCall, HyundaiTestDrivesCall, LocationListCall } from '../../api/apiCalls';
import { getJsonField } from '../../api/apiManager';
import { useAppState } from '../../state/appState';
import { jf, useApi, useNav, useParams2 } from '../../lib/hooks';
import { getInitials, uniquetdid, whatsAppURL } from '../../lib/functions';
import { dartDateToString, fromDateInput, toDateInput } from '../../lib/dart';
import { Button, Card, Empty, Field, Input, KV, Page, SearchBox, Select, SkeletonList, Textarea, Toggle, TopBar, useToast } from '../../components/ui';
import { tdFormat, tsFormat, vd } from './coreLogic';

/* ---------------- TestDriveBook ---------------- */
export function TestDriveBook() {
  const s = useAppState();
  const p = useParams2();
  const nav = useNavigate();
  const toast = useToast();
  const leadid = p.int('leadid');
  const [leadNo, setLeadNo] = useState(p.str('leadno') ?? '');
  const [tdId, setTdId] = useState(() => uniquetdid('TD-'));
  const [timestamp, setTimestamp] = useState(() => tsFormat(new Date()));
  const [customer, setCustomer] = useState(null);
  const [salesLoc, setSalesLoc] = useState(null);
  const [model, setModel] = useState('');
  const [datePicked, setDatePicked] = useState(null);
  const [locationValue, setLocationValue] = useState(null);
  const [homeaddress, setHome] = useState('');
  const [remarks, setRemarks] = useState('');
  const [busy, setBusy] = useState(false);

  // BUG FIX: original passed the lead *number* as leadid; now the lead id param is sent.
  const lead = useApi(() => HyundaiLeadCall.call({ leadId: leadid == null ? '' : String(leadid), brand: s.brand, userEmailId: s.EmailID, userRole: s.Role, userId: s.UserID }), [leadid]);
  const locs = useApi(() => LocationListCall.call({ brand: s.brand, userEmailId: s.EmailID, userRole: s.Role, userId: s.UserID }), [s.brand]);
  const locOptions = (jf(locs.body, '$.data.data[:].value', true) || []).filter((x) => x != null).map(String);

  // Customer name initial value = lead's customer name (first match), else the customername param.
  useEffect(() => {
    if (customer == null && lead.body) setCustomer(HyundaiLeadCall.customerName(lead.body) ?? p.str('customername') ?? '');
  }, [lead.body]); // eslint-disable-line react-hooks/exhaustive-deps

  const submit = async () => {
    setBusy(true);
    const r = await HyundaiSaveTestDriveCall.call({
      location: salesLoc, customerName: customer ?? '', model, homeAddress: homeaddress, tdNo: tdId, leadNo,
      scEmailId: s.EmailID, testDriveDate: datePicked ? dartDateToString(datePicked) : null, tdLocation: locationValue,
      remarks, brand: s.brand, userRole: s.Role,
      userId: s.UserID, // BUG FIX: original did not pass userId
    });
    setBusy(false);
    if (HyundaiSaveTestDriveCall.status(r?.jsonBody ?? '')) nav('/todaysTestDrive', { replace: true });
    else toast(vd(getJsonField(r?.jsonBody ?? '', '$.msg'), 'Something went wrong'), 'error');
  };

  return (
    <>
      <TopBar title="Book Test Drive" back />
      <Page>
        <div style={{ maxWidth: 820 }}>
          <Card className="form-sec">
            <h4><CalendarClock size={15} /> Test Drive</h4>
            <div className="grid md-g3">
              <Field label="Timestamp"><Input value={timestamp} onChange={(e) => setTimestamp(e.target.value)} /></Field>
              <Field label="Lead No"><Input value={leadNo} onChange={(e) => setLeadNo(e.target.value)} /></Field>
              <Field label="TD ID"><Input value={tdId} onChange={(e) => setTdId(e.target.value)} /></Field>
            </div>
            <div className="grid md-g2 mt16">
              <Field label="Customer name"><Input value={customer ?? ''} onChange={(e) => setCustomer(e.target.value)} /></Field>
              <Field label="Sales Location"><Select placeholder="Select Location..." options={locOptions} value={salesLoc ?? ''} onChange={(e) => setSalesLoc(e.target.value || null)} /></Field>
              <Field label="Model"><Input value={model} onChange={(e) => setModel(e.target.value)} /></Field>
              <Field label="Test Drive Date & Time" hint={datePicked ? tdFormat(datePicked) : undefined}>
                <Input type="date" min={toDateInput(new Date())} max="2050-01-01" value={toDateInput(datePicked)} onChange={(e) => setDatePicked(fromDateInput(e.target.value))} />
              </Field>
            </div>
            <div className="mt16"><Field label="Test Drive Location" required><Toggle options={['Showroom', 'Home']} value={locationValue} onChange={setLocationValue} /></Field></div>
            {locationValue === 'Home' && <div className="mt16"><Field label="Home Address"><Textarea value={homeaddress} onChange={(e) => setHome(e.target.value)} /></Field></div>}
            <div className="mt16"><Field label="Remarks"><Textarea value={remarks} onChange={(e) => setRemarks(e.target.value)} /></Field></div>
          </Card>
          <div className="sticky-actions"><Button block loading={busy} onClick={submit}>Submit</Button></div>
        </div>
      </Page>
    </>
  );
}

/* ---------------- TodaysTestDrive ---------------- */
export function TodaysTestDrive() {
  const s = useAppState();
  const go = useNav();
  const [search, setSearch] = useState('');
  const [q, setQ] = useState('');
  const { body, loading, reload } = useApi(() => HyundaiTestDrivesCall.call({ userEmailId: s.EmailID, userRole: s.Role, brand: s.brand }), [s.EmailID, s.Role, s.brand]);
  const all = jf(body, '$.data.data', true) || [];
  // BUG FIX: search was not wired in the original. The API has no search arg, so submitting refetches
  // and the list is filtered by TD no / customer / model.
  const needle = q.trim().toLowerCase();
  const rows = all.filter((it) => !needle || ['$.td_no', '$.model', '$.leads.l_customer_name', '$.leads.l_customer_mobile_no']
    .some((k) => String(getJsonField(it, k) ?? '').toLowerCase().includes(needle)));
  // BUG FIX: the count was never bound in the original.
  const total = needle ? rows.length : vd(jf(body, '$.data.total_records'), String(all.length));

  return (
    <>
      <TopBar title="Today's Test Drive" back right={<button className="icon-btn" onClick={reload} aria-label="Refresh"><RefreshCw size={17} /></button>} />
      <Page>
        <div className="row between wrap" style={{ gap: 12, marginBottom: 14 }}>
          <div><div className="b" style={{ fontSize: 17 }}>My Test Drives</div><div className="small muted">Manage your test drives</div></div>
        </div>
        <SearchBox value={search} onChange={setSearch} placeholder="Search Test Drives..." onSubmit={() => { setQ(search); reload(); }} />
        <div className="sec-title"><h3>Total Test Drives ({total})</h3></div>
        <div className="stack">
          {loading && !body ? <SkeletonList n={4} /> : rows.length === 0 ? <Empty title="No test drives" /> : rows.map((it, i) => {
            const name = getJsonField(it, '$.leads.l_customer_name');
            const mobile = getJsonField(it, '$.leads.l_customer_mobile_no');
            return (
              // BUG FIX: original opened TestDriveDetail with a hard-coded tdid 0; now the item's id.
              <Card key={i} hover className="list-item" onClick={() => go('/testDriveDetail', { tdid: getJsonField(it, '$.id') ?? 0 })}>
                {/* BUG FIX: initials came from the whole list's names; now from this item's customer. */}
                <div className="avatar">{getInitials(name == null ? '' : String(name)) || '##'}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="b ellipsis">{vd(name, '-')}</div>
                  <div className="meta">
                    <span className="sb" style={{ color: 'var(--brand-700)' }}>{vd(getJsonField(it, '$.td_no'), '-')}</span>
                    <span><Car size={13} />{vd(getJsonField(it, '$.model'), '-')}</span>
                    <span><CalendarClock size={13} />{vd(getJsonField(it, '$.test_drive_on'), '-')}</span>
                  </div>
                </div>
                <div className="row" style={{ gap: 6 }} onClick={(e) => e.stopPropagation()}>
                  {mobile != null && <a className="icon-btn" href={`tel:${mobile}`} aria-label="Call"><Phone size={16} /></a>}
                  {mobile != null && <a className="icon-btn" href={whatsAppURL(mobile)} target="_blank" rel="noreferrer" aria-label="WhatsApp" style={{ color: '#128C7E' }}><MessageCircle size={16} /></a>}
                  <button className="icon-btn" aria-label="Details" onClick={() => go('/testDriveDetail', { tdid: getJsonField(it, '$.id') ?? 0 })}><List size={16} /></button>
                </div>
              </Card>
            );
          })}
        </div>
      </Page>
    </>
  );
}

/* ---------------- TestDriveDetail ---------------- */
function deepFind(node, key) {
  if (node == null || typeof node !== 'object') return undefined;
  if (!Array.isArray(node) && key in node) return node[key];
  for (const v of Object.values(node)) { const r = deepFind(v, key); if (r !== undefined) return r; }
  return undefined;
}
export function TestDriveDetail() {
  const s = useAppState();
  const p = useParams2();
  const tdid = p.int('tdid');
  const { body, loading } = useApi(() => HyundaiTestDriveCall.call({ userEmailId: s.EmailID, userRole: s.Role, tdid: String(tdid), brand: s.brand }), [tdid]);
  const first = (jf(body, '$.data.data', true) || [])[0];
  const f = (k) => vd(getJsonField(first, `$.${k}`), '-');
  return (
    <>
      <TopBar title="Test Drive Details" back={s.Istimerrunning ? undefined : true} />
      <Page>
        {loading && !body ? <SkeletonList n={2} /> : (
          <div style={{ maxWidth: 720 }}>
            <section className="hero" style={{ padding: 20 }}>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div className="eyebrow">{f('td_no')}</div>
                <h2 style={{ margin: '4px 0' }}>{vd(deepFind(first, 'l_customer_name'), '-')}</h2>
                <div className="row wrap" style={{ gap: 8 }}>
                  <span className="hero-pill"><Car size={12} /> {f('model')}</span>
                  <span className="hero-pill"><MapPin size={12} /> {f('sales_location')}</span>
                </div>
              </div>
            </section>
            <Card pad className="mt16">
              <KV items={[
                ['Lead No', f('l_no')], ['TD ID', f('td_no')], ['TimeStamp', vd(getJsonField(first, '$.created_at'), '-')],
                ['SC Location', f('sales_location')], ['Customer Name', vd(deepFind(first, 'l_customer_name'), '-')],
                ['Test Drive Date & Time', f('test_drive_on')], ['Home Address', f('home_address')], ['Model', f('model')], ['Remarks', f('remarks')],
              ]} />
            </Card>
          </div>
        )}
      </Page>
    </>
  );
}
