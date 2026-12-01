// Port of pages/retail_detail — HyundaiRetailCall, Approval + Incentive Request chains, same rows & brand conditions.
// Bugs fixed: "SOT Amount" reads SOTAmount (was COW_CESS); WHATSAPP / CALL tiles work (whatsAppURL / tel:).
// "My Convenience Plus Amount" still reads FOC_Accessrioes (no dedicated key is known for the retail record).
import { BadgeCheck, BadgeIndianRupee, Car, FileText, Gift, Landmark, MessageCircle, Phone, Repeat, ShieldCheck, UserRound } from 'lucide-react';
import { HyundaiRetailApprovalCall, HyundaiRetailCall, IncentiveRequestCall } from '../../api/apiCalls';
import { useAppState } from '../../state/appState';
import { jf, useApi, useParams2 } from '../../lib/hooks';
import { Avatar, Card, Empty, KV, Page, SkeletonList, TopBar, inr, useDialog, useToast } from '../../components/ui';
import BrandLogo from '../../components/BrandLogo';
import { whatsAppURL } from '../../lib/functions';
import { ActionTile, GOLD_TONE, WA_TONE, detailGetter, Ico } from './shared';

const Block = ({ icon, title, children }) => (
  <Card className="form-sec"><h4><Ico as={icon} size={16} />{title}</h4>{children}</Card>
);

export default function RetailDetail() {
  const s = useAppState();
  const p = useParams2();
  const toast = useToast();
  const dlg = useDialog();
  const retailid = p.int('retailid');
  const U = { brand: s.brand, userEmailId: s.EmailID, userRole: s.Role, userId: s.UserID };

  const { body, loading, reload } = useApi(() => HyundaiRetailCall.call({
    userEmailId: s.EmailID, userRole: s.Role, retailid, brand: s.brand,
  }), [retailid]);
  const { raw, g } = detailGetter(body);
  const amt = (k, d = '-') => inr(g(k, d));
  const C = HyundaiRetailCall;

  // goNamed('RetailDetail', retailid) == reload this page
  const approval = async () => {
    const ok = await dlg.confirm('Discount Approval', 'Are you sure to get approval', 'Reject', 'Approve');
    const status = ok ? 'Approve' : 'Reject';
    s.update({ retailApproval: status });
    const r = await HyundaiRetailApprovalCall.call({ retailId: String(retailid), approvalStatus: status, ...U });
    if (HyundaiRetailApprovalCall.status(r.jsonBody)) reload();
    else toast('Unable to Process', 'error');
  };

  const incentive = async () => {
    const ok = await dlg.confirm('Send Incentive Request', 'Are you sure to send incentive request.', 'Cancel', 'Yes');
    if (ok) {
      const r = await IncentiveRequestCall.call({ retailId: String(retailid), userEmailId: s.EmailID, incentiveRequest: true, brand: s.brand, userRole: s.Role, userId: s.UserID });
      if (jf(r.jsonBody, '$.success')) reload();
      else toast('Unable to Process', 'error');
    } else toast('Cancel');
  };

  if (loading && !body) return (<><TopBar back title="Retail Detail" right={<BrandLogo />} /><Page><SkeletonList n={5} /></Page></>);
  if (!jf(body, '$.data.data[:]')) return (<><TopBar back title="Retail Detail" right={<BrandLogo />} /><Page><Empty title="Retail not found" /></Page></>);

  const b = s.brand;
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
                  <div className="eyebrow">Retail · {bookingNo}</div>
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

            <div className="grid g4">
              <ActionTile icon={MessageCircle} label="WHATSAPP" tone={WA_TONE} onClick={() => window.open(whatsAppURL(raw('Customer_Mobile_No')), '_blank')} />
              <ActionTile icon={Phone} label="CALL" onClick={() => window.open(`tel:${raw('Customer_Mobile_No')}`)} />
              {s.Role !== 'SC' && <ActionTile icon={BadgeCheck} label="Approval" onClick={approval} tone={GOLD_TONE} />}
              {C.incentiveBtn(body) === 1 && <ActionTile icon={Gift} label={'Incentive\nRequest'} onClick={incentive} tone={GOLD_TONE} />}
            </div>

            <Block icon={UserRound} title="Customer">
              <KV two items={[
                ['Booking No', bookingNo], ['Chassis No', g('Chassis_No')], ['Entry Date', g('Entry_Date', 'DD/MM/YY')], ['SC Name', g('Sales_Person')],
                ['Customer Name', g('Customer_Name')], ['Customer Mobile No', g('Customer_Mobile_No')], ['Email Id', g('E_mail_id')],
                ['PAN Number', g('PAN_Number')], ['Aadhar Number', g('Aadhar_Number')], ['GSTIN', g('GSTIN_Number')],
                ['Nominee Name', g('Nominee_Name')], ['Nominee Age', g('Nominee_Age')], ['Nominee Relation', g('Nominee_Relation')],
                ['Occupation', g('Occupation')], ['Customer Type', g('Type_of_Customer')], ['Corporate Category', g('Corporate_Category')],
              ]} />
            </Block>

            <Block icon={Car} title="Vehicle & options">
              <KV two items={[
                ['MFG Year', g('MFG_Year')], ['Type of Sales', g('Type_of_sale')], ['RTO Type', g('RTO_Type')], ['Fuel', g('Fuel_Type')],
                ['Model', g('model')], ['Variant', g('variant')], ['Color', g('color')],
                b === 'JScoretech' && ['ITR', g('ITR')],
                ['Corporate Discount', g('Corporate_Discount_Text')],
                b === 'Hyundai' && ['SOT', g('SOT_Text')],
                b === 'Kia' && ['My Convenience Plus', g('My_Convienence_Text')],
                ['Essential KIT', g('Essential_Kit_Text')], ['Vehicle Exchange', g('Vehicle_Exchange_Text')], ['Finance Required', g('Finance_Required')],
              ]} />
              <div className="field mt12">
                <label>Accessories</label>
                <div className="small" style={{ background: 'var(--surface-2)', borderRadius: 12, padding: '10px 12px', whiteSpace: 'pre-wrap' }}>{g('Accessories_List')}</div>
              </div>
            </Block>

            <Block icon={ShieldCheck} title="Insurance & warranty">
              <KV two items={[['Insurance Type', g('Insurance_Type')], ['EW Type', g('Extended_Warranty_Type')], ['Loyalty Type', g('loyalty_type')]]} />
            </Block>

            <Block icon={Repeat} title="Exchange">
              <KV two items={[
                ['OwnerShip', g('First_Owner')], ['Exchange Model', g('Exchange_Model')], ['Exchange KM', g('Exchange_KM')], ['Registration No', g('Reg_No')],
                b !== 'Hyundai' && ['Exchange Bonus', amt('Exchange_discount_Amount')],
                b === 'Hyundai' && ['Additional Exchange Bonus', amt('Additional_Exchange_Bonus')],
                ['Exchange Vehicle Amount', amt('Exchange_Amount')],
              ]} />
            </Block>
          </div>

          <div className="stack">
            <Block icon={BadgeIndianRupee} title="Price breakup">
              <KV items={[
                ['ExShowroom', amt('Ex_Showroom')], ['RTO Amount', amt('RTO_Amount')], ['TCS', amt('TCS_Amount')], ['Insurance Amount', amt('Insurance_Amount')],
                ['EW Amount', amt('Extended_Warranty_Amount')], ['FasTag', amt('Fast_Tag', '0')],
                b === 'MG' && ['CowCess', inr(C.cowcess(body) || '0')],
                b === 'Hyundai' && ['SOT Amount', amt('SOTAmount')],
                ['Accessories Amount', amt('Accessories_Amount')], ['Essential KIT Amount', amt('FOC_Accessrioes')],
                b === 'Kia' && ['My Convenience Plus Amount', amt('FOC_Accessrioes')],
                ['Total Rec Amount', amt('Total_Rec_Amount')],
              ]} />
            </Block>
            <Block icon={Gift} title="Discounts">
              <KV items={[
                ['Discount Amount', amt('Discount_Amount', '0')], ['RC Scrapage Value', amt('Scrapage_RC_Discount', '0')], ['Scrapage Bonus', amt('Scrapage_Bonus', '0')],
                ['Corporate Sch Amount', amt('Corporate_Sch_Amount', '0')], ['Consumer Sch Amount', amt('Consumer_Sch_Amount')],
                b === 'Kia' && ['Loyalty Bonus', amt('loyalty_amount', '0')],
                b === 'Kia' && ['Statuory Charges', amt('Statuory_Charges', '0')],
                ['GT Discount Amount', amt('GT_Discount_Amount')],
              ]} />
              <div className="price-row total" style={{ color: 'var(--brand-700)' }}><span>Total On Road</span><span className="num">{amt('Total_On_Road_Price')}</span></div>
            </Block>
            <Block icon={Landmark} title="Payment & finance">
              <KV items={[
                ['Booking Amount', amt('Booking_Amount', '0')], ['Payment Mode', g('Payment_Mode_List')], ['Transaction No', g('Transaction_No', '0')],
                ['Balance Amount', amt('Balance_Amount')], ['Finance Amount', amt('Finance_Amount')], ['Finance Bank', g('Finance_Bank')],
                ['Delivery Date', g('Delivery_Date')],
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
