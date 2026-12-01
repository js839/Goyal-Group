// Port of pages/daybook ("Day Book" tab) — spec core_dashboard.md §6.
import { createElement, useState } from 'react';
import {
  CalendarDays, Car, Wallet, UserPlus, Shuffle, CarFront, UserX, PhoneCall, PhoneMissed, CalendarCheck2, Store, XCircle,
} from 'lucide-react';
import { MyDashbaordCall } from '../../api/apiCalls';
import { useAppState } from '../../state/appState';
import { dmy, jf, useApi } from '../../lib/hooks';
import { toDateInput, fromDateInput } from '../../lib/dart';
import { Badge, Button, Card, Page, Sheet, TopBar } from '../../components/ui';
import BrandLogo from '../../components/BrandLogo';
import { MMMEd, vd } from './coreLogic';

export default function Daybook() {
  const s = useAppState();
  const [datePicked, setDatePicked] = useState(null);
  const [picker, setPicker] = useState(false);
  const [draft, setDraft] = useState('');

  // BUG FIX: the original always queried today's date (the picked date was display-only);
  // the picked date (or today when none) is now sent as both start_date and end_date.
  const queryDate = dmy(datePicked || new Date());
  const { body, loading } = useApi(
    () => MyDashbaordCall.call({ userEmailId: s.EmailID, userRole: s.Role, startDate: queryDate, endDate: queryDate, brand: s.brand, userId: s.UserID }),
    [s.EmailID, s.Role, s.brand, s.UserID, queryDate],
  );
  const raw = (k) => vd(jf(body, `$.data.data.${k}`), '0');
  const D = MyDashbaordCall;

  const openPicker = () => { setDraft(toDateInput(datePicked || new Date())); setPicker(true); };
  const confirm = () => { if (draft) setDatePicked(fromDateInput(draft)); setPicker(false); };
  // BUG FIX: the original reset an already-picked date to "now" when the picker was cancelled;
  // cancelling now keeps the current selection.
  const cancel = () => setPicker(false);

  const work = [
    ['New Leads', vd(D.totalleads(body), '0'), UserPlus, 'brand'],
    ['Auto Assign Leads', vd(D.autoleads(body), '0'), Shuffle, 'info'],
    ['Test Drive Done', raw('today_test_drive_model'), CarFront, 'gold'],
    ['Lost Leads', vd(D.lostleads(body), '0'), UserX, 'danger'],
    ['Follow Up Done', raw('follow_up_done'), PhoneCall, 'success'],
    ['Follow Up Pending', vd(D.pendingfollowups(body), '0'), PhoneMissed, 'warning'],
    ['Bookings Done', raw('total_booking'), CalendarCheck2, 'brand'],
    ['Retail', raw('total_retail'), Store, 'success'],
    ['Cancellation', raw('cancellation'), XCircle, 'danger'],
  ];

  return (
    <>
      <TopBar title="Day Book" right={<BrandLogo />} />
      <Page>
        <div className="row between wrap" style={{ marginBottom: 14, gap: 12 }}>
          <div>
            <div className="b" style={{ fontSize: 17 }}>{s.Username}</div>
            <div className="row small muted" style={{ gap: 8 }}>{MMMEd(new Date())} <Badge tone="gold">{s.Role || 'Role'}</Badge></div>
          </div>
          <button className={`chip ${datePicked ? 'on' : ''}`} onClick={openPicker} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <CalendarDays size={15} />{datePicked ? dmy(datePicked) : 'Filter Data with Date'}
          </button>
        </div>

        {loading && !body ? (
          <div className="stack"><div className="skel" style={{ height: 150, borderRadius: 28 }} /><div className="skel" style={{ height: 320 }} /></div>
        ) : (
          <div className="day-layout">
            <section className="hero">
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div className="eyebrow">Day Book · {dmy(datePicked || new Date())}</div>
                <div className="day-split">
                  <div><div className="day-ico"><Car size={20} /></div><div className="num day-big">{raw('total_retail')}</div><div className="small" style={{ color: '#B9D3D8' }}>Car Delivered</div></div>
                  <div><div className="day-ico gold"><Wallet size={20} /></div><div className="num day-big">{raw('incentive_earned')}</div><div className="small" style={{ color: '#B9D3D8' }}>Incentive Earned</div></div>
                </div>
              </div>
            </section>
            <Card pad>
              <h4 className="panel-h" style={{ marginTop: 0 }}>Day Work</h4>
              <div className="day-list">
                {work.map(([label, value, icon, tone]) => (
                  <div key={label} className={`day-item tone-${tone}`}>
                    <div className="ico">{createElement(icon, { size: 16 })}</div>
                    <span className="grow">{label}</span>
                    <b className="num">{value}</b>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </Page>

      <Sheet open={picker} onClose={cancel} title="Filter Data with Date">
        <input className="input" type="date" min="1900-01-01" max={toDateInput(new Date())} value={draft} onChange={(e) => setDraft(e.target.value)} />
        <div className="row mt16" style={{ justifyContent: 'flex-end' }}>
          <Button variant="ghost" size="sm" onClick={cancel}>Cancel</Button>
          <Button size="sm" onClick={confirm}>OK</Button>
        </div>
      </Sheet>
    </>
  );
}
