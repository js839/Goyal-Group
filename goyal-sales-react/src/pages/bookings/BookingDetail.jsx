// Port of pages/booking_detail — HyundaiBookingCall (page 'BookingDetail'), same action-button visibility rules,
// Approval / Verify chains and detail rows. Original bugs fixed: WhatsApp uses functions.whatsAppURL,
// "My Convenience Plus Amount" reads My_Convenience_Amount (SOTAmount only if that key is absent),
// Approval Remark is display-only, nulls never render as "null".
import { createElement } from 'react';
import {
  BadgeCheck, BadgeIndianRupee, Car, ClipboardCheck, FileText, Landmark, MessageCircle, Pencil, Phone, Repeat,
  ShieldCheck, Store, UserRound, XCircle, Target,
} from 'lucide-react';
import { HyundaiBookingCall, HyundaiDiscountApprovalCall, HyundaiDiscountVerifyCall } from '../../api/apiCalls';
import { useAppState } from '../../state/appState';
import { whatsAppURL } from '../../lib/functions';
import { jf, useApi, useNav, useParams2 } from '../../lib/hooks';
import { vod } from '../../lib/dart';
import { Avatar, Badge, Card, Field, KV, Page, SkeletonList, Textarea, TopBar, inr, useDialog, useToast } from '../../components/ui';
import BrandLogo from '../../components/BrandLogo';
import { jsonText } from './bookingUtils';



const Sec = ({ icon, title, right, children }) => (
  <Card className="form-sec">
    <h4 style={{ justifyContent: 'space-between' }}><span className="row" style={{ gap: 8 }}>{createElement(icon, { size: 16 })}{title}</span>{right}</h4>
    {children}
  </Card>
);

const Action = ({ icon, label, onClick, tone }) => (
  <Card hover className="tile bd-action" onClick={onClick}>
    <div className="ico" style={tone}>{createElement(icon, { size: 20 })}</div><div className="t">{label}</div>
  </Card>
);

export default function BookingDetail() {
  const s = useAppState();
  const p = useParams2();
  const go = useNav();
  const toast = useToast();
  const dlg = useDialog();
  const bookingid = p.int('bookingid');

  const { body, loading } = useApi(() => HyundaiBookingCall.call({
    userEmailId: s.EmailID, userRole: s.Role, bookingid, brand: s.brand, userId: s.UserID, page: 'BookingDetail',
  }), [bookingid]);

  const raw = (k) => jf(body, `$.data.data[:].${k}`);
  // valueOrDefault<String>(getJsonField(...)?.toString(), d)
  const g = (k, d = '-') => { const v = raw(k); return vod(v == null ? null : String(v), d); };
  const amt = (k, d = '0') => inr(g(k, d));

  const mobile = vod(raw('Customer_Mobile_No') == null ? null : String(raw('Customer_Mobile_No')), '');
  const rec0 = jf(body, '$.data.data[0]');
  const myConvKey = rec0 && typeof rec0 === 'object' && rec0.My_Convenience_Amount !== undefined ? 'My_Convenience_Amount' : 'SOTAmount';
  const discountApproval = raw('Discount_Approval');

  // ---------- action chains ----------
  const approval = async () => {
    const ok = await dlg.confirm('Discount Approval', 'Are you sure to get approval', 'Reject', 'Approve');
    const status = ok ? 'Approve' : 'Reject';
    s.update({ discountApproval: status });
    const r = await HyundaiDiscountApprovalCall.call({
      bookingId: String(bookingid), userEmailId: s.EmailID, brand: s.brand, discountStatus: status, userRole: s.Role, userId: s.UserID,
    });
    if (HyundaiDiscountApprovalCall.status(r.jsonBody)) go('/approvalBookings', { approval: true, bkstatus: 'Approval' }, { replace: true });
    else toast('Unable to Process', 'error');
  };

  const verify = async () => {
    const ok = await dlg.confirm('Discount Verification', 'Are you sure to get verify this booking', 'Reject', 'Approve');
    const status = ok ? 'Approve' : 'Reject';
    s.update({ discountVerify: status });
    const r = await HyundaiDiscountVerifyCall.call({
      bookingId: String(bookingid), userEmailId: s.EmailID, brand: s.brand, verificationStatus: status, userRole: s.Role, userId: s.UserID,
    });
    if (HyundaiDiscountVerifyCall.status(r.jsonBody)) go('/approvalBookings', { approval: true, bkstatus: 'Approval' }, { replace: true });
    else toast('Unable to Process', 'error');
  };

  if (loading) return (<><TopBar back title="Booking Detail" right={<BrandLogo />} /><Page><SkeletonList n={5} /></Page></>);

  const showApprovalBtn = (discountApproval === 'Need Approval' && raw('Discount_Approval_Role') === s.Role) || (s.Role === 'MD' && discountApproval === 'Need Approval');
  const showRetail = raw('Show_Retail') != null;
  const showCancel = raw('Show_Retail') == null && s.Level >= 3;
  const showEdit = raw('Chassis_No') == null && s.Level >= 3;
  const showVerify = raw('Approved') === 'Need Approval' && raw('Manager_Approval_Role') === s.Role;
  const mdNeedApproval = s.Role === 'MD' && discountApproval === 'Need Approval';
  const notTVS = s.brand !== 'TVS';
  const notCash = g('Finance_Required') !== 'Cash';

  const approvalRows = [
    mdNeedApproval && ['GM Verification', g('Verification_Status')],
    s.Level <= 4 && ['Discount Approval', <Badge key="da" tone={discountApproval === 'Need Approval' ? 'warning' : undefined}>{g('Discount_Approval')}</Badge>],
    mdNeedApproval && ['Approval By', g('Discount_Approval_Role')],
  ].filter(Boolean);

  const priceRows = [
    ['ExShowroom', amt('Ex_Showroom')],
    ['RTO Amount', amt('RTO_Amount')],
    ['TCS', amt('TCS_Amount')],
    ['Insurance Amount', amt('Insurance_Amount')],
    ['EW Amount', amt('Extended_Warranty_Amount')],
    ['FasTag', amt('Fast_Tag')],
    s.brand === 'MG' && ['CowCess', amt('COW_CESS')],
    s.brand === 'Hyundai' && ['SOT Amount', amt('SOTAmount')],
    s.brand === 'Kia' && ['My Convenience Plus Amount', amt(myConvKey)],
    s.brand === 'Kia' && ['Statutory Charges', amt('StatutoryCharges')],
    ['Accessories Amount', amt('Accessories_Amount')],
    ['Essential Kit Amount', amt('FOC_Accessrioes')],
  ].filter(Boolean);
  const discountRows = [
    s.brand === 'Kia' && ['Loyalty Bonus', amt('loyalty_amount')],
    ['Discount Amount', amt('Discount_Amount')],
    ['Scrapage Bonus', amt('scrapage_bonus')],
    ['Scrapage RC Value', amt('scrapage_amount')],
    ['Corporate Sch Amount', amt('Corporate_Sch_Amount')],
    ['Consumer Sch Amount', amt('Consumer_Sch_Amount')],
    ['GT Discount Amount', amt('GT_Discount_Amount')],
  ].filter(Boolean);

  return (
    <>
      <TopBar back title="Booking Detail" sub={raw('Booking_No') ? `#${raw('Booking_No')}` : undefined} right={<BrandLogo />} />
      <Page>
        <div className="grid lg-split">
          <div className="stack">
            {/* ---------- hero ---------- */}
            <div className="hero">
              <div className="row" style={{ gap: 14, position: 'relative', zIndex: 1 }}>
                <Avatar name={raw('Customer_Name')} lg />
                <div style={{ minWidth: 0 }}>
                  <div className="eyebrow">Booking · Lead {g('Lead_No')}</div>
                  <h2 className="ellipsis">{g('Customer_Name')}</h2>
                  <div style={{ color: '#B5D6DC' }} className="small">{g('Customer_Mobile_No')} · {g('E_mail_id')}</div>
                </div>
              </div>
              <div className="row wrap mt16" style={{ position: 'relative', zIndex: 1, gap: 8 }}>
                <span className="badge" style={{ background: 'rgba(255,255,255,.12)', color: '#fff' }}><Car size={12} /> {g('Model', '')} {g('Variant', '')}</span>
                {raw('Color') != null && <span className="badge" style={{ background: 'rgba(255,255,255,.12)', color: '#fff' }}>{g('Color')}</span>}
                <span className="badge gold">{g('Type_of_sale', '')} · {g('Fuel_Type', '')}</span>
              </div>
              <div className="bd-hero-total">
                <div><div className="eyebrow">Total On Road</div><div className="bd-big">{amt('Total_On_Road_Price')}</div></div>
                <div style={{ textAlign: 'right' }}><div className="eyebrow">Balance</div><div className="bd-big">{amt('Balance_Amount')}</div></div>
              </div>
            </div>

            {/* ---------- action bar (same order & visibility as original) ---------- */}
            <div className="bd-actions">
              <Action icon={MessageCircle} label="WhatsApp" tone={{ background: '#E6F6F1', color: '#128C7E' }} onClick={() => window.open(whatsAppURL(mobile), '_blank')} />
              <Action icon={Phone} label="Call" onClick={() => window.open(`tel:${mobile}`)} />
              {showApprovalBtn && <Action icon={BadgeCheck} label="Approval" tone={{ background: 'var(--warning-bg)', color: 'var(--warning)' }} onClick={approval} />}
              {showRetail && (
                <Action icon={Store} label="Retail" tone={{ background: 'var(--gold-100)', color: 'var(--gold-600)' }} onClick={() => go('/retailAdd', {
                  customername: raw('Customer_Name'), customermobile: raw('Customer_Mobile_No'), typeofsale: raw('Type_of_sale'), fuel: raw('Fuel_Type'),
                  model: raw('Model'), variant: raw('Variant'), retaild: bookingid, insType: raw('Insurance_Type'),
                })} />
              )}
              {showCancel && <Action icon={XCircle} label="Cancel" tone={{ background: 'var(--danger-bg)', color: 'var(--danger)' }} onClick={() => go('/addCancellation', { bookingid })} />}
              {showEdit && (
                <Action icon={Pencil} label="Edit" onClick={() => go('/bookingEdit', {
                  customername: '', customermobile: '', typeofsale: '', fuel: '', model: '', variant: '', bookingid,
                })} />
              )}
              {showVerify && <Action icon={ClipboardCheck} label="Verify" tone={{ background: 'var(--success-bg)', color: 'var(--success)' }} onClick={verify} />}
            </div>

            {/* ---------- approval ---------- */}
            {(approvalRows.length > 0 || mdNeedApproval) && (
              <Sec icon={ShieldCheck} title="Approval">
                <KV items={approvalRows} />
                {mdNeedApproval && (
                  <Field label="Approval Remark">
                    <div className="small bl-remark" style={{ marginTop: 0 }}>{g('Approval_Remark')}</div>
                  </Field>
                )}
              </Sec>
            )}

            {/* ---------- booking ---------- */}
            <Sec icon={FileText} title="Booking">
              <KV two items={[
                ['Lead No', g('Lead_No')], ['Chassis No', g('Chassis_No')], ['Entry Date', g('Entry_Date')], ['SC Name', g('Sales_Person')],
                ['Delivery Date', g('Delivery_Date')], ['Remarks', g('Remarks')],
              ]} />
            </Sec>

            {/* ---------- customer ---------- */}
            <Sec icon={UserRound} title="Customer">
              <KV two items={[
                ['Customer Name', g('Customer_Name')], ['Customer Mobile No', g('Customer_Mobile_No')], ['Customer Alt No', g('Customer_Alt_No')],
                ['Email Id', g('E_mail_id')], ['PAN Number', g('PAN_Number')], ['Aadhar Number', g('Aadhar_Number')], ['GSTIN', g('GSTIN_Number')],
                notTVS && ['Nominee Name', g('Nominee_Name')], notTVS && ['Nominee Age', g('Nominee_Age')], notTVS && ['Nominee Relation', g('Nominee_Relation')],
                notTVS && ['Occupation', g('Occupation')], notTVS && ['Customer Type', g('Type_of_Customer')], notTVS && ['Corporate Category', g('Corporate_Category')],
              ]} />
            </Sec>

            {/* ---------- vehicle ---------- */}
            <Sec icon={Car} title="Vehicle & add-ons">
              <KV two items={[
                notTVS && ['MFG Year', g('MFG_Year')], notTVS && ['Type of Sales', g('Type_of_sale')],
                ['RTO Type', g('RTO_Type')], ['Fuel', g('Fuel_Type')], ['Model', g('Model')], ['Variant', g('Variant')], ['Color', g('Color')],
                ['Corporate Discount', g('Corporate_Discount_Text')], s.brand === 'Hyundai' && ['SOT', g('SOT_Text')],
                ['Essential KIT', g('Essential_Kit_Text')], s.brand === 'Kia' && ['My Convenience Plus', g('My_Convenience')],
                ['Vehicle Exchange', g('Vehicle_Exchange_Text')], ['Exchange Discount', g('Exchange_Discount')],
                ['Insurance Type', g('Insurance_Type')], ['EW Type', g('Extended_Warranty_Type')], ['Loyalty Type', g('loyalty_type')],
              ]} />
              <Field label="Paid Accessories :-">
                <Textarea readOnly rows={2} value={jsonText(raw('Accessories_List'))} />
              </Field>
            </Sec>
          </div>

          <div className="stack">
            {/* ---------- pricing breakdown ---------- */}
            <Sec icon={BadgeIndianRupee} title="Pricing breakdown">
              {priceRows.map(([k, v]) => <div key={k} className="price-row"><span className="muted">{k}</span><b>{v}</b></div>)}
              <div className="price-row total"><span>Total Rec Amount</span><span>{amt('Total_Rec_Amount')}</span></div>
              <div className="bd-sub">Discounts & schemes</div>
              {discountRows.map(([k, v]) => <div key={k} className="price-row"><span className="muted">{k}</span><b className="neg">{v}</b></div>)}
              <div className="price-row total"><span>Total On Road</span><span>{amt('Total_On_Road_Price')}</span></div>
            </Sec>

            {/* ---------- payment ---------- */}
            <Sec icon={ClipboardCheck} title="Payment">
              <div className="price-row"><span className="muted">Booking Amount</span><b>{amt('Booking_Amount')}</b></div>
              <div className="price-row"><span className="muted">Payment Mode</span><b>{g('Payment_Mode_List')}</b></div>
              <div className="price-row"><span className="muted">Transaction No</span><b>{g('Transaction_No', '0')}</b></div>
              <div className="price-row total"><span>Balance Amount</span><span>{amt('Balance_Amount')}</span></div>
            </Sec>

            {/* ---------- exchange ---------- */}
            <Sec icon={Repeat} title="Exchange">
              <KV items={[
                ['OwnerShip', g('First_Owner')], ['Exchange Model', g('Exchange_Model')], ['Exchange KM', g('Exchange_KM')], ['Registration No', g('Reg_No')],
                s.brand !== 'Hyundai' && ['Exchange Bonus', amt('Exchange_discount_Amount')],
                s.brand === 'Hyundai' && ['Additional Exchange Bonus', amt('Exchange_discount_Amount')],
                ['Exchange Vehicle Amount', amt('Exchange_Amount')],
              ]} />
            </Sec>

            {/* ---------- finance ---------- */}
            <Sec icon={Landmark} title="Finance" right={<Badge tone={notCash ? 'brand' : 'neutral'}>{g('Finance_Required')}</Badge>}>
              <KV items={[
                ['Finance Required', g('Finance_Required')],
                notCash && ['Finance Amount', amt('Finance_Amount')],
                notCash && ['Finance Bank', g('Finance_Bank')],
              ]} />
            </Sec>
          </div>
        </div>
      </Page>
    </>
  );
}
