// Port of pages/lead_detail — HyundaiLeadCall + HyundaiLeadBullsEyeCall, same brand conditions.
import { CalendarCheck, Car, MessageCircle, Phone, Plus, ShoppingBag, Store, ChevronRight } from 'lucide-react';
import { HyundaiLeadCall } from '../../api/apiCalls';
import { useAppState } from '../../state/appState';
import { whatsAppURL } from '../../lib/functions';
import { jf, useApi, useNav, useParams2 } from '../../lib/hooks';
import { Avatar, Badge, Button, Card, KV, Page, SectionTitle, SkeletonList, TopBar, Empty } from '../../components/ui';
import BrandLogo from '../../components/BrandLogo';

export default function LeadDetail() {
  const s = useAppState();
  const p = useParams2();
  const go = useNav();
  const leadid = p.int('leadid');
  const { body, loading } = useApi(() => HyundaiLeadCall.call({
    userEmailId: s.EmailID, leadId: String(leadid), brand: s.brand, userRole: s.Role, userId: s.UserID,
  }), [leadid]);
  const C = HyundaiLeadCall;
  const v = (fn, d = '..') => fn(body) ?? d;
  const leadNo = C.leadNo(body);
  const customerName = C.customerName(body);
  const customerMobile = C.customerMobile(body);
  const followUps = C.allFollowUp(body) || [];

  const bookParams = {
    leadno: leadNo, customername: customerName, customermobile: customerMobile, typeofsale: C.typeofSale(body),
    fuel: C.fuel(body), model: C.model(body), variant: C.variant(body), leadid,
  };


  if (loading) return (<><TopBar back title="Lead Detail" /><Page><SkeletonList n={5} /></Page></>);

  return (
    <>
      <TopBar back title="Lead Detail" sub={leadNo ? `#${leadNo}` : undefined} right={<BrandLogo />} />
      <Page>
        <div className="grid lg-split">
          <div className="stack">
            <div className="hero">
              <div className="row" style={{ gap: 14, position: 'relative', zIndex: 1 }}>
                <Avatar name={customerName} lg />
                <div style={{ minWidth: 0 }}>
                  <div className="eyebrow">Lead · {v(C.leadnature, '')}</div>
                  <h2 className="ellipsis">{customerName ?? '..'}</h2>
                  <div style={{ color: '#B5D6DC' }} className="small">{customerMobile} · {v(C.emailid)}</div>
                </div>
              </div>
              <div className="row wrap mt16" style={{ position: 'relative', zIndex: 1, gap: 8 }}>
                <span className="badge" style={{ background: 'rgba(255,255,255,.12)', color: '#fff' }}><Car size={12} /> {v(C.model, '')} {v(C.variant, '')}</span>
                <span className="badge gold">{v(C.source, '')}</span>
              </div>
            </div>

            {/* Action bar — same buttons & visibility rules as original */}
            <div className="grid g4">
              <Card hover className="tile" onClick={() => { window.open(`tel:${customerMobile}`); go('/addFollowUp', { leadno: leadNo }); }}>
                <div className="ico"><Phone size={20} /></div><div className="t">CALL</div>
              </Card>
              <Card hover className="tile" onClick={() => window.open(whatsAppURL(customerMobile), '_blank')}>
                <div className="ico" style={{ background: '#E6F6F1', color: '#128C7E' }}><MessageCircle size={20} /></div><div className="t">WHATSAPP</div>
              </Card>
              {s.brand !== 'TVS' && (
                <Card hover className="tile" onClick={() => go('/bookingAdd', { ...bookParams, cemailid: C.emailid(body) }, { replace: true })}>
                  <div className="ico" style={{ background: 'var(--gold-100)', color: 'var(--gold-600)' }}><ShoppingBag size={20} /></div><div className="t">BOOK</div>
                </Card>
              )}
              {s.brand === 'TVS1' && (
                <Card hover className="tile" onClick={() => go('/tVSRetail', { ...bookParams, cemailid: s.EmailID, retailid: leadid }, { replace: true })}>
                  <div className="ico"><Store size={20} /></div><div className="t">Retail</div>
                </Card>
              )}
              {s.brand === 'TVS' && (
                <Card hover className="tile" onClick={() => go('/tVSBooking', { ...bookParams, cemailid: C.emailid(body) }, { replace: true })}>
                  <div className="ico" style={{ background: 'var(--gold-100)', color: 'var(--gold-600)' }}><ShoppingBag size={20} /></div><div className="t">Book</div>
                </Card>
              )}
            </div>

            <Card pad>
              <SectionTitle title="Lead information" />
              <KV two items={[
                ['Lead No', v(C.leadNo)], ['Entry Date', v(C.entryDate)], ['SC Name', jf(body, '$.data.data[:].l_sc_name') ?? '..'],
                ['Customer Name', v(C.customerName)], ['Customer Mobile No', v(C.customerMobile)], ['Customer Email', v(C.emailid)],
                ['Source', v(C.source)], ['Lead Nature', v(C.leadnature, ' ..')],
                s.brand !== 'TVS' && ['Type of Sales', v(C.typeofSale)], s.brand !== 'TVS' && ['Fuel', v(C.fuel, ' ..')],
                ['Model', v(C.model, ' ..')], ['Variant', v(C.variant, ' ..')], ['Vehicle Exchange', v(C.vehicleExchange)],
                ['Finance Required', v(C.financeRequired)], ['Remarks', v(C.remark, ' ..')],
              ]} />
            </Card>
          </div>

          <div className="stack">
            <div className="row between" style={{ marginTop: 4 }}>
              <h3 style={{ margin: 0, fontSize: 15 }}>FollowUp Responses</h3>
              <Button size="sm" variant="soft" icon={Plus} onClick={() => go('/addFollowUp', { leadno: leadNo })}>Add</Button>
            </div>
            <Card pad>
              {followUps.length === 0 ? <Empty title="No follow-ups yet" icon={CalendarCheck} /> : (
                <div className="timeline">
                  {followUps.map((f, i) => (
                    <div key={i} className="tl-item">
                      <div className="row between"><b>{f.lr_updated_by_name ?? '-'}</b><Badge>{f.lr_status}</Badge></div>
                      <div className="small muted mt8">Next Date: {String(f.lr_next_follow_up ?? '')}</div>
                      <div className="small" style={{ background: 'var(--surface-2)', borderRadius: 10, padding: '8px 10px', marginTop: 6, whiteSpace: 'pre-wrap' }}>{f.lr_remark != null ? String(f.lr_remark) : ''}</div>
                      <a className="link small row mt8" style={{ gap: 2 }} onClick={() => go('/followupresponses', {
                        leadno: String(f.lr_lead_no), status: String(f.lr_status), remark: String(f.lr_remark), category: String(f.lr_category), nextfollowup: String(f.lr_next_follow_up),
                      })}>View Details <ChevronRight size={14} /></a>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </div>
      </Page>
    </>
  );
}
