// Port of pages/t_v_s_booking_detail — HyundaiBookingCall, Retail / Edit / Approve actions, same rows.
// Bugs fixed: WHATSAPP / CALL work (whatsAppURL / tel:); Edit passes the customer's email (was the logged-in user's);
// "PRC Amount" reads SOTAmount (was COW_CESS); after approval goes to the TVS approval list (was Hyundai ApprovalBookings).
import { BadgeCheck, BadgeIndianRupee, Car, FileText, Gift, Landmark, MessageCircle, Pencil, Phone, Store, UserRound } from 'lucide-react';
import { HyundaiBookingCall, HyundaiDiscountApprovalCall } from '../../api/apiCalls';
import { useAppState } from '../../state/appState';
import { whatsAppURL } from '../../lib/functions';
import { jf, useApi, useNav, useParams2 } from '../../lib/hooks';
import { Avatar, Card, Empty, KV, Page, SkeletonList, TopBar, inr, useDialog, useToast } from '../../components/ui';
import BrandLogo from '../../components/BrandLogo';
import { ActionTile, GOLD_TONE, WA_TONE, detailGetter, Ico } from './shared';

const Block = ({ icon, title, children }) => <Card className="form-sec"><h4><Ico as={icon} size={16} />{title}</h4>{children}</Card>;

export default function TVSBookingDetail() {
  const s = useAppState();
  const p = useParams2();
  const go = useNav();
  const toast = useToast();
  const dlg = useDialog();
  const bookingid = p.int('bookingid');

  const { body, loading } = useApi(() => HyundaiBookingCall.call({ bookingid, brand: s.brand, userEmailId: s.EmailID, userRole: s.Role }), [bookingid]);
  const { raw, g } = detailGetter(body);
  const amt = (k, d = '-') => inr(g(k, d));
  const C = HyundaiBookingCall;

  if (loading) return (<><TopBar back title="Booking Detail" right={<BrandLogo />} /><Page><SkeletonList n={5} /></Page></>);
  if (!jf(body, '$.data.data[:]')) return (<><TopBar back title="Booking Detail" right={<BrandLogo />} /><Page><Empty title="Booking not found" /></Page></>);

  const mobile = C.customerMobile(body);
  const common = {
    leadno: C.bookingNo(body), customername: C.customerName(body), customermobile: mobile, typeofsale: C.typeofSale(body),
    fuel: C.fuel(body), model: C.model(body), variant: C.variant(body), color: C.color(body),
  };
  const da = C.discountApproval(body);
  const showApprove = (da === 'Need Approval' && C.discountApprovalRole(body) === s.Role) || (s.Role === 'MD' && da === 'Need Approval');

  const approve = async () => {
    const ok = await dlg.confirm('Discount Approval', 'Are you sure to get approval', 'Reject', 'Approve');
    const status = ok ? 'Approve' : 'Reject';
    s.update({ discountApproval: status });
    const r = await HyundaiDiscountApprovalCall.call({
      bookingId: String(bookingid), userEmailId: s.EmailID, brand: s.brand, discountStatus: status, userRole: s.Role, userId: s.UserID,
    });
    if (HyundaiDiscountApprovalCall.status(r.jsonBody)) go('/myBookingsTVS', { approval: true, bkstatus: 'Approval' }, { replace: true });
    else toast('Unable to Process', 'error');
  };

  const bookingNo = C.bookingNo(body) ?? 'Booking No';
  return (
    <>
      <TopBar back title="Booking Detail" sub={`#${bookingNo}`} right={<BrandLogo />} />
      <Page>
        <div className="grid lg-split">
          <div className="stack">
            <div className="hero">
              <div className="row" style={{ gap: 14, position: 'relative', zIndex: 1 }}>
                <Avatar name={raw('Customer_Name')} lg />
                <div style={{ minWidth: 0 }}>
                  <div className="eyebrow">TVS Booking · {bookingNo}</div>
                  <h2 className="ellipsis">{g('Customer_Name')}</h2>
                  <div style={{ color: '#B5D6DC' }} className="small">{g('Customer_Mobile_No')} · {g('E_mail_id')}</div>
                </div>
              </div>
              <div className="row wrap mt16" style={{ position: 'relative', zIndex: 1, gap: 8 }}>
                <span className="badge" style={{ background: 'rgba(255,255,255,.12)', color: '#fff' }}><Car size={12} /> {C.model(body) ?? '-'} {C.variant(body) ?? ''}</span>
                <span className="badge gold">{C.color(body) ?? '-'}</span>
                {da && <span className="badge warning">{da}</span>}
              </div>
            </div>

            <div className="grid g4">
              <ActionTile icon={MessageCircle} label="WHATSAPP" tone={WA_TONE} onClick={() => window.open(whatsAppURL(mobile), '_blank')} />
              <ActionTile icon={Phone} label="CALL" onClick={() => window.open(`tel:${mobile}`)} />
              {raw('Show_Retail') != null && (
                <ActionTile icon={Store} label="Retail" tone={GOLD_TONE} onClick={() => go('/tVSRetail', { ...common, leadid: 0, retailid: bookingid })} />
              )}
              <ActionTile icon={Pencil} label="Edit" onClick={() => go('/tVSEdit', { ...common, cemailid: C.customerEmailId(body), bookingid })} />
              {showApprove && <ActionTile icon={BadgeCheck} label="Approve" tone={GOLD_TONE} onClick={approve} />}
            </div>

            <Block icon={UserRound} title="Customer">
              <KV two items={[
                ['Lead No', bookingNo], ['Entry Date', g('Entry_Date', 'DD/MM/YY')], ['SC Name', g('Sales_Person')], ['Customer Name', g('Customer_Name')],
                ['Customer Mobile No', g('Customer_Mobile_No')], ['Email Id', g('E_mail_id')], ['PAN Number', g('PAN_Number')], ['Aadhar Number', g('Aadhar_Number')],
                ['Address', g('Registration_Address')], ['State', g('State')], ['Pin Code', g('Pin_Code')],
              ]} />
            </Block>
            <Block icon={Car} title="Vehicle & options">
              <KV two items={[
                ['RTO Type', g('RTO_Type')], ['Model', C.model(body) ?? '-'], ['Variant', C.variant(body) ?? '-'], ['Color', C.color(body) ?? '-'],
                ['PRC', g('SOT_Text')], ['Essential KIT', g('Essential_Kit_Text')], ['Finance Required', g('Finance_Required')], ['Insurance Type', g('Insurance_Type')],
              ]} />
            </Block>
          </div>

          <div className="stack">
            <Block icon={BadgeIndianRupee} title="Price breakup">
              <KV items={[
                ['ExShowroom', amt('Ex_Showroom')], ['RTO Amount', amt('RTO_Amount')], ['Insurance Amount', amt('Insurance_Amount')],
                ['Accessory Amount', amt('Fast_Tag', '0')], ['CowCess', inr(C.cowCess(body) || '0')], ['PRC Amount', amt('SOTAmount')],
                ['Essential KIT Amount', amt('FOC_Accessrioes')], ['Handling Charges', amt('TCS_Amount')], ['Total Rec Amount', amt('Total_Rec_Amount')],
              ]} />
            </Block>
            <Block icon={Gift} title="Discounts">
              <KV items={[
                ['Discount Amount', amt('Discount_Amount', '0')], ['RC Discount Amount', amt('RC_Discount', '0')], ['EMPS', amt('Consumer_Sch_Amount')],
                ['HSRP', amt('StatuoryCharges', '0')], ['GT Discount Amount', amt('GT_Discount_Amount')],
              ]} />
              <div className="price-row total" style={{ color: 'var(--brand-700)' }}><span>Total On Road</span><span className="num">{amt('Total_On_Road_Price')}</span></div>
            </Block>
            <Block icon={Landmark} title="Payment & finance">
              <KV items={[
                ['Booking Amount', amt('Booking_Amount', '0')], ['Payment Mode', g('Payment_Mode_List')], ['Transaction No', g('Transaction_No', '0')],
                ['Balance Amount', amt('Balance_Amount')], ['Gift Card Amount', amt('Exchange_Amount')], ['File Charges', amt('Additional_Exchange_Bonus')],
                ['Hypo Amount', amt('Coating_Amount')], ['Finance Amount', amt('Finance_Amount')], ['Finance Bank', g('Finance_Bank')],
              ]} />
            </Block>
            <Block icon={FileText} title="Remarks">
              <div className="small" style={{ whiteSpace: 'pre-wrap' }}>{g('Remarks', 'Remark')}</div>
            </Block>
          </div>
        </div>
      </Page>
    </>
  );
}
