// Port of pages/t_v_s_booking (mode 'booking'), t_v_s_retail ('retail'), t_v_s_edit ('edit').
// Same endpoints, fields, visibility rules, validation messages and navigation. Original bugs FIXED here:
//  - Entry Date: labelled "Entry Date" (was "Lead No"), format d-M-y (was d-m-y = minutes); Edit keeps the record's Entry_Date.
//  - prefill: null values prefill as '' (not "null"); Edit keeps the fetched File Charges ('2000' only when empty).
//  - Edit: Discount Amount field -> discountAmount and Gift Card Amount -> exchangeVehicleAmount (Exchange_Amount, the
//    key Gift Card is prefilled from); price block uses the Discount Amount field (was Gift Card).
//  - Edit: dropped the 2nd HyundaiBookingCall without bookingid (returned an unrelated record); on load failure goes
//    to MyBookingsTVS (was Hyundai MyBookings).
//  - Retail: Finance Bank options = MasterList preferred banks (was the State list); ChassisListCall gets
//    userRole = Role + userId (was UserID as role); Engine No refreshes when the chassis changes (was set once);
//    missing chassis shows a message (was a silent stop).
import { useEffect, useMemo, useState } from 'react';
import { BadgeIndianRupee, Car, Landmark, Save, ShieldCheck, UserRound } from 'lucide-react';
import {
  ChassisListCall, ColorListCall, EngineNoCall, GetOnRoadCall, HyundaiBookingCall, HyundaiSaveBookingCall, HyundaiSaveRetailCall,
  MasterListCall, ModelListCall, VariantListCall,
} from '../../api/apiCalls';
import { useAppState } from '../../state/appState';
import { jf, useApi, useNav, useParams2 } from '../../lib/hooks';
import { dartDateToString, dateTimeFormat, fromDateInput, toDateInput, tryParseInt } from '../../lib/dart';
import { Button, Card, Field, Input, Page, Select, SkeletonList, Textarea, TopBar, inr, useDialog, useToast } from '../../components/ui';
import BrandLogo from '../../components/BrandLogo';
import { Clearable, Full, PriceRow, PriceTotal, Sec, Sw, digits, makeInput, makeSelect, upper } from './shared';

const TITLES = { booking: 'Add Booking', retail: 'Add Retail', edit: 'Edit Booking' };

export default function TVSForm({ mode = 'booking' }) {
  const s = useAppState();
  const p = useParams2();
  const go = useNav();
  const toast = useToast();
  const dlg = useDialog();
  const isBooking = mode === 'booking';
  const isRetail = mode === 'retail';
  const isEdit = mode === 'edit';
  const U = { brand: s.brand, userEmailId: s.EmailID, userRole: s.Role, userId: s.UserID };
  const leadno = p.str('leadno');
  const today = dateTimeFormat('d-M-y', new Date());

  const [t, setT] = useState(() => ({
    LeadNo: isEdit ? '' : (leadno ?? ''), EntryDate: today, CustomerName: isEdit ? '' : (p.str('customername') ?? ''), SO: '',
    Mobile: isEdit ? '' : (p.str('customermobile') ?? '**********'), Email: isEdit ? '' : (p.str('cemailid') ?? ''), AltNo: '', Aadhar: '',
    PAN: '', RegAddress: '', Pin: '', Engine: '', Discount: '', GiftCard: '', RCDiscount: '', BookingAmount: '', TxnNo: '', Disbursed: '',
    FinanceAmount: '', FileCharges: '2000', Hypo: '', Remarks: '',
  }));
  const [d, setD] = useState(() => ({
    state: null, model: isBooking ? p.str('model') : null, variant: isBooking ? p.str('variant') : null,
    color: isBooking ? null : p.str('color'), chassis: null, rtoType: null, insuranceType: null,
    addAcc: isBooking ? false : null, prc: isBooking ? false : null, giftCard: false, paymentMode: null, financeRequired: null, financeBank: null,
  }));
  const [ps, setPs] = useState({ fuel: p.str('fuel'), model: p.str('model'), variant: p.str('variant'), typeOfSale: p.str('typeofsale') ?? 'Civil' });
  const [datePicked, setDatePicked] = useState(null);
  const [ready, setReady] = useState(isBooking);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  // ---------- on load (retail / edit prefill from HyundaiBookingCall) ----------
  useEffect(() => {
    if (isBooking) return;
    (async () => {
      const bookingid = isRetail ? p.int('retailid') : p.int('bookingid');
      const r = await HyundaiBookingCall.call(isRetail
        ? { userEmailId: s.EmailID, bookingid, userRole: s.Role, brand: s.brand, page: 'AddRetail', userId: s.UserID }
        : { bookingid, brand: s.brand, userEmailId: s.EmailID, userRole: s.Role, userId: s.UserID });
      const b = r.jsonBody;
      if (!jf(b, '$.success')) {
        if (isEdit) { go('/myBookingsTVS', { bkstatus: 'Active' }); return; }
        setReady(true); return;
      }
      const g = (k) => jf(b, `$.data.data[:].${k}`);
      const ts = (k) => (g(k) == null ? '' : String(g(k)));
      const C = HyundaiBookingCall;
      const common = {
        SO: ts('Father_Name'), AltNo: ts('Customer_Alt_No'), Aadhar: ts('Aadhar_Number'), PAN: ts('PAN_Number'), RegAddress: ts('Registration_Address'),
        Pin: ts('Pin_Code'), GiftCard: ts('Exchange_Amount'), RCDiscount: ts('RC_Discount'), BookingAmount: ts('Booking_Amount'), TxnNo: ts('Transaction_No'),
        FinanceAmount: ts('Finance_Amount'), Hypo: ts('Coating_Amount'), Remarks: ts('Remarks'), Discount: ts('Discount_Amount'), Email: ts('E_mail_id'),
      };
      if (isEdit) {
        Object.assign(common, {
          LeadNo: leadno ?? '', CustomerName: C.customerName(b) ?? '', Mobile: C.customerMobile(b) ?? '', Email: C.customerEmailId(b) ?? '',
          Disbursed: ts('Disbursed_Amount'), FileCharges: ts('Additional_Exchange_Bonus') || '2000', EntryDate: ts('Entry_Date') || today,
        });
      }
      setT((x) => ({ ...x, ...common }));
      setD((x) => ({
        ...x, state: g('State'), model: g('Model'), variant: g('Variant'), color: g('Color') ?? x.color, rtoType: g('RTO_Type'),
        insuranceType: g('Insurance_Type'), paymentMode: g('Payment_Mode_List'), financeRequired: g('Finance_Required'), financeBank: g('Finance_Bank'),
        addAcc: g('Essential_Kit'), prc: g('SOT'),
      }));
      setReady(true);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- data loaders (same args as original) ----------
  const master = useApi(() => MasterListCall.call({ brand: s.brand, userEmailId: s.EmailID, userRole: s.Role, userId: s.UserID }), []);
  const M = master.body;
  const models = useApi(() => ModelListCall.call({ typeOfSale: 'Civil', fuel: 'Petrol', ...U }), []);
  const variants = useApi(() => VariantListCall.call({ typeOfSale: 'Civil', fuel: 'Petrol', model: ps.model, ...U }), [ps.model]);
  const colors = useApi(() => ColorListCall.call({ variant: ps.variant, model: ps.model, ...U }), [ps.variant, ps.model]);
  const hasColor = d.color != null && d.color !== '';
  const hasChassis = d.chassis != null && d.chassis !== '';
  const chassis = useApi(() => ChassisListCall.call({ variant: ps.variant, model: ps.model, color: d.color, ...U }),
    [ps.variant, ps.model, d.color], { enabled: isRetail && hasColor });
  const engine = useApi(() => EngineNoCall.call({ variant: ps.variant, model: ps.model, color: d.color, chassisNo: d.chassis, ...U }),
    [ps.variant, ps.model, d.color, d.chassis], { enabled: isRetail && hasChassis });
  useEffect(() => {
    if (isRetail && engine.body && !engine.loading) setT((x) => ({ ...x, Engine: EngineNoCall.engineNo(engine.body) ?? '' }));
  }, [isRetail, engine.body, engine.loading]);

  const onRoadArgs = useMemo(() => {
    const a = {
      typeOfSale: 'Civil', fuel: 'Petrol', model: ps.model, variant: ps.variant, insuranceType: d.insuranceType, rtoType: d.rtoType,
      sot: d.prc, essentialKit: d.addAcc, discountAmount: tryParseInt(t.Discount), bookingAmount: tryParseInt(t.BookingAmount),
      ...U, exchangeAmount: tryParseInt(t.FileCharges),
    };
    if (isRetail) a.state = d.state;
    return a;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ps, d, t.Discount, t.BookingAmount, t.FileCharges]);
  const argsKey = JSON.stringify(onRoadArgs);
  const [debKey, setDebKey] = useState(argsKey);
  useEffect(() => { const h = setTimeout(() => setDebKey(argsKey), 350); return () => clearTimeout(h); }, [argsKey]);
  const price = useApi(() => GetOnRoadCall.call(onRoadArgs), [debKey], { enabled: ready });
  const P = price.body;
  const G = GetOnRoadCall;

  // ---------- validation ----------
  const validateForm = () => {
    const e = {};
    const req = (k, msg) => { if (!t[k]) e[k] = msg; };
    req('LeadNo', 'Lead No is required'); req('EntryDate', 'Entry Date is required'); req('CustomerName', 'Customer Name is required');
    req('SO', 'S/O or D/O or W/O is required'); req('Mobile', 'Mobile No is required'); req('Email', 'Customer Email ID is required');
    req('PAN', 'PAN Number is required'); req('RegAddress', 'Registration Address is required'); req('Pin', 'PinCode is required');
    if (isRetail && hasChassis) req('Engine', 'Engine No is required');
    req('BookingAmount', 'Booking Amount is required'); req('TxnNo', 'Transaction/Receipt/Cheque No. is required'); req('Remarks', 'Remarks is required');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const save = async () => {
    if (!validateForm()) { toast('Kindly fill mandatory fields', 'error'); return; }
    if (d.state == null) return dlg.alert('Error', 'Select State');
    if (d.model == null) return dlg.alert('Error', 'Select Model');
    if (d.variant == null) return dlg.alert('Error', 'Select Variant');
    if (d.color == null) return dlg.alert('Error', 'Select Color');
    if (isRetail && d.chassis == null) return dlg.alert('Error', 'Select Chassis'); // fixed: was a silent stop
    if (d.rtoType == null) return dlg.alert('Missing Value', 'Kindly Select RTO Type');
    if (d.paymentMode == null) return toast('Select Payment Mode', 'error');
    if (d.financeRequired == null) return dlg.alert('Error', 'Kindly Select Finance Required');

    setSaving(true);
    const base = {
      salesLocation: s.Location, userEmailId: s.EmailID, salesPerson: s.Username, salesPersonMobileNo: s.MobileNo,
      customerName: t.CustomerName, customerMobileNo: t.Mobile, eMailId: t.Email, model: d.model, variant: d.variant,
      financeRequired: d.financeRequired, entryDate: t.EntryDate, fatherName: t.SO, pinCode: tryParseInt(t.Pin), pANNumber: t.PAN,
      registrationAddress: t.RegAddress, state: d.state, customerAltNo: tryParseInt(t.AltNo), aadharNumber: tryParseInt(t.Aadhar),
      color: d.color, rTOType: d.rtoType, insuranceType: d.insuranceType, bookingAmount: tryParseInt(t.BookingAmount),
      discountAmount: tryParseInt(t.Discount), paymentModeList: d.paymentMode, transactionNo: t.TxnNo, financeBank: d.financeBank,
      financeAmount: tryParseInt(t.FinanceAmount), remarks: t.Remarks, brand: s.brand, userRole: s.Role, sot: d.prc, userId: s.UserID,
      rCDiscount: tryParseInt(t.RCDiscount), coatingAmount: tryParseInt(t.Hypo), fuelType: 'Petrol', additionalExchangeBonus: tryParseInt(t.FileCharges),
    };

    if (isRetail) {
      const r = await HyundaiSaveRetailCall.call({
        ...base, typeOfSale: ps.typeOfSale, exchangeAmount: tryParseInt(t.GiftCard), receiptNo: t.TxnNo, chassisNo: d.chassis,
        bookingNo: leadno, essentialKit: d.addAcc == null ? null : String(d.addAcc), disbursedAmount: tryParseInt(t.Disbursed),
        leadNo: t.LeadNo, occupation: t.Engine,
      });
      setSaving(false);
      if (HyundaiSaveRetailCall.status(r.jsonBody)) go('/myRetailTVS', {}, { replace: true });
      else toast(String(jf(r.jsonBody, '$.data.msg') ?? ''), 'error');
      return;
    }

    const r = await HyundaiSaveBookingCall.call({
      ...base, typeOfSale: isEdit ? p.str('typeofsale') : ps.typeOfSale, leadNo: leadno, essentialKit: d.addAcc,
      exchangeVehicleAmount: tryParseInt(t.GiftCard), deliveryDate: dartDateToString(datePicked),
      ...(isEdit ? { page: 'Edit Booking' } : {}),
    });
    setSaving(false);
    if (HyundaiSaveBookingCall.status(r.jsonBody)) {
      if (isEdit) go('/myBookingsTVS', { bkstatus: 'Active', bookingno: leadno }, { replace: true });
      else go('/tVSBookingDetail', { bookingid: jf(r.jsonBody, '$.data.booking_id') }, { replace: true });
    } else toast(String(jf(r.jsonBody, '$.data.msg') ?? ''), 'error');
  };

  const title = TITLES[mode];
  if (!ready || master.loading) return (<><TopBar back title={title} right={<BrandLogo />} /><Page><SkeletonList n={6} /></Page></>);

  const I = makeInput(t, setT, errors);
  const S = makeSelect(d, setD);
  const sd = (k) => (v) => setD((x) => ({ ...x, [k]: v }));
  const fin = d.financeRequired !== 'Cash' && d.financeRequired != null && d.financeRequired !== '';
  const rtoOpts = isEdit ? ['Normal', 'Temporary'] : [d.state === 'Punjab' ? 'Normal' : 'Temporary'];
  const bankOpts = MasterListCall.preferredBank(M);
  const amountField = (k, label, readOnly) => I(k, label, { filter: digits(12), numeric: true, readOnly: isRetail && readOnly });

  return (
    <>
      <TopBar back title={title} sub={t.LeadNo ? `${isBooking ? 'Lead' : 'Booking'} #${t.LeadNo}` : undefined} right={<BrandLogo />} />
      <Page>
        <div className="grid lg-split">
          <div className="stack">
            <Sec icon={UserRound} title="Customer details">
              {I('LeadNo', 'Lead No', { readOnly: true, required: true })}
              {I('EntryDate', 'Entry Date', { readOnly: true, required: true })}
              {I('CustomerName', 'Customer Name', { required: true })}
              {I('SO', 'S/O or D/O or W/O', { required: true })}
              {I('Mobile', 'Customer Mobile No', { readOnly: true, required: true, filter: digits(10), numeric: true })}
              {I('Email', 'Customer Email ID', { required: true })}
              {I('AltNo', 'Customer Alt No', { filter: digits(10), numeric: true })}
              {I('Aadhar', 'Aadhar Number', { filter: digits(12), numeric: true })}
              {I('PAN', 'PAN Number', { required: true, filter: upper(10, true) })}
            </Sec>

            <Sec icon={Landmark} title="Registration">
              <Full>{I('RegAddress', 'Registration Address', { required: true })}</Full>
              {S('state', 'State', s.StateList, { required: true, ph: 'State' })}
              {I('Pin', 'PinCode', { required: true, filter: digits(6), numeric: true })}
            </Sec>

            <Sec icon={Car} title="Vehicle">
              {S('model', 'Model', ModelListCall.models(models.body), { required: true, ph: models.loading ? 'Loading…' : 'Select Model...', onPick: (v) => setPs((x) => ({ ...x, model: v })) })}
              {S('variant', 'Variant', VariantListCall.variants(variants.body), { required: true, ph: variants.loading ? 'Loading…' : 'Select Variant...', onPick: (v) => setPs((x) => ({ ...x, variant: v })) })}
              {S('color', 'Color', ColorListCall.colors(colors.body), { required: true, ph: colors.loading ? 'Loading…' : 'Select Colors...', onPick: () => isRetail && setD((x) => ({ ...x, chassis: null })) })}
              {isRetail && hasColor && S('chassis', 'Chassis No', ChassisListCall.chassisNo(chassis.body), { required: true, ph: chassis.loading ? 'Loading…' : 'Select Chassis...' })}
              {isRetail && hasChassis && I('Engine', 'Engine No', { required: true, ph: engine.loading ? 'Loading…' : undefined })}
              {S('rtoType', 'RTO Type', rtoOpts, { required: true, ph: 'Select RTO..' })}
            </Sec>

            <Sec icon={ShieldCheck} title="Insurance & add-ons">
              <Clearable label="Insurance Type" onClear={() => sd('insuranceType')(null)}>
                <Select options={MasterListCall.tVSInsurance(M) || []} value={d.insuranceType ?? ''} onChange={(e) => sd('insuranceType')(e.target.value === '' ? null : e.target.value)} />
              </Clearable>
              <Sw label="Additional Accessory" value={d.addAcc} onChange={sd('addAcc')} />
              <Sw label="PRC" value={d.prc} onChange={sd('prc')} />
              <Sw label="Gift Card" value={d.giftCard} onChange={sd('giftCard')} />
            </Sec>

            <Sec icon={BadgeIndianRupee} title="Payment & finance">
              {isEdit ? <>{amountField('GiftCard', 'Gift Card Amount')}{amountField('Discount', 'Discount Amount')}</>
                : <>{amountField('Discount', 'Discount Amount', true)}{amountField('GiftCard', 'Gift Card Amount', true)}</>}
              {I('RCDiscount', 'RC Discount Amount', { numeric: true, readOnly: isRetail })}
              {I('BookingAmount', 'Booking Amount', { required: true, readOnly: isRetail })}
              {S('paymentMode', 'Payment Mode List', MasterListCall.paymentMode(M), { required: true })}
              {I('TxnNo', 'Transaction/Receipt/Cheque No.', { required: true, readOnly: isRetail })}
              {S('financeRequired', 'Finance Required', ['Cash', 'In House', 'Out House'], { required: true })}
              {fin && !isBooking && I('Disbursed', 'Disbursed Amount', { numeric: true })}
              {fin && I('FinanceAmount', 'Finance Amount', { numeric: true })}
              {fin && I('FileCharges', 'File Charges', { numeric: true })}
              {fin && I('Hypo', 'Hypo Amount', { numeric: true })}
              {S('financeBank', 'Finance Bank', bankOpts, { ph: 'Finance Bank' })}
              {!isRetail && (
                <Field label="Tentative Delivery Date">
                  <Input type="date" min={toDateInput(new Date())} max="2050-01-01" value={toDateInput(datePicked)}
                    onChange={(e) => setDatePicked(fromDateInput(e.target.value) ?? (datePicked != null ? new Date() : null))} />
                </Field>
              )}
              <Full><Field label="Remarks" required error={errors.Remarks}><Textarea value={t.Remarks} onChange={(e) => setT((x) => ({ ...x, Remarks: e.target.value }))} /></Field></Full>
            </Sec>
          </div>

          {/* Price summary — values only from GetOnRoadCall, same rows/conditions as original */}
          <div className="stack" style={{ position: 'sticky', top: 84 }}>
            <Card pad>
              <div className="row between"><h3 style={{ margin: 0, fontSize: 15 }}>On-road price</h3>{price.loading && <span className="tiny muted">Updating…</span>}</div>
              <div className="mt12">
                <PriceRow label="Ex Showroom" v={G.exshowroom(P)} />
                <PriceRow label="RTO Amount" v={G.rtoamt(P)} />
                <PriceRow label="Insurance Amount" v={G.insuranceamt(P)} />
                <PriceRow label="Accessory Amount" v={G.fastag(P)} />
                <PriceRow label="CowCess" v={G.cowcess(P)} />
                <PriceRow label="PRC Amount" v={G.sotamt(P)} show={d.prc === true} />
                <PriceRow label="HSRP" v={G.statuaorycharge(P)} />
                <PriceRow label="Handlling Charges" v={G.tcsamt(P)} />
                <PriceRow label="Essential Kit" v={G.kitamt(P)} />
                <PriceTotal label="Payable Amount" v={G.totalrec(P)} />
                <PriceRow label="EMPS" v={G.consumerdis(P)} neg />
                <PriceRow label="Discount Amount" v={t.Discount || '0'} neg />
                <PriceRow label="Gift Card Amount" v={t.GiftCard || '0'} neg />
                <PriceRow label="RC Discount Amount" v={t.RCDiscount || '0'} neg />
                <PriceRow label="GT Discount Amount" v={G.discountamt(P)} neg />
                <PriceTotal label="Total On Road" v={G.onroad(P)} accent />
                <PriceRow label="Booking Amount" v={t.BookingAmount || '0'} />
                <div className="price-row"><span className="muted">Balance Amount</span><span className="num b">{inr(G.balanceamt(P) ?? '0')}</span></div>
              </div>
            </Card>
            <Button block icon={Save} loading={saving} onClick={save}>Save</Button>
          </div>
        </div>
      </Page>
    </>
  );
}
