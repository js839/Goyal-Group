// Ports of pages/add_new_leads, add_follow_up, followupresponses, filter — validation, messages, API args unchanged.
import { useState } from 'react';
import { RotateCcw, Save, UserRound, Car, Settings2, ClipboardList } from 'lucide-react';
import { FuelListCall, HyundaiSaveLeadCall, HyundaiSaveLeadResponseCall, ModelListCall, VariantListCall } from '../../api/apiCalls';
import { useAppState } from '../../state/appState';
import { dmy, jf, useApi, useNav, useParams2 } from '../../lib/hooks';
import { Button, Card, Chips, Field, Input, KV, Page, Select, Textarea, Toggle, TopBar, useDialog, useToast } from '../../components/ui';
import BrandLogo from '../../components/BrandLogo';

const Switch = ({ label, value, onChange }) => (
  <Field label={label}><Toggle options={['No', 'Yes']} value={value ? 'Yes' : 'No'} onChange={(o) => onChange(o === 'Yes')} /></Field>
);

/* ===================== AddNewLeads ===================== */
export function AddNewLeads() {
  const s = useAppState();
  const go = useNav();
  const toast = useToast();
  const dlg = useDialog();
  const [f, setF] = useState({ name: '', mobileno: '', emailid: '', remark: '' });
  const [errors, setErrors] = useState({});
  const [source, setSource] = useState(null);
  const [nature, setNature] = useState(null);
  const [typeOfSale, setTypeOfSale] = useState(s.brand === 'TVS' ? 'Civil' : '');
  const [fuel, setFuel] = useState(s.brand === 'TVS' ? 'Petrol' : '');
  const [model, setModel] = useState(null);
  const [variant, setVariant] = useState(null);
  const [exchangeReq, setExchangeReq] = useState(false);
  const [financeReq, setFinanceReq] = useState(false);
  const [saving, setSaving] = useState(false);

  const fuels = useApi(() => FuelListCall.call({ typeOfSale, brand: s.brand }), [typeOfSale], { enabled: !!typeOfSale });
  const models = useApi(() => ModelListCall.call({ typeOfSale, fuel, brand: s.brand }), [typeOfSale, fuel], { enabled: !!fuel });
  const variants = useApi(() => VariantListCall.call({ typeOfSale, fuel, model, brand: s.brand }), [typeOfSale, fuel, model], { enabled: !!model });

  const set = (k) => (e) => setF((x) => ({ ...x, [k]: k === 'mobileno' ? e.target.value.replace(/[^0-9]/g, '').slice(0, 10) : e.target.value }));
  const validate = () => {
    const e = {};
    if (!f.name) e.name = 'Customer Name is required';
    if (!f.mobileno) e.mobileno = 'Customer Mobile No is required';
    else if (f.mobileno.length !== 10) e.mobileno = 'Enter Valid Mobile No';
    if (!f.emailid) e.emailid = 'Customer Email ID is required';
    if (!f.remark) e.remark = 'Remark is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const save = async () => {
    if (!validate()) return;
    if (source == null) return dlg.alert('Error', 'Kindly select source.');
    if (nature == null) return dlg.alert('Error', 'Kindly select nature.');
    if (typeOfSale == null) return dlg.alert('Error', 'Kindly select sales type.');
    if (fuel == null) return toast('Kindly select fuel.', 'error');
    if (model == null) return toast('Kindly select model.', 'error');
    if (variant == null) return toast('Kindly select variant.', 'error');
    setSaving(true);
    const r = await HyundaiSaveLeadCall.call({
      location: s.Location, cluster: s.Cluster, userEmailId: s.EmailID, scName: s.Username, scMobileNo: s.MobileNo,
      typeOfSale, source, customerName: f.name, customerMobileNo: f.mobileno, customerEmailId: f.emailid, fuel, model, variant,
      remark: f.remark, nature, vehicleexchange: exchangeReq, financerequired: financeReq, brand: s.brand,
    });
    setSaving(false);
    if (HyundaiSaveLeadCall.status(r.jsonBody)) go('/leadDetail', { leadid: jf(r.jsonBody, '$.data.lead_id') }, { replace: true });
    else toast(String(jf(r.jsonBody, '$.data.msg') ?? ''), 'error');
  };

  return (
    <>
      <TopBar back title="Add New Lead" sub="Capture a new sales opportunity" right={<BrandLogo />} />
      <Page>
        <div className="grid lg-split">
          <div className="stack">
            <Card className="form-sec">
              <h4><UserRound size={16} /> Customer</h4>
              <div className="grid md-g2">
                <Field label="Customer Name" required error={errors.name}><Input value={f.name} onChange={set('name')} error={errors.name} placeholder="Full name" /></Field>
                <Field label="Customer Mobile No" required error={errors.mobileno}><Input inputMode="numeric" value={f.mobileno} onChange={set('mobileno')} error={errors.mobileno} placeholder="10-digit mobile" /></Field>
                <Field label="Customer Email ID" required error={errors.emailid}><Input type="email" value={f.emailid} onChange={set('emailid')} error={errors.emailid} placeholder="name@email.com" /></Field>
                <Field label="Source" required><Select placeholder="Select Source.." options={s.Source} value={source ?? ''} onChange={(e) => setSource(e.target.value || null)} /></Field>
              </div>
              <div className="mt16"><Field label="Lead Nature" required>
                <Chips items={['Hot', 'Cold', 'Moderate']} value={nature} onChange={setNature} />
              </Field></div>
            </Card>
            <Card className="form-sec">
              <h4><Car size={16} /> Vehicle interest</h4>
              <div className="grid md-g2">
                <Field label="Type of Sale" required><Select placeholder="Select Type of Sale" options={['Civil', 'CSD', 'Commercial']} value={typeOfSale ?? ''} onChange={(e) => setTypeOfSale(e.target.value)} /></Field>
                {typeOfSale != null && typeOfSale !== '' && (
                  <Field label="Fuel Type" required><Select placeholder={fuels.loading ? 'Loading…' : 'Select Fuel Type'} options={FuelListCall.fuel(fuels.body) || []} value={fuel ?? ''} onChange={(e) => setFuel(e.target.value)} /></Field>
                )}
                {fuel != null && fuel !== '' && (
                  <Field label="Model" required><Select placeholder={models.loading ? 'Loading…' : 'Select Model'} options={ModelListCall.models(models.body) || []} value={model ?? ''} onChange={(e) => setModel(e.target.value || null)} /></Field>
                )}
                {model != null && model !== '' && (
                  <Field label="Variant" required><Select placeholder={variants.loading ? 'Loading…' : 'Select Variant'} options={VariantListCall.variants(variants.body) || []} value={variant ?? ''} onChange={(e) => setVariant(e.target.value || null)} /></Field>
                )}
              </div>
            </Card>
          </div>
          <div className="stack">
            <Card className="form-sec">
              <h4><Settings2 size={16} /> Requirements</h4>
              <div className="stack">
                <Switch label="Exchange Required" value={exchangeReq} onChange={setExchangeReq} />
                <Switch label="Finance Required" value={financeReq} onChange={setFinanceReq} />
                <Field label="Remark" required error={errors.remark}><Textarea value={f.remark} onChange={set('remark')} placeholder="Notes about the customer" /></Field>
              </div>
            </Card>
            <Button block icon={Save} loading={saving} onClick={save}>Save</Button>
          </div>
        </div>
      </Page>
    </>
  );
}

/* ===================== AddFollowUp ===================== */
export function AddFollowUp() {
  const s = useAppState();
  const p = useParams2();
  const go = useNav();
  const toast = useToast();
  const dlg = useDialog();
  const leadno = p.str('leadno');
  const [status, setStatus] = useState(null);
  const [nextFollowUp, setNextFollowUp] = useState(null);
  const [category, setCategory] = useState(null);
  const [remark, setRemark] = useState('');
  const [saving, setSaving] = useState(false);
  const today = new Date().toISOString().slice(0, 10);

  const remarkErr = !remark ? 'Remark is required' : null; // autovalidate: always
  const save = async () => {
    if (!leadno || remarkErr) return;
    if (status == null) return dlg.alert('Error', 'Kindly Select Status.');
    if (category == null) return dlg.alert('Error', 'Kindly Select Category.');
    const args = { leadNo: leadno, status, nextFollowUp: dmy(nextFollowUp), remark, category, userEmailId: s.EmailID, scName: s.Username, brand: s.brand, userRole: s.Role };
    if (status === 'Next Follow Up' && nextFollowUp != null) {
      setSaving(true); const r = await HyundaiSaveLeadResponseCall.call(args); setSaving(false);
      if (HyundaiSaveLeadResponseCall.status(r.jsonBody)) go('/leads', { leadtype: 'Pending', pending: true }, { replace: true });
      else toast(String(jf(r.jsonBody, '$.data.msg') ?? ''), 'error');
    } else if (status === 'Lost' && nextFollowUp == null) {
      setSaving(true); const r = await HyundaiSaveLeadResponseCall.call(args); setSaving(false);
      if (HyundaiSaveLeadResponseCall.status(r.jsonBody)) go('/leads', { leadtype: 'Pending' }, { replace: true });
      else toast(String(jf(r.jsonBody, '$.data.msg') ?? ''), 'error');
    } else toast('Kindly select next follow up date.', 'error'); // only reachable now when date missing
  };

  return (
    <>
      <TopBar back title="Add Follow Up" sub={leadno ? `Lead #${leadno}` : ''} right={<BrandLogo />} />
      <Page>
        <Card className="form-sec" style={{ maxWidth: 640 }}>
          <h4><ClipboardList size={16} /> Follow-up response</h4>
          <div className="stack">
            <Field label="Lead No" error={!leadno ? 'Lead No Required' : null}><Input value={leadno ?? ''} readOnly style={{ background: 'var(--surface-2)' }} /></Field>
            <Field label="Status" required><Toggle options={['Lost', 'Next Follow Up']} value={status} onChange={(v) => { setStatus(v); if (v === 'Lost') setNextFollowUp(null); /* fixed: stale date blocked save */ }} /></Field>
            {status === 'Next Follow Up' && (
              <Field label="Next Follow Up" hint={nextFollowUp ? `Selected: ${dmy(nextFollowUp)}` : undefined}>
                <Input type="date" min={today} max="2050-01-01" value={nextFollowUp ? nextFollowUp.toISOString().slice(0, 10) : ''}
                  onChange={(e) => setNextFollowUp(e.target.value ? new Date(e.target.value + 'T00:00:00') : new Date(new Date().toDateString()))} />
              </Field>
            )}
            <Field label="Category" required><Select placeholder="Select Category" options={s.FollowUpCategory} value={category ?? ''} onChange={(e) => setCategory(e.target.value || null)} /></Field>
            <Field label="Remark" required error={remarkErr}><Textarea value={remark} onChange={(e) => setRemark(e.target.value)} /></Field>
            <Button block icon={Save} loading={saving} onClick={save}>Save</Button>
          </div>
        </Card>
      </Page>
    </>
  );
}

/* ===================== Followupresponses ===================== */
export function Followupresponses() {
  const p = useParams2();
  return (
    <>
      <TopBar back title="Follow Up Responses" right={<BrandLogo />} />
      <Page>
        <Card pad style={{ maxWidth: 640 }}>
          <KV items={[['Lead No', p.str('leadno') ?? '-'], ['Status', p.str('status') ?? '-'], ['Next Follow Up', p.str('nextfollowup') ?? '-'], ['Category', p.str('category') ?? '-']]} />
          <div className="field mt12"><label>Remarks</label><div className="textarea" style={{ whiteSpace: 'pre-wrap', minHeight: 80 }}>{p.str('remark') ?? '-'}</div></div>
        </Card>
      </Page>
    </>
  );
}

/* ===================== Filter ===================== */
export function Filter() {
  const s = useAppState();
  const p = useParams2();
  const go = useNav();
  const filtertype = p.str('filtertype');
  const [nature, setNature] = useState(null);
  const [live, setLive] = useState(null);
  const [status, setStatus] = useState(null);
  const [bkstatus, setBkstatus] = useState(null);
  const [from, setFrom] = useState(null);
  const [to, setTo] = useState(null);
  const [leadNo, setLeadNo] = useState('');
  const [bookingNo, setBookingNo] = useState('');
  const [source, setSource] = useState(null);
  const [model, setModel] = useState(null);
  const models = useApi(() => ModelListCall.call({ brand: s.brand }), []);
  const today = new Date().toISOString().slice(0, 10);

  const back = () => {
    if (filtertype === 'Lead') go('/myLeads', { type: '' }, { replace: true });
    else if (filtertype === 'Booking') go('/myBookings', { filtertype: 'Booking' });
    else if (filtertype === 'Retail') go('/myRetail');
    else go('/myCancellations');
  };
  const clearAll = () => { setNature(null); setStatus(null); setBkstatus(null); setLive(null); setLeadNo(''); setBookingNo(''); setModel(null); setSource(null); };
  const submit = () => {
    if (filtertype === 'Lead') go('/myLeads', { leadno: leadNo, model, source, nature, startdt: from, enddt: to, status, hasfilters: true }, { replace: true }); // fixed: lead no now sent
    else if (filtertype === 'Booking') go('/myBookings', { filtertype: 'Booking', bookingno: bookingNo, model, status: live, bkstatus, startdt: from, enddt: to, hasfilter: true });
    else if (filtertype === 'Retail') go('/myRetail');
    else go('/myCancellations');
  };
  const dateIn = (v, setV) => <Input type="date" max={today} min="1900-01-01" value={v ? v.toISOString().slice(0, 10) : ''} onChange={(e) => setV(e.target.value ? new Date(e.target.value + 'T00:00:00') : new Date(new Date().toDateString()))} />;

  return (
    <>
      <TopBar back={back} title="Filter Data" sub={`Filter · ${filtertype ?? 'TYPE'}`} right={<Button size="sm" variant="ghost" icon={RotateCcw} onClick={clearAll}>Clear All</Button>} />
      <Page>
        <Card className="form-sec" style={{ maxWidth: 720 }}>
          <div className="stack" style={{ gap: 18 }}>
            {filtertype === 'Lead' && <Field label="Lead Nature"><Chips items={['Hot', 'Moderate', 'Cold']} value={nature} onChange={setNature} /></Field>}
            {filtertype === 'Booking' && <Field label="Booking"><Chips items={['Live', 'InActive']} value={live} onChange={setLive} /></Field>}
            <div className="grid g2">
              <Field label="From Date">{dateIn(from, setFrom)}</Field>
              <Field label="To Date">{dateIn(to, setTo)}</Field>
            </div>
            {filtertype === 'Lead' && <Field label="Lead Number"><Input value={leadNo} onChange={(e) => setLeadNo(e.target.value)} placeholder="Enter lead number" /></Field>}
            {filtertype === 'Booking' && <Field label="Booking Number"><Input value={bookingNo} onChange={(e) => setBookingNo(e.target.value)} placeholder="Enter Booking number" /></Field>}
            <div className="grid md-g2">
              {filtertype === 'Lead' && <Field label="Source"><Select placeholder="Select source" options={s.Source} value={source ?? ''} onChange={(e) => setSource(e.target.value || null)} /></Field>}
              <Field label="Product Model"><Select placeholder={models.loading ? 'Loading…' : 'Select Model'} options={ModelListCall.models(models.body) || []} value={model ?? ''} onChange={(e) => setModel(e.target.value || null)} /></Field>
            </div>
            {filtertype === 'Lead' && <Field label="Lead Status"><Chips items={['Pending', 'Lost Request', 'Active']} value={status} onChange={setStatus} /></Field>}
            {filtertype === 'Booking' && <Field label="Booking Status"><Chips items={['Approval Pending', 'Chassis Alloted', 'Cancel Pending']} value={bkstatus} onChange={setBkstatus} /></Field>}
            <Button block onClick={submit}>Submit</Button>
          </div>
        </Card>
      </Page>
    </>
  );
}
