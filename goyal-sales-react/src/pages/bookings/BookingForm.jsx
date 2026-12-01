// Port of pages/booking_add (mode 'add'), booking_add_copy ('copy'), booking_edit ('edit').
// Fields, visibility rules, validation messages and API endpoints follow the original. Original bugs FIXED here:
// colour now sent, Reg No sends the typed text, entry date d-M-y (was minutes), Edit keeps original entry date,
// typeOfSale = dropdown value, Edit prefill (Exchange KM / Reg No / bonus / no "null" text), Edit sends Add Service,
// Edit shows messages instead of failing silently, Copy uses real State/Bank lists.
import { useEffect, useMemo, useState } from 'react';
import { BadgeIndianRupee, Car, FileUp, Landmark, Repeat, Save, ShieldCheck, UserRound } from 'lucide-react';
import {
  AccessoriesListCall, ColorListCall, FuelListCall, GetOnRoadCall, HyundaiBookingCall, HyundaiSaveBookingCall,
  MasterListCall, ModelListCall, UpdateDocumentsCall, VariantListCall,
} from '../../api/apiCalls';
import { useAppState } from '../../state/appState';
import { selectedAccessories, selectedAccessoriesJson } from '../../lib/functions';
import { jf, useApi, useNav, useParams2 } from '../../lib/hooks';
import { dartDateToString, dateTimeFormat, fromDateInput, toDateInput, tryParseInt, vod } from '../../lib/dart';
import { Button, Card, Field, Input, MultiSelect, Page, Select, SkeletonList, Textarea, Toggle, TopBar, Upload, inr, useDialog, useToast } from '../../components/ui';
import BrandLogo from '../../components/BrandLogo';

const RELATIONS_ADD = ['Father', 'Mother', 'Brother', 'Sister', 'Spouse', 'Daughter', 'Son', 'Other'];
const RELATIONS_EDIT = ['Father', 'Mother', 'Brother', 'Sister', 'Spouse', 'Son', 'Daughter', 'Other'];
const OCCUPATIONS = ['Private Employee', 'Government Servant', 'Doctor', 'Teacher', 'Business', 'Other'];

const Sw = ({ label, value, onChange }) => (
  <Field label={label}><Toggle options={['No', 'Yes']} value={value ? 'Yes' : 'No'} onChange={(o) => onChange(o === 'Yes')} /></Field>
);
const Clearable = ({ label, onClear, children }) => (
  <Field label={<span className="row between" style={{ width: '100%' }}>{label}<a className="link tiny" onClick={onClear}>Clear</a></span>}>{children}</Field>
);
const Sec = ({ icon, title, children }) => { const I = icon; return <Card className="form-sec"><h4><I size={16} />{title}</h4><div className="grid md-g2">{children}</div></Card>; };

export default function BookingForm({ mode = 'add' }) {
  const s = useAppState();
  const p = useParams2();
  const go = useNav();
  const toast = useToast();
  const dlg = useDialog();
  const isEdit = mode === 'edit';
  const isCopy = mode === 'copy';
  const U = { brand: s.brand, userEmailId: s.EmailID, userRole: s.Role, userId: s.UserID };
  const routeTypeOfSale = p.str('typeofsale');

  // ---------- text controllers ----------
  const [t, setT] = useState(() => ({
    LeadNo: p.str('leadno') ?? '', EntryDate: '', CustomerName: p.str('customername') ?? '', SO: '',
    Mobile: isEdit ? '' : vod(p.str('customermobile'), '**********'), Email: p.str('cemailid') ?? '', AltNo: '', Aadhar: '', PAN: '', GSTIN: '',
    NomineeName: '', NomineeAge: '', RegAddress: '', Pin: '', ExchangeModel: '', ExchangeKM: '', RegNo: '', AddExchBonus: '',
    Discount: '', RCValue: '', BookingAmount: '', ExchangeAmount: '', TxnNo: '', FinanceAmount: '', Remarks: '',
  }));
  const tx = (k, filter) => (e) => { let v = e.target.value; if (filter) v = filter(v); setT((x) => ({ ...x, [k]: v })); };
  const digits = (n) => (v) => v.replace(/[^0-9]/g, '').slice(0, n);

  // ---------- dropdown/switch state ----------
  const [d, setD] = useState({
    typeOfCustomer: null, corporateCategory: null, nomineeRelation: null, occupation: null, state: null, mfgYear: null,
    typeOfSale: isEdit ? null : routeTypeOfSale, fuel: isEdit ? null : p.str('fuel'), model: isEdit ? null : p.str('model'), variant: isEdit ? null : p.str('variant'),
    color: null, rtoType: null, ewType: null, insuranceType: null, loyaltyType: null, accessoryList: null, addService: null,
    corpDiscount: false, essentialKit: false, myConvenience: false, sot: false, vehicleExchange: false, exchangeDiscount: false, scrapAge: false,
    ownership: null, paymentMode: null, financeRequired: null, financeBank: null,
  });
  const sd = (k) => (v) => setD((x) => ({ ...x, [k]: v === '' ? null : v }));
  // ps* page state drives the cascade (Add: from route params)
  const [ps, setPs] = useState({ typeOfSale: isEdit ? '' : (routeTypeOfSale ?? 'Civil'), fuel: p.str('fuel'), model: p.str('model'), variant: p.str('variant') });
  const [delDt, setDelDt] = useState(null);
  const [files, setFiles] = useState({ aadhar: null, pan: null, bookingForm: null });
  const [saving, setSaving] = useState(false);
  const [ready, setReady] = useState(!isEdit);
  const bookingId = p.int('bookingid');

  // ---------- on load ----------
  useEffect(() => {
    if (!isEdit) { setT((x) => ({ ...x, EntryDate: dateTimeFormat('d-M-y', new Date()) })); return; }
    (async () => {
      const r = await HyundaiBookingCall.call({ ...U, bookingid: bookingId, page: 'EditBooking' });
      const b = r.jsonBody;
      if (!jf(b, '$.success')) { go('/myBookings'); return; }
      const g = (k) => jf(b, `$.data.data[:].${k}`);
      const ts = (k) => (g(k) == null ? '' : String(g(k)));
      setPs({ fuel: g('Fuel_Type'), model: g('Model'), variant: g('Variant'), typeOfSale: g('Type_of_sale') });
      setT((x) => ({
        ...x, EntryDate: ts('Entry_Date') || dateTimeFormat('d-M-y', new Date()), LeadNo: ts('Lead_No'), CustomerName: ts('Customer_Name'), SO: ts('Father_Name'),
        Mobile: ts('Customer_Mobile_No'), Email: ts('E_mail_id'), AltNo: ts('Customer_Alt_No'),
        Aadhar: ts('Aadhar_Number'), PAN: ts('PAN_Number'), GSTIN: ts('GSTIN_Number'),
        RegAddress: ts('Registration_Address'), Pin: ts('Pin_Code'), ExchangeModel: ts('Exchange_Model'),
        ExchangeKM: ts('Exchange_KM'), RegNo: ts('Reg_No'),
        ExchangeAmount: ts('Exchange_Amount'), BookingAmount: ts('Booking_Amount'), FinanceAmount: ts('Finance_Amount'),
        NomineeName: ts('Nominee_Name'), NomineeAge: ts('Nominee_Age'), AddExchBonus: ts('Exchange_discount_Amount'),
        Discount: ts('Discount_Amount'), RCValue: ts('RC_Discount_Amount'),
      }));
      setD((x) => ({
        ...x, financeRequired: g('Finance_Required'), financeBank: g('Finance_Bank'), nomineeRelation: g('Nominee_Relation'), occupation: g('Occupation'),
        typeOfCustomer: g('Type_of_Customer'), corporateCategory: g('Corporate_Category'), state: g('State'), mfgYear: g('MFG_Year'),
        typeOfSale: g('Type_of_sale'), fuel: g('Fuel_Type'), model: g('Model'), variant: g('Variant'), color: g('Color'), rtoType: g('RTO_Type'),
        accessoryList: jf(b, '$.data.data[:].paidAccessoriesParts', true), addService: g('Add_Service'), insuranceType: g('Insurance_Type'),
        ewType: g('Extended_Warranty_Type'), loyaltyType: g('loyalty_type'), ownership: g('First_Owner'), paymentMode: g('Payment_Mode_List'),
        sot: g('SOT'), myConvenience: g('My_Convenience'), scrapAge: g('scrapage'), essentialKit: g('Essential_Kit'),
        corpDiscount: g('Corporate_Discount'), vehicleExchange: g('Vehicle_Exchange'), exchangeDiscount: g('Exchange_Discount'),
      }));
      setReady(true);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- data loaders (same args as original) ----------
  const master = useApi(() => MasterListCall.call({ brand: s.brand, userEmailId: s.EmailID, userRole: s.Role }), []);
  const M = master.body;
  const cascadeU = isEdit ? { brand: s.brand } : U;
  const fuels = useApi(() => FuelListCall.call({ typeOfSale: ps.typeOfSale, ...cascadeU }), [ps.typeOfSale], { enabled: ready });
  const models = useApi(() => ModelListCall.call({ typeOfSale: ps.typeOfSale, fuel: ps.fuel, ...cascadeU }), [ps.typeOfSale, ps.fuel], { enabled: ready });
  const variants = useApi(() => VariantListCall.call({ typeOfSale: ps.typeOfSale, fuel: ps.fuel, model: ps.model, ...cascadeU }), [ps.typeOfSale, ps.fuel, ps.model], { enabled: ready });
  const colors = useApi(() => ColorListCall.call({ model: ps.model, ...cascadeU }), [ps.model], { enabled: ready });
  const acc = useApi(() => (isEdit
    ? AccessoriesListCall.call({ model: ps.model, brand: s.brand })
    : AccessoriesListCall.call({ variant: isCopy ? d.variant : ps.variant, model: ps.model, ...U, page: 'bookingAdd' })),
  [ps.model, ps.variant, isCopy ? d.variant : null], { enabled: ready });
  const paid = AccessoriesListCall.paid(acc.body) || [];
  const selPaidJson = selectedAccessories(paid, d.accessoryList);

  const onRoadArgs = useMemo(() => {
    const a = {
      typeOfSale: ps.typeOfSale, fuel: ps.fuel, model: ps.model, variant: ps.variant, insuranceType: d.insuranceType, ewType: d.ewType,
      rtoType: d.rtoType, customerType: d.typeOfCustomer, vehicleExchange: d.vehicleExchange, corporateDiscount: d.corpDiscount,
      corporateCategory: d.corporateCategory, essentialKit: d.essentialKit, discountAmount: tryParseInt(t.Discount),
      exchangeAmount: tryParseInt(t.ExchangeAmount), bookingAmount: tryParseInt(t.BookingAmount), ...U,
      additionalExchangeBonus: tryParseInt(t.AddExchBonus), mFGYear: d.mfgYear, scrapAge: d.scrapAge, selectedPaidAccessoriesJson: selPaidJson,
    };
    if (!isEdit) a.accessoriesListList = selectedAccessoriesJson(d.accessoryList);
    if (!isCopy) Object.assign(a, { sot: d.sot, myConvience: d.myConvenience, exchangeDiscount: d.exchangeDiscount, scrapageRCDiscount: tryParseInt(t.RCValue), loyaltyType: d.loyaltyType, addService: d.addService });
    return a;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ps, d, t.Discount, t.ExchangeAmount, t.BookingAmount, t.AddExchBonus, t.RCValue, selPaidJson]);
  const argsKey = JSON.stringify(onRoadArgs);
  const [debKey, setDebKey] = useState(argsKey);
  useEffect(() => { const h = setTimeout(() => setDebKey(argsKey), 350); return () => clearTimeout(h); }, [argsKey]);
  const price = useApi(() => GetOnRoadCall.call(onRoadArgs), [debKey], { enabled: ready });
  const P = price.body;
  const G = GetOnRoadCall;

  // ---------- options ----------
  const addServiceOpts = s.brand === 'Hyundai' ? MasterListCall.hyundaiAddservice(M) : s.brand === 'Kia' ? MasterListCall.addservice(M) : MasterListCall.mGAddService(M);

  // ---------- validation ----------
  const [errors, setErrors] = useState({});
  const validateForm = () => {
    const e = {};
    const req = (k, msg) => { if (!t[k]) e[k] = msg; };
    req('LeadNo', 'Lead No is required'); req('EntryDate', 'Entry Date is required'); req('CustomerName', 'Customer Name is required');
    req('SO', 'S/O or D/O or W/O is required'); req('Mobile', 'Mobile No is required'); req('Email', 'Customer Email ID is required');
    req('PAN', 'PAN Number is required'); req('RegAddress', 'Registration Address is required'); req('Pin', 'PinCode is required');
    if (s.brand === 'Hyundai' && d.exchangeDiscount === true) req('AddExchBonus', 'Discount Amount is required');
    req('BookingAmount', 'Booking Amount is required');
    if (!isEdit) { req('TxnNo', 'Transaction/Receipt/Cheque No. is required'); req('Remarks', 'Remarks is required'); }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const save = async () => {
    if (!validateForm()) return;
    {
      if (d.typeOfCustomer == null) return dlg.alert('Error', 'Select Type of Customer');
      if (d.state == null) return dlg.alert('Error', 'Select State');
      if (d.mfgYear == null) return dlg.alert('Select Manufacturing Year', '');
      if (d.typeOfSale == null) return dlg.alert('Select Type Of Sale', '');
      if (d.fuel == null) return dlg.alert('Error', 'Select Fuel');
      if (d.model == null) return dlg.alert('Error', 'Select Model');
      if (d.variant == null) return dlg.alert('Error', 'Select Variant');
      if (d.color == null) return dlg.alert('Error', 'Select Color');
      if (d.rtoType == null) return dlg.alert('Missing Value', 'Kindly Select RTO Type');
      // fixed: Edit used to fail silently; on Edit payment/finance/date/uploads stay optional (as original)
      if (!isEdit) {
      if (d.paymentMode == null) return toast('Select Payment Mode', 'error');
      if (d.financeRequired == null) return dlg.alert('Error', 'Kindly Select Finance Required');
      if (delDt == null) return dlg.alert('Error', 'Kindly Select Delivery Date.');
      if (!files.pan) return dlg.alert('Error', 'Kindly Upload Pan Card.');
      if (!files.bookingForm) return dlg.alert('Error', 'Kindly Upload Booking Form.');
      }
    }
    setSaving(true);
    const args = {
      salesLocation: s.Location, userEmailId: s.EmailID, salesPerson: s.Username, salesPersonMobileNo: s.MobileNo,
      typeOfSale: d.typeOfSale, leadNo: isEdit ? t.LeadNo : p.str('leadno'), color: d.color,
      customerName: t.CustomerName, customerMobileNo: t.Mobile, eMailId: t.Email, fuelType: d.fuel, model: d.model, variant: d.variant,
      vehicleExchange: d.vehicleExchange, financeRequired: d.financeRequired, entryDate: t.EntryDate, fatherName: t.SO,
      pinCode: tryParseInt(t.Pin), pANNumber: t.PAN, registrationAddress: t.RegAddress, state: d.state, customerAltNo: tryParseInt(t.AltNo),
      aadharNumber: tryParseInt(t.Aadhar), gSTINNumber: t.GSTIN, rTOType: d.rtoType, exchangeModel: t.ExchangeModel,
      exchangeVehicleAmount: tryParseInt(t.ExchangeAmount), exchangeKM: tryParseInt(t.ExchangeKM), insuranceType: d.insuranceType,
      bookingAmount: tryParseInt(t.BookingAmount), discountAmount: tryParseInt(t.Discount), paymentModeList: d.paymentMode, transactionNo: t.TxnNo,
      financeBank: d.financeBank, financeAmount: tryParseInt(t.FinanceAmount), deliveryDate: dartDateToString(delDt), remarks: t.Remarks,
      mFGYear: d.mfgYear, extendedWarrantyType: d.ewType, ownership: d.ownership, typeOfCustomer: d.typeOfCustomer, brand: s.brand,
      occupation: d.occupation, nomineeName: t.NomineeName, nomineeAge: tryParseInt(t.NomineeAge), nomineeRelation: d.nomineeRelation,
      userRole: s.Role, essentialKit: d.essentialKit, corporateDiscount: d.corpDiscount, sot: d.sot, corporateCategory: d.corporateCategory,
      accessoriesListJson: selectedAccessoriesJson(d.accessoryList), userId: s.UserID, scrapageRCDiscount: tryParseInt(t.RCValue),
      exchangeDiscount: d.exchangeDiscount, scrapAge: d.scrapAge, selectedPaidAccessoriesJson: selPaidJson,
      additionalExchangeBonus: tryParseInt(t.AddExchBonus),
    };
    if (!isCopy) Object.assign(args, { myConvenience: d.myConvenience, loyaltyType: d.loyaltyType, regNo: t.RegNo });
    args.addService = isCopy ? '' : d.addService;
    const r = await HyundaiSaveBookingCall.call(args);
    if (jf(r.jsonBody, '$.success')) {
      if (!isCopy) {
        await UpdateDocumentsCall.call({
          salesLocation: s.Location, bookingNo: t.LeadNo, brand: s.brand, photo: files.pan, aadharCard: files.aadhar, bookingForm: files.bookingForm,
          entryType: 'Booking', userId: s.UserID, userEmailId: s.EmailID, page: isEdit ? 'Edit Booking' : 'Add Booking',
        });
      }
      setSaving(false);
      go('/bookingDetail', { bookingid: isEdit ? bookingId : jf(r.jsonBody, '$.data.booking_id') }, { replace: true });
    } else { setSaving(false); toast(String(jf(r.jsonBody, '$.data.msg') ?? ''), 'error'); }
  };

  if (!ready || master.loading) return (<><TopBar back title={isEdit ? 'Update Booking' : 'New Booking'} /><Page><SkeletonList n={6} /></Page></>);

  const exshowroom = G.exshowroom(P);
  const showSave = isCopy || exshowroom !== 0;
  const corporate = d.typeOfCustomer === 'Corporate';
  const fin = isEdit ? d.financeRequired !== 'Cash' : d.financeRequired !== 'Cash' && d.financeRequired != null && d.financeRequired !== '';
  const row = (label, v, show = true, neg) => show && (<div className="price-row" key={label}><span className="muted">{label}</span><span className={`num sb ${neg ? 'neg' : ''}`}>{neg ? '− ' : ''}{inr(v ?? '0')}</span></div>);

  const E = errors;
  const I = (k, label, props = {}) => (
    <Field label={label} required={props.required} error={E[k]}>
      <Input value={t[k]} onChange={tx(k, props.filter)} error={E[k]} readOnly={props.readOnly} inputMode={props.numeric ? 'numeric' : undefined}
        style={props.readOnly ? { background: 'var(--surface-2)' } : undefined} onFocus={props.onFocus} onBlur={props.onBlur} placeholder={props.ph} />
    </Field>
  );
  const S = (k, label, options, props = {}) => (
    <Field label={label} required={props.required}>
      <Select options={options || []} value={d[k] ?? ''} placeholder={props.ph || 'Select'} onChange={(e) => { sd(k)(e.target.value); props.onPick?.(e.target.value); }} />
    </Field>
  );

  return (
    <>
      <TopBar back title={isEdit ? 'Update Booking' : 'New Booking'} sub={t.LeadNo ? `Lead #${t.LeadNo}` : undefined} right={<BrandLogo />} />
      <Page>
        <div className="grid lg-split">
          <div className="stack">
            <Sec icon={UserRound} title="Customer details">
              {I('LeadNo', 'Lead No', { readOnly: true, required: true })}
              {I('EntryDate', 'Entry Date', { readOnly: true, required: true })}
              {I('CustomerName', 'Customer Name', { required: true })}
              {I('SO', 'S/O or D/O or W/O', { required: true })}
              {I('Mobile', 'Customer Mobile No', { readOnly: true, required: true })}
              {I('Email', 'Customer Email ID', { required: true })}
              {I('AltNo', 'Customer Alt No', { filter: digits(10), numeric: true })}
              {!isEdit && S('typeOfCustomer', 'Type of Customer', ['Normal', 'Corporate'], { required: true })}
              {!isEdit && corporate && s.brand !== 'MG' && S('corporateCategory', 'Corporate Category', MasterListCall.corporateCategory(M))}
              {!corporate && I('Aadhar', 'Aadhar Number', { filter: digits(12), numeric: true })}
              {I('PAN', 'PAN Number', { required: true, filter: (v) => (isEdit ? v : v.replace(/[^a-zA-Z0-9]/g, '')).toUpperCase().slice(0, 10) })}
              {corporate && I('GSTIN', 'GSTIN', { filter: (v) => v.toUpperCase().slice(0, 15) })}
              {I('NomineeName', 'Nominee Name', { filter: (v) => v.slice(0, 15) })}
              {I('NomineeAge', 'Nominee Age', { filter: (v) => v.slice(0, isEdit ? 15 : 3) })}
              {S('nomineeRelation', 'Nominee Relationship', isEdit ? RELATIONS_EDIT : RELATIONS_ADD)}
              {S('occupation', 'Occupation', OCCUPATIONS)}
              {isEdit && S('typeOfCustomer', 'Type of Customer', ['Normal', 'Corporate'], { required: true })}
              {isEdit && corporate && s.brand !== 'MG' && S('corporateCategory', 'Corporate Category', MasterListCall.corporateCategory(M))}
            </Sec>
            <Sec icon={Landmark} title="Registration">
              <div style={{ gridColumn: '1/-1' }}>{I('RegAddress', 'Registration Address', { required: true })}</div>
              {S('state', 'State', s.StateList, { required: true })}
              {I('Pin', 'PinCode', { required: true, filter: digits(6), numeric: true })}
              {S('mfgYear', 'MFG Year', MasterListCall.mfgYear(M), { required: true })}
              {S('rtoType', 'RTO Type', ['Normal', 'Temporary'], { required: true, ph: 'Select RTO..' })}
            </Sec>
            <Sec icon={Car} title="Vehicle">
              {S('typeOfSale', 'Type of Sale', ['Civil', 'CSD', 'Commercial'], { required: true, ph: 'Select Type of Sale...', onPick: (v) => setPs((x) => ({ ...x, typeOfSale: v })) })}
              {S('fuel', 'Fuel', FuelListCall.fuel(fuels.body), { required: true, ph: fuels.loading ? 'Loading…' : 'Select Fuel....', onPick: (v) => setPs((x) => ({ ...x, fuel: v })) })}
              {S('model', 'Model', ModelListCall.models(models.body), { required: true, ph: models.loading ? 'Loading…' : 'Select Model...', onPick: (v) => setPs((x) => ({ ...x, model: v })) })}
              {S('variant', 'Variant', VariantListCall.variants(variants.body), { required: true, ph: variants.loading ? 'Loading…' : 'Select Variant...', onPick: (v) => setPs((x) => ({ ...x, variant: v })) })}
              {S('color', 'Color', ColorListCall.colors(colors.body), { required: true, ph: colors.loading ? 'Loading…' : 'Select Colors...' })}
            </Sec>
            <Sec icon={ShieldCheck} title="Insurance, warranty & add-ons">
              <Clearable label="EW Type" onClear={() => sd('ewType')(null)}><Select options={MasterListCall.extendedWarranty(M) || []} value={d.ewType ?? ''} onChange={(e) => sd('ewType')(e.target.value)} /></Clearable>
              <Clearable label="Insurance Type" onClear={() => sd('insuranceType')(null)}><Select options={MasterListCall.insuranceType(M) || []} value={d.insuranceType ?? ''} onChange={(e) => sd('insuranceType')(e.target.value)} /></Clearable>
              {!isCopy && <Clearable label="Loyalty Type" onClear={() => sd('loyaltyType')(null)}><Select options={MasterListCall.loyaltyType(M) || []} value={d.loyaltyType ?? ''} onChange={(e) => sd('loyaltyType')(e.target.value)} /></Clearable>}
              {!isCopy && <Clearable label="Additional Service" onClear={() => sd('addService')(null)}><Select options={addServiceOpts || []} value={d.addService ?? ''} onChange={(e) => sd('addService')(e.target.value)} /></Clearable>}
              <div style={{ gridColumn: '1/-1' }}>
                <Clearable label="Paid Accessories" onClear={() => sd('accessoryList')(null)}>
                  <MultiSelect placeholder={acc.loading ? 'Loading…' : 'Select Paid Accessories'} options={paid.map((a) => ({ value: a.parts_no, label: a.description, extra: a.mrp != null ? inr(a.mrp) : null }))} value={d.accessoryList} onChange={sd('accessoryList')} />
                </Clearable>
              </div>
              {corporate && <Sw label="Corporate Discount" value={d.corpDiscount} onChange={sd('corpDiscount')} />}
              <Sw label="Essential KIT" value={d.essentialKit} onChange={sd('essentialKit')} />
              {!isCopy && s.brand === 'Kia' && <Sw label="My Convenience Plus" value={d.myConvenience} onChange={sd('myConvenience')} />}
              {s.brand === 'Hyundai' && <Sw label="SOT" value={d.sot} onChange={sd('sot')} />}
              <Sw label="Scrap Age" value={d.scrapAge} onChange={sd('scrapAge')} />
            </Sec>
            <Sec icon={Repeat} title="Exchange">
              <Sw label="Vehicle Exchange" value={d.vehicleExchange} onChange={sd('vehicleExchange')} />
              {d.vehicleExchange === true && <>
                <Sw label="Exchange Discount" value={d.exchangeDiscount} onChange={sd('exchangeDiscount')} />
                {S('ownership', 'Ownership', isEdit ? s.OwnershipType : MasterListCall.owners(M))}
                {I('ExchangeModel', 'Exchange Model')}
                {I('ExchangeKM', 'Exchange KM')}
                {!isCopy && I('RegNo', 'Registration No.')}
              </>}
            </Sec>
            <Sec icon={BadgeIndianRupee} title="Payment & delivery">
              {s.brand === 'Hyundai' && d.exchangeDiscount === true && I('AddExchBonus', 'Additional Exchange Bonus', { filter: digits(12), numeric: true, required: true })}
              {I('Discount', 'Discount Amount', { filter: digits(12), numeric: true })}
              {d.scrapAge === true && I('RCValue', isCopy ? 'Scrapage RC Discount Amount' : 'Scrapage RC Value', { filter: digits(12), numeric: true })}
              {I('BookingAmount', 'Booking Amount', { required: true })}
              {d.vehicleExchange === true && I('ExchangeAmount', isEdit ? 'Exchange Amount' : 'Exchange Vehicle Amount')}
              {S('paymentMode', 'Payment Mode List', MasterListCall.paymentMode(M), { required: !isEdit })}
              {I('TxnNo', 'Transaction/Receipt/Cheque No.', { required: !isEdit })}
              {S('financeRequired', 'Finance Required', ['Cash', 'In House', 'Out House'], { required: !isEdit })}
              {fin && I('FinanceAmount', 'Finance Amount')}
              {fin && S('financeBank', 'Finance Bank', MasterListCall.preferredBank(M))}
              <Field label="Tentative Delivery Date" required={!isEdit}>
                <Input type="date" min={toDateInput(new Date())} max="2050-01-01" value={toDateInput(delDt)} onChange={(e) => setDelDt(fromDateInput(e.target.value) ?? (delDt ? new Date() : null))} />
              </Field>
              <div style={{ gridColumn: '1/-1' }}><Field label="Remarks" required={!isEdit} error={E.Remarks}><Textarea value={t.Remarks} onChange={tx('Remarks')} /></Field></div>
            </Sec>
            <Card className="form-sec">
              <h4><FileUp size={16} />Documents</h4>
              <div className="grid md-g3">
                <Upload label="Upload Aadhar Card" file={files.aadhar} onChange={(f) => setFiles((x) => ({ ...x, aadhar: f }))} />
                <Upload label={`Upload PAN Card${isEdit ? '' : ' *'}`} file={files.pan} onChange={(f) => setFiles((x) => ({ ...x, pan: f }))} />
                <Upload label={`Upload Booking Form${isEdit ? '' : ' *'}`} file={files.bookingForm} onChange={(f) => setFiles((x) => ({ ...x, bookingForm: f }))} />
              </div>
            </Card>
          </div>

          {/* Price summary — values come only from GetOnRoadCall (no client maths), same rows/conditions */}
          <div className="stack" style={{ position: 'sticky', top: 84 }}>
            <Card pad>
              <div className="row between"><h3 style={{ margin: 0, fontSize: 15 }}>On-road price</h3>{price.loading && <span className="tiny muted">Updating…</span>}</div>
              <div className="mt12">
                {row('Ex Showroom', G.exshowroom(P))}
                {row('RTO Amount', G.rtoamt(P))}
                {row('TCS', G.tcsamt(P))}
                {row('Insurance Amount', G.insuranceamt(P))}
                {row('EW Amount', G.ewmt(P))}
                {row('FasTag', G.fastag(P))}
                {row('CowCess', G.cowcess(P), s.brand === 'MG')}
                {row('SOT Amount', G.sotamt(P), isEdit ? s.brand === 'Hyundai' : d.sot === true)}
                {row('Statutory Charges', G.statuaorycharge(P), s.brand === 'Kia')}
                {row('My Convenience Plus Amount', G.myconvienence(P), isCopy || (isEdit ? s.brand === 'Kia' : d.myConvenience === true))}
                {row('Essential Kit', G.kitamt(P), isEdit || d.essentialKit === true)}
                {row('Paid Accessories Amount', G.accamt(P))}
                {row('Add Service Amount', G.addserviceamount(P), !isCopy)}
                <div className="price-row total"><span>Payable Amount</span><span className="num">{inr(G.totalrec(P) ?? '0')}</span></div>
                {row('Corprate Sch Amount', G.corporatedis(P), d.corpDiscount === true, true)}
                {row('Consumer Sch Amount', G.consumerdis(P), true, true)}
                {row('Loyalty Bonus', G.loyaltybonus(P), s.brand === 'Kia' && (isCopy || (d.loyaltyType != null && d.loyaltyType !== '')), true)}
                {row('Exchange Bonus', isEdit ? G.exchangbonus(P) : G.exchangedis(P), d.exchangeDiscount === true && s.brand !== 'Hyundai', true)}
                {row('Scrapage Bonus', G.scrapagebonus(P), !isCopy && d.scrapAge === true, true)}
                {row('GT Discount Amount', G.discountamt(P), true, true)}
                <div className="price-row total" style={{ color: 'var(--brand-700)' }}><span>Total On Road</span><span className="num">{inr(G.onroad(P) ?? '0')}</span></div>
                <div className="price-row"><span className="muted">Balance Amount</span><span className="num b">{inr(G.balanceamt(P) ?? '0')}</span></div>
              </div>
            </Card>
            {showSave && <Button block icon={Save} loading={saving} onClick={save}>{isEdit ? 'Update Booking' : 'Save Booking'}</Button>}
          </div>
        </div>
      </Page>
    </>
  );
}
