// Port of pages/retail_add (Hyundai / Kia / MG "Add Retail"): HyundaiBookingCall prefill (page 'AddRetail'),
// MasterList / Accessories / GetOnRoad, same fields, visibility rules, validation messages and HyundaiSaveRetailCall
// + UpdateDocumentsCall chain. Original bugs FIXED here:
//  - prefill: Exchange KM <- Exchange_KM (was Reg_No), Registration No <- Reg_No (was never prefilled),
//    Nominee Name/Age no longer swapped, Additional Exchange Bonus <- Additional_Exchange_Bonus (was Coating_Amount),
//    null values prefill as '' (not "null");
//  - save: receiptNo = Transaction/Receipt text (was focus state "true"/"false"), selectedPaidAccessoriesJson uses
//    the real paid list (was broken '$.data..data.paid' path), addService is now sent, colour sent;
//  - silent validation stops now show a message.
import { useEffect, useMemo, useState } from 'react';
import { BadgeIndianRupee, Car, FileUp, Landmark, Repeat, Save, ShieldCheck, UserRound } from 'lucide-react';
import { AccessoriesListCall, GetOnRoadCall, HyundaiBookingCall, HyundaiSaveRetailCall, MasterListCall, UpdateDocumentsCall } from '../../api/apiCalls';
import { useAppState } from '../../state/appState';
import { selectedAccessories, selectedAccessoriesJson } from '../../lib/functions';
import { jf, useApi, useNav, useParams2 } from '../../lib/hooks';
import { dartDateToString, dateTimeFormat, fromDateInput, toDateInput, tryParseInt } from '../../lib/dart';
import { Button, Card, Field, Input, MultiSelect, Page, Select, SkeletonList, Textarea, TopBar, Upload, inr, useDialog, useToast } from '../../components/ui';
import BrandLogo from '../../components/BrandLogo';
import { Clearable, Full, PriceRow, PriceTotal, Sec, Sw, digits, makeInput, makeSelect, maxLen, upper } from './shared';

const RELATIONS = ['Father', 'Mother', 'Brother', 'Sister', 'Spouse', 'Son', 'Daughter', 'Other'];
const OCCUPATIONS = ['Private Employee', 'Government Servant', 'Doctor', 'Teacher', 'Business', 'Other'];

export default function RetailAdd() {
  const s = useAppState();
  const p = useParams2();
  const go = useNav();
  const toast = useToast();
  const dlg = useDialog();
  const retaild = p.int('retaild');
  const U = { brand: s.brand, userEmailId: s.EmailID, userRole: s.Role, userId: s.UserID };

  const [t, setT] = useState({
    BookingNo: '', ChassisNo: '', EntryDate: dateTimeFormat('d-M-y', new Date()), CustomerName: '', SO: '', Mobile: '', Email: '', AltNo: '',
    PAN: '', Aadhar: '', GSTIN: '', NomineeName: '', NomineeAge: '', RegAddress: '', Pin: '', TypeOfSale: '', Fuel: '', Model: '', Variant: '',
    Colors: '', ExchangeModel: '', ExchangeKM: '', RegNo: '', ExchangeAmount: '', AddExchBonus: '', Discount: '0', RCValue: '0',
    BookingAmount: '', TxnNo: '', FinanceAmount: '', Remarks: '',
  });
  const [d, setD] = useState({
    nomineeRelation: null, occupation: null, typeOfCustomer: null, corporateCategory: null, state: null, mfgYear: null, rtoType: null,
    accessoryList: null, addService: null, sot: null, myConvenience: null, scrapage: null, essentialKit: null, corpDiscount: null,
    insuranceType: null, ewType: null, loyaltyType: null, vehicleExchange: null, exchangeDiscount: null, ownership: null,
    paymentMode: null, financeRequired: null, financeBank: null,
  });
  const [ps, setPs] = useState({ fuel: null, model: null, variant: null, typeOfSale: 'Civil' });
  const [datePicked, setDatePicked] = useState(null);
  const [files, setFiles] = useState({ aadhar: null, pan: null, dealForm: null });
  const [ready, setReady] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  // ---------- on load ----------
  useEffect(() => {
    (async () => {
      const r = await HyundaiBookingCall.call({ userEmailId: s.EmailID, bookingid: retaild, userRole: s.Role, brand: s.brand, page: 'AddRetail', userId: s.UserID });
      const b = r.jsonBody;
      if (jf(b, '$.success')) {
        const g = (k) => jf(b, `$.data.data[:].${k}`);
        const ts = (k) => (g(k) == null ? '' : String(g(k)));
        const C = HyundaiBookingCall;
        setPs({ fuel: C.fuel(b), model: C.model(b), variant: C.variant(b), typeOfSale: C.typeofSale(b) });
        setT((x) => ({
          ...x, BookingNo: ts('Booking_No'), CustomerName: ts('Customer_Name'), SO: ts('Father_Name'), Mobile: ts('Customer_Mobile_No'),
          Email: ts('E_mail_id'), AltNo: ts('Customer_Alt_No'), Aadhar: ts('Aadhar_Number'), PAN: ts('PAN_Number'), GSTIN: ts('GSTIN_Number'),
          RegAddress: ts('Registration_Address'), Pin: ts('Pin_Code'), ExchangeModel: ts('Exchange_Model'), ExchangeKM: ts('Exchange_KM'),
          RegNo: ts('Reg_No'), ExchangeAmount: ts('Exchange_Amount'), BookingAmount: ts('Booking_Amount'), FinanceAmount: ts('Finance_Amount'),
          TxnNo: ts('Transaction_No'), Remarks: ts('Remarks'), ChassisNo: ts('Chassis_No'), TypeOfSale: ts('Type_of_sale'), Fuel: ts('Fuel_Type'),
          Model: ts('Model'), Variant: ts('Variant'), Colors: ts('Color'), NomineeName: ts('Nominee_Name'), NomineeAge: ts('Nominee_Age'),
          AddExchBonus: ts('Additional_Exchange_Bonus'), RCValue: ts('RC_Discount_Amount') || '0', Discount: ts('Discount_Amount') || '0',
        }));
        setD((x) => ({
          ...x, nomineeRelation: g('Nominee_Relation'), occupation: g('Occupation'), typeOfCustomer: g('Type_of_Customer'),
          corporateCategory: g('Corporate_Category'), state: g('State'), mfgYear: C.mfgYear(b), rtoType: g('RTO_Type'),
          accessoryList: (jf(b, '$.data.data[:].paidAccessoriesParts', true) || []).map(String), addService: g('Add_Service'),
          sot: g('SOT'), myConvenience: g('My_Convenience'), scrapage: g('scrapage'), essentialKit: g('Essential_Kit'),
          corpDiscount: g('Corporate_Discount'), insuranceType: g('Insurance_Type'), ewType: g('Extended_Warranty_Type'),
          loyaltyType: g('loyalty_type'), vehicleExchange: g('Vehicle_Exchange'), exchangeDiscount: g('Exchange_Discount'),
          ownership: g('First_Owner'), paymentMode: g('Payment_Mode_List'), financeRequired: g('Finance_Required'), financeBank: g('Finance_Bank'),
        }));
      }
      setReady(true);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- data ----------
  const master = useApi(() => MasterListCall.call({ brand: s.brand, userEmailId: s.EmailID, userRole: s.Role }), []);
  const M = master.body;
  const acc = useApi(() => AccessoriesListCall.call({ model: ps.model, brand: s.brand }), [ps.model], { enabled: ready });
  const paid = jf(acc.body, '$.data.data.paid', true) || [];
  const selPaidJson = selectedAccessories(paid, d.accessoryList);

  const onRoadArgs = useMemo(() => ({
    typeOfSale: ps.typeOfSale, fuel: ps.fuel, model: ps.model, variant: ps.variant, insuranceType: d.insuranceType, ewType: d.ewType,
    rtoType: d.rtoType, customerType: d.typeOfCustomer, vehicleExchange: d.vehicleExchange, sot: d.sot, myConvience: d.myConvenience,
    corporateDiscount: d.corpDiscount, essentialKit: d.essentialKit, discountAmount: tryParseInt(t.Discount),
    exchangeAmount: tryParseInt(t.ExchangeAmount), selectedPaidAccessoriesJson: selPaidJson, bookingAmount: tryParseInt(t.BookingAmount),
    corporateCategory: d.corporateCategory, ...U, additionalExchangeBonus: tryParseInt(t.AddExchBonus),
    accessoriesListList: selectedAccessoriesJson(d.accessoryList), mFGYear: d.mfgYear, scrapageRCDiscount: tryParseInt(t.RCValue),
    exchangeDiscount: d.exchangeDiscount, scrapAge: d.scrapage, loyaltyType: d.loyaltyType, addService: d.addService,
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [ps, d, t.Discount, t.ExchangeAmount, t.BookingAmount, t.AddExchBonus, t.RCValue, selPaidJson]);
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
    req('BookingNo', 'Booking No is required'); req('ChassisNo', 'Chassis No is required'); req('EntryDate', 'Entry Date is required');
    req('CustomerName', 'Customer Name is required'); req('SO', 'S/O or D/O or W/O is required'); req('Mobile', 'Mobile No is required');
    req('Email', 'Customer Email ID is required'); req('PAN', 'PAN Number is required'); req('RegAddress', 'Registration Address is required');
    req('Pin', 'PinCode is required'); req('TypeOfSale', 'psTypeOfSale is required'); req('Fuel', 'Fuel is required');
    req('Model', 'Model is required'); req('Variant', 'Variant is required'); req('Colors', 'Colors is required');
    req('BookingAmount', 'Booking Amount is required'); req('TxnNo', 'Transaction/Receipt/Cheque No. is required'); req('Remarks', 'Remarks is required');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const save = async () => {
    if (!validateForm()) { toast('Kindly fill mandatory fields', 'error'); return; }
    // Fixed: these used to stop silently.
    if (d.typeOfCustomer == null) return dlg.alert('Error', 'Select Type of Customer');
    if (d.state == null) return dlg.alert('Error', 'Select State');
    if (d.mfgYear == null) return dlg.alert('Error', 'Select Manufacturing Year');
    if (d.rtoType == null) return dlg.alert('Missing Value', 'Kindly Select RTO Type');
    if (d.paymentMode == null) return toast('Select Payment Mode', 'error');
    if (d.financeRequired == null) return dlg.alert('Error', 'Kindly Select Finance Required');
    if (datePicked == null) return dlg.alert('Error', 'Kindly Select Delivery Date.');
    setSaving(true);
    const r = await HyundaiSaveRetailCall.call({
      salesLocation: s.Location, userEmailId: s.EmailID, salesPerson: s.Username, salesPersonMobileNo: s.MobileNo, typeOfSale: t.TypeOfSale,
      customerName: t.CustomerName, customerMobileNo: t.Mobile, eMailId: t.Email, fuelType: t.Fuel, model: t.Model, variant: t.Variant,
      vehicleExchange: d.vehicleExchange, financeRequired: d.financeRequired, entryDate: t.EntryDate, fatherName: t.SO, pinCode: tryParseInt(t.Pin),
      pANNumber: t.PAN, registrationAddress: t.RegAddress, state: d.state, customerAltNo: tryParseInt(t.AltNo), aadharNumber: tryParseInt(t.Aadhar),
      gSTINNumber: t.GSTIN, corporateDiscount: d.corpDiscount, color: t.Colors, rTOType: d.rtoType, exchangeModel: t.ExchangeModel,
      exchangeAmount: tryParseInt(t.ExchangeAmount), exchangeKM: tryParseInt(t.ExchangeKM), insuranceType: d.insuranceType,
      bookingAmount: tryParseInt(t.BookingAmount), discountAmount: tryParseInt(t.Discount), paymentModeList: d.paymentMode, transactionNo: t.TxnNo,
      financeBank: d.financeBank, financeAmount: tryParseInt(t.FinanceAmount), remarks: t.Remarks, mFGYear: d.mfgYear, typeOfCustomer: d.typeOfCustomer,
      sot: d.sot, myConvenience: d.myConvenience, ownership: d.ownership, receiptNo: t.TxnNo, chassisNo: t.ChassisNo, bookingNo: t.BookingNo,
      extendedWarrantyType: d.ewType, deliveryDate: dartDateToString(datePicked), brand: s.brand,
      essentialKit: d.essentialKit == null ? null : String(d.essentialKit), occupation: d.occupation, nomineeName: t.NomineeName,
      nomineeAge: tryParseInt(t.NomineeAge), nomineeRelation: d.nomineeRelation, userRole: s.Role, selectedPaidAccessoriesJson: selPaidJson,
      userId: s.UserID, corporateCategory: d.corporateCategory, accessoriesListJson: selectedAccessoriesJson(d.accessoryList),
      additionalExchangeBonus: tryParseInt(t.AddExchBonus), scrapageRCDiscount: tryParseInt(t.RCValue), exchangeDiscount: d.exchangeDiscount,
      scrapAge: d.scrapage, regNo: t.RegNo, loyaltyType: d.loyaltyType, addService: d.addService,
    });
    if (HyundaiSaveRetailCall.status(r.jsonBody)) {
      await UpdateDocumentsCall.call({
        salesLocation: s.Location, bookingNo: t.BookingNo, brand: s.brand, photo: files.pan, aadharCard: files.aadhar, bookingForm: files.dealForm,
        entryType: 'Booking', userId: s.UserID, userEmailId: s.EmailID, page: 'Add Retail',
      });
      setSaving(false);
      go('/myRetail', {}, { replace: true });
    } else { setSaving(false); toast(String(jf(r.jsonBody, '$.data.msg') ?? ''), 'error'); }
  };

  if (!ready || master.loading) return (<><TopBar back title="Add Retail" right={<BrandLogo />} /><Page><SkeletonList n={6} /></Page></>);

  const I = makeInput(t, setT, errors);
  const S = makeSelect(d, setD);
  const sd = (k) => (v) => setD((x) => ({ ...x, [k]: v }));
  const corporate = d.typeOfCustomer === 'Corporate';
  const b = s.brand;
  const addServiceOpts = b === 'Hyundai' ? MasterListCall.hyundaiAddservice(M) : b === 'Kia' ? MasterListCall.addservice(M) : MasterListCall.mGAddService(M);
  const fin = d.financeRequired !== 'Cash';
  const clearSel = (k, label, options) => (
    <Clearable label={label} onClear={() => sd(k)(null)}>
      <Select options={options || []} value={d[k] ?? ''} onChange={(e) => sd(k)(e.target.value === '' ? null : e.target.value)} />
    </Clearable>
  );

  return (
    <>
      <TopBar back title="Add Retail" sub={t.BookingNo ? `Booking #${t.BookingNo}` : undefined} right={<BrandLogo />} />
      <Page>
        <div className="grid lg-split">
          <div className="stack">
            <Sec icon={UserRound} title="Customer details">
              {I('BookingNo', 'Booking No', { readOnly: true, required: true })}
              {I('ChassisNo', 'Chassis No', { readOnly: b !== 'MG', required: true, filter: upper(17, true) })}
              {I('EntryDate', 'Entry Date', { readOnly: true, required: true })}
              {I('CustomerName', 'Customer Name', { required: true })}
              {I('SO', 'S/O or D/O or W/O', { required: true })}
              {I('Mobile', 'Customer Mobile No', { readOnly: true, required: true, filter: digits(10), numeric: true })}
              {I('Email', 'Customer Email ID', { required: true })}
              {I('AltNo', 'Customer Alt No', { filter: digits(10), numeric: true })}
              {I('PAN', 'PAN Number', { required: true, filter: upper(10) })}
              {!corporate && I('Aadhar', 'Aadhar Number', { filter: digits(12), numeric: true })}
              {corporate && I('GSTIN', 'GSTIN', { filter: upper(15) })}
              {I('NomineeName', 'Nominee Name', { filter: maxLen(15) })}
              {I('NomineeAge', 'Nominee Age', { filter: maxLen(15) })}
              {S('nomineeRelation', 'Nominee Relationship', RELATIONS)}
              {S('occupation', 'Occupation', OCCUPATIONS)}
              {S('typeOfCustomer', 'Type of Customer', ['Normal', 'Corporate'], { required: true })}
              {corporate && b !== 'MG' && S('corporateCategory', 'Corporate Category', MasterListCall.corporateCategory(M), { ph: ' Corporate Category' })}
            </Sec>

            <Sec icon={Landmark} title="Registration">
              <Full>{I('RegAddress', 'Registration Address', { required: true })}</Full>
              {S('state', 'State', s.StateList, { required: true })}
              {I('Pin', 'Pin Code', { required: true, filter: digits(6), numeric: true })}
              {S('mfgYear', 'MFG Year', MasterListCall.mfgYear(M), { required: true })}
              {S('rtoType', 'Select RTO', ['Normal', 'Temporary'], { required: true })}
            </Sec>

            <Sec icon={Car} title="Vehicle">
              {I('TypeOfSale', 'Type of Sale', { readOnly: true, required: true })}
              {I('Fuel', 'Fuel', { readOnly: true, required: true })}
              {I('Model', 'Model', { readOnly: true, required: true })}
              {I('Variant', 'Variant', { readOnly: true, required: true })}
              {I('Colors', 'Colors', { readOnly: true, required: true })}
            </Sec>

            <Sec icon={ShieldCheck} title="Accessories, insurance & add-ons">
              <Full>
                <Clearable label="Select Paid Accessories" onClear={() => sd('accessoryList')(null)}>
                  <MultiSelect placeholder={acc.loading ? 'Loading…' : 'Select Paid Accessories'} value={d.accessoryList} onChange={sd('accessoryList')}
                    options={paid.map((a) => ({ value: String(a.parts_no), label: a.description, extra: a.mrp != null ? inr(a.mrp) : null }))} />
                </Clearable>
              </Full>
              {clearSel('addService', 'Select Add Service', addServiceOpts)}
              {clearSel('insuranceType', 'Insurance Type', MasterListCall.insuranceType(M))}
              {clearSel('ewType', 'EW Type', MasterListCall.extendedWarranty(M))}
              {clearSel('loyaltyType', 'Loyalty Type', MasterListCall.loyaltyType(M))}
              {b === 'Hyundai' && <Sw label="SOT" value={d.sot} onChange={sd('sot')} />}
              {b === 'Kia' && <Sw label="My Convenience Plus" value={d.myConvenience} onChange={sd('myConvenience')} />}
              <Sw label="Scrap Age" value={d.scrapage} onChange={sd('scrapage')} />
              <Sw label="Essential KIT" value={d.essentialKit} onChange={sd('essentialKit')} />
              {corporate && <Sw label="Corporate Discount" value={d.corpDiscount} onChange={sd('corpDiscount')} />}
            </Sec>

            <Sec icon={Repeat} title="Exchange">
              <Sw label="Vehicle Exchange" value={d.vehicleExchange} onChange={sd('vehicleExchange')} />
              {d.vehicleExchange === true && <>
                <Sw label="Exchange Discount" value={d.exchangeDiscount} onChange={sd('exchangeDiscount')} />
                {S('ownership', 'Ownership', s.OwnershipType)}
                {I('ExchangeModel', 'Exchange Model')}
                {I('ExchangeKM', 'Exchange KM', { numeric: true })}
                {I('RegNo', 'Registration No')}
                {I('ExchangeAmount', 'Exchange Amount', { numeric: true })}
              </>}
            </Sec>

            <Sec icon={BadgeIndianRupee} title="Payment & delivery">
              {d.exchangeDiscount === true && b === 'Hyundai' && I('AddExchBonus', 'Additional Exchange Bonus', { filter: digits(12), numeric: true })}
              {I('Discount', 'Discount Amount', { readOnly: true })}
              {d.scrapage === true && I('RCValue', 'Scrapage RC Value', { readOnly: true })}
              {I('BookingAmount', 'Booking Amount', { readOnly: true, required: true })}
              {S('paymentMode', 'Payment Mode List', MasterListCall.paymentMode(M), { required: true })}
              {I('TxnNo', 'Transaction/Receipt/Cheque No.', { required: true })}
              {S('financeRequired', 'Finance Required', ['Cash', 'In House', 'Out House'], { required: true })}
              {fin && I('FinanceAmount', 'Finance Amount', { numeric: true })}
              {S('financeBank', 'Finance Bank', MasterListCall.preferredBank(M))}
              <Field label="Tentative Delivery Date" required>
                <Input type="date" min={toDateInput(new Date())} max="2050-01-01" value={toDateInput(datePicked)}
                  onChange={(e) => setDatePicked(fromDateInput(e.target.value) ?? (datePicked != null ? new Date() : null))} />
              </Field>
              <Full><Field label="Remarks" required error={errors.Remarks}><Textarea value={t.Remarks} onChange={(e) => setT((x) => ({ ...x, Remarks: e.target.value }))} /></Field></Full>
            </Sec>

            <Card className="form-sec">
              <h4><FileUp size={16} />Documents</h4>
              <div className="grid md-g3">
                <Upload label="Upload Aadhar Card" file={files.aadhar} onChange={(f) => setFiles((x) => ({ ...x, aadhar: f }))} />
                <Upload label="Upload PAN Card" file={files.pan} onChange={(f) => setFiles((x) => ({ ...x, pan: f }))} />
                <Upload label="Upload Deal Form" file={files.dealForm} onChange={(f) => setFiles((x) => ({ ...x, dealForm: f }))} />
              </div>
            </Card>
          </div>

          {/* Price summary — values only from GetOnRoadCall, same rows/conditions as original */}
          <div className="stack" style={{ position: 'sticky', top: 84 }}>
            <Card pad>
              <div className="row between"><h3 style={{ margin: 0, fontSize: 15 }}>On-road price</h3>{price.loading && <span className="tiny muted">Updating…</span>}</div>
              <div className="mt12">
                <PriceRow label="Ex Showroom" v={G.exshowroom(P)} />
                <PriceRow label="RTO Amount" v={G.rtoamt(P)} />
                <PriceRow label="TCS" v={G.tcsamt(P)} />
                <PriceRow label="Insurance Amount" v={G.insuranceamt(P)} />
                <PriceRow label="EW Amount" v={G.ewmt(P)} />
                <PriceRow label="FasTag" v={G.fastag(P)} />
                <PriceRow label="Cowcess" v={G.cowcess(P)} show={b === 'MG'} />
                <PriceRow label="Statutory Charges" v={G.statuaorycharge(P)} show={b === 'Kia'} />
                <PriceRow label="My Convenience Plus Amount" v={G.myconvienence(P)} show={d.myConvenience === true} />
                <PriceRow label="SOT Amount" v={G.sotamt(P)} show={d.sot === true} />
                <PriceRow label="Essential Kit" v={G.kitamt(P)} />
                <PriceRow label="Paid Accessories Amount" v={G.accamt(P)} />
                <PriceRow label="Add Service Amount" v={G.addserviceamount(P)} />
                <PriceTotal label="Payable Amount" v={G.totalrec(P)} />
                <PriceRow label="Corprate Sch Amount" v={G.corporatedis(P)} show={d.corpDiscount === true} neg />
                <PriceRow label="Consumer Sch Amount" v={G.consumerdis(P)} neg />
                <PriceRow label="Exchange Bonus" v={G.exchangbonus(P)} show={d.exchangeDiscount === true && b !== 'Hyundai'} neg />
                <PriceRow label="Scarpage Bonus" v={G.scrapagebonus(P)} show={d.scrapage === true} neg />
                <PriceRow label="Loyalty Bonus" v={G.loyaltybonus(P)} show={b === 'Kia' && d.loyaltyType != null && d.loyaltyType !== ''} neg />
                <PriceRow label="Additional Exchange Bonus" v={t.AddExchBonus || '0'} show={d.exchangeDiscount === true && b === 'Hyundai'} neg />
                <PriceRow label="Discount Amount" v={t.Discount || '0'} neg />
                <PriceRow label="Scrapage RC Value" v={t.RCValue || '0'} show={d.scrapage === true} neg />
                <PriceRow label="GT Discount Amount" v={G.discountamt(P)} neg />
                <PriceTotal label="Total On Road" v={G.onroad(P)} accent />
                <PriceRow label="Booking Amount" v={t.BookingAmount || '0'} />
                <div className="price-row"><span className="muted">Balance Amount</span><span className="num b">{inr(G.balanceamt(P) ?? '0')}</span></div>
              </div>
            </Card>
            <Button block icon={Save} loading={saving} onClick={save}>Save Retail</Button>
          </div>
        </div>
      </Page>
    </>
  );
}
