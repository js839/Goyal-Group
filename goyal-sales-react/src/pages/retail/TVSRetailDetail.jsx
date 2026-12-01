// Port of pages/t_v_s_retail_detail — HyundaiRetailCall, same rows (no brand-conditional rows, no Approval/Incentive).
// Bugs fixed: WHATSAPP / CALL work (whatsAppURL / tel:); "PRC Amount" reads SOTAmount (was COW_CESS).
import { BadgeIndianRupee, Car, FileText, Gift, Landmark, MessageCircle, Phone, UserRound } from 'lucide-react';
import { HyundaiRetailCall } from '../../api/apiCalls';
import { useAppState } from '../../state/appState';
import { whatsAppURL } from '../../lib/functions';
import { jf, useApi, useParams2 } from '../../lib/hooks';
import { Avatar, Card, Empty, KV, Page, SkeletonList, TopBar, inr } from '../../components/ui';
import BrandLogo from '../../components/BrandLogo';
import { ActionTile, WA_TONE, detailGetter, Ico } from './shared';

const Block = ({ icon, title, children }) => <Card className="form-sec"><h4><Ico as={icon} size={16} />{title}</h4>{children}</Card>;

export default function TVSRetailDetail() {
  const s = useAppState();
  const p = useParams2();
  const retailid = p.int('retailid');
  const { body, loading } = useApi(() => HyundaiRetailCall.call({ userEmailId: s.EmailID, userRole: s.Role, retailid, brand: s.brand }), [retailid]);
  const { raw, g } = detailGetter(body);
  const amt = (k, d = '-') => inr(g(k, d));
  const C = HyundaiRetailCall;

  if (loading) return (<><TopBar back title="Retail Detail" right={<BrandLogo />} /><Page><SkeletonList n={5} /></Page></>);
  if (!jf(body, '$.data.data[:]')) return (<><TopBar back title="Retail Detail" right={<BrandLogo />} /><Page><Empty title="Retail not found" /></Page></>);

  const mobile = raw('Customer_Mobile_No');
  const bookingNo = C.bookingNo(body) ?? 'Booking No';
  return (
    <>
      <TopBar back title="Retail Detail" sub={`#${bookingNo}`} right={<BrandLogo />} />
      <Page>
        <div className="grid lg-split">
          <div className="stack">
            <div className="hero">
              <div className="row" style={{ gap: 14, position: 'relative', zIndex: 1 }}>
                <Avatar name={raw('Customer_Name')} lg />
                <div style={{ minWidth: 0 }}>
                  <div className="eyebrow">TVS Retail · {bookingNo}</div>
                  <h2 className="ellipsis">{g('Customer_Name')}</h2>
                  <div style={{ color: '#B5D6DC' }} className="small">{g('Customer_Mobile_No')} · {g('E_mail_id')}</div>
                </div>
              </div>
              <div className="row wrap mt16" style={{ position: 'relative', zIndex: 1, gap: 8 }}>
                <span className="badge" style={{ background: 'rgba(255,255,255,.12)', color: '#fff' }}><Car size={12} /> {g('model')} {g('variant')}</span>
                <span className="badge gold">{g('color')}</span>
                <span className="badge" style={{ background: 'rgba(255,255,255,.12)', color: '#fff' }}>Chassis {g('Chassis_No')}</span>
              </div>
            </div>

            <div className="grid g2">
              <ActionTile icon={MessageCircle} label="WHATSAPP" tone={WA_TONE} onClick={() => window.open(whatsAppURL(mobile), '_blank')} />
              <ActionTile icon={Phone} label="CALL" onClick={() => window.open(`tel:${mobile}`)} />
            </div>

            <Block icon={UserRound} title="Customer">
              <KV two items={[
                ['Lead No', bookingNo], ['Chassis No', g('Chassis_No')], ['Entry Date', g('Entry_Date', 'DD/MM/YY')], ['SC Name', g('Sales_Person')],
                ['Customer Name', g('Customer_Name')], ['Customer Mobile No', g('Customer_Mobile_No')], ['Email Id', g('E_mail_id')],
                ['PAN Number', g('PAN_Number')], ['Aadhar Number', g('Aadhar_Number')], ['Source', g('Source')],
              ]} />
            </Block>
            <Block icon={Car} title="Vehicle & options">
              <KV two items={[
                ['RTO Type', g('RTO_Type')], ['Model', g('model')], ['Variant', g('variant')], ['Color', g('color')], ['Engine No', g('Occupation')],
                ['PRC', g('SOT_Text')], ['Essential KIT', g('Essential_Kit_Text')], ['Finance Required', g('Finance_Required')], ['Insurance Type', g('Insurance_Type')],
              ]} />
            </Block>
          </div>

          <div className="stack">
            <Block icon={BadgeIndianRupee} title="Price breakup">
              <KV items={[
                ['ExShowroom', amt('Ex_Showroom')], ['RTO Amount', amt('RTO_Amount')], ['Insurance Amount', amt('Insurance_Amount')],
                ['Accessory Amount', amt('Fast_Tag', '0')], ['CowCess', inr(C.cowcess(body) || '0')], ['PRC Amount', amt('SOTAmount')],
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
                ['Hypo Amount', amt('Coating_Amount')], ['Finance Amount', amt('Finance_Amount')], ['Disbursed Amount', amt('Disbursed_Amount')],
                ['Finance Bank', g('Finance_Bank')],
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
