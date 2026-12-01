// Port of pages/my_retail, retail_approval, my_retail_t_v_s, my_bookings_t_v_s.
// Same API calls & args; search refetches on submit (original read the field on every rebuild).
// Bugs fixed: MyBookingsTVS Booking_No / Approval_Remark taps open TVSBookingDetail (was Hyundai BookingDetail);
// hasfilter filters are sent as filterJson (original computed them but never sent them).
import { useState } from 'react';
import { ChevronDown, MapPin, MessageSquareWarning, Store, CalendarCheck } from 'lucide-react';
import { GetBookingByLocationCall, GetRetailByLocationCall, HyundaiRetailCall } from '../../api/apiCalls';
import { useAppState } from '../../state/appState';
import { filterFunction, getInitials, locationData, locationDataCount } from '../../lib/functions';
import { jf, useApi, useNav, useParams2, useSessionCheck } from '../../lib/hooks';
import { vod } from '../../lib/dart';
import { Badge, Card, Empty, Page, SearchBox, SkeletonList, TopBar } from '../../components/ui';
import BrandLogo from '../../components/BrandLogo';
import { RecordCard } from './shared';

const str = (v) => (v == null ? '-' : String(v));

function RetailListShell({ title, sub, hint, list, loading, onOpen, search, setSearch, onSubmit, username }) {
  return (
    <>
      <TopBar back title={title} sub={username || sub} right={<BrandLogo />} />
      <Page>
        <div className="hero">
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div className="eyebrow">Retail</div>
            <h2>{title}</h2>
            <div className="small" style={{ color: '#B5D6DC' }}>{sub}</div>
          </div>
          <div className="row mt16" style={{ position: 'relative', zIndex: 1, gap: 8 }}>
            <span className="badge" style={{ background: 'rgba(255,255,255,.12)', color: '#fff' }}><Store size={12} /> {loading ? '…' : list.length} records</span>
          </div>
        </div>
        <div className="row mt16">
          <SearchBox value={search} onChange={setSearch} onSubmit={onSubmit} placeholder={hint} />
        </div>
        <div className="stack mt12">
          {loading ? <SkeletonList /> : list.length === 0 ? <Empty title="No retails found" icon={Store} /> : list.map((it, i) => (
            <RecordCard key={it.r_id ?? i} initials={vod(getInitials(it.Customer_Name ?? ''), ' ##')} name={str(it.Customer_Name)}
              model={str(it.Model)} date={str(it.Entry_Date)} no={str(it.Booking_No)} onOpen={() => onOpen(it)} />
          ))}
        </div>
      </Page>
    </>
  );
}

/** /retailApproval — GetRetailByLocationCall(approval: true, page: 'ApprovalRetail'). */
export function RetailApproval() {
  const s = useAppState();
  const go = useNav();
  const [search, setSearch] = useState('');
  const [q, setQ] = useState('');
  useSessionCheck();
  const { body, loading } = useApi(() => GetRetailByLocationCall.call({
    approval: true, search: q, brand: s.brand, userEmailId: s.EmailID, userRole: s.Role, userId: s.UserID, page: 'ApprovalRetail',
  }), [q]);
  const list = jf(body, '$.data.data', true) || [];
  return (
    <RetailListShell title="My Retail" sub="Manage and track your sales opportunities" hint="Search Retail..." username={s.Username}
      list={Array.isArray(list) ? list : []} loading={loading} search={search} setSearch={setSearch} onSubmit={() => setQ(search)}
      onOpen={(it) => go('/retailDetail', { retailid: it.r_id })} />
  );
}

/** /myRetail — HyundaiRetailCall(search). */
export function MyRetail() {
  const s = useAppState();
  const go = useNav();
  const [search, setSearch] = useState('');
  const [q, setQ] = useState('');
  useSessionCheck();
  const { body, loading } = useApi(() => HyundaiRetailCall.call({
    userEmailId: s.EmailID, userRole: s.Role, search: q, brand: s.brand, userId: s.UserID,
  }), [q]);
  const list = jf(body, '$.data.data', true) || [];
  return (
    <RetailListShell title="My Retail" sub="Manage and track your sales opportunities" hint="Search Retail..." username={s.Username}
      list={Array.isArray(list) ? list : []} loading={loading} search={search} setSearch={setSearch} onSubmit={() => setQ(search)}
      onOpen={(it) => go('/retailDetail', { retailid: it.r_id })} />
  );
}

/** /myRetailTVS — HyundaiRetailCall(brand: 'TVS' hard-coded, approval param). */
export function MyRetailTVS() {
  const s = useAppState();
  const p = useParams2();
  const go = useNav();
  const approval = p.bool('approval', false);
  const [search, setSearch] = useState('');
  const [q, setQ] = useState('');
  useSessionCheck();
  const { body, loading } = useApi(() => HyundaiRetailCall.call({
    userEmailId: s.EmailID, userRole: s.Role, search: q, brand: 'TVS', userId: s.UserID, approval,
  }), [q, approval]);
  const list = jf(body, '$.data.data', true) || [];
  return (
    <RetailListShell title="My Retail" sub="Manage and track your sales opportunities" hint="Search Retail..." username={s.Username}
      list={Array.isArray(list) ? list : []} loading={loading} search={search} setSearch={setSearch} onSubmit={() => setQ(search)}
      onOpen={(it) => go('/tVSRetailDetail', { retailid: it.r_id })} />
  );
}

/** /myBookingsTVS — GetBookingByLocationCall(brand 'TVS', page 'ActiveBooking'), grouped by location. */
export function MyBookingsTVS() {
  const s = useAppState();
  const p = useParams2();
  const go = useNav();
  const bkstatus = p.str('bkstatus');
  const approval = p.bool('approval', false);
  const [search, setSearch] = useState('');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState({});

  useSessionCheck();
  // Fixed: original computed psfilters but never sent them — now sent as filterJson when hasfilter.
  const filterKey = p.bool('hasfilter') === true
    ? filterFunction('', p.date('startdt'), p.date('enddt'), '', p.str('model'), '', p.str('bookingno'), p.str('status'), bkstatus, '')
    : null;

  const { body, loading } = useApi(() => GetBookingByLocationCall.call({
    userEmailId: s.EmailID, brand: 'TVS', userRole: s.Role, userId: s.UserID, approval, bookingType: bkstatus, search: q, page: 'ActiveBooking',
    ...(filterKey ? { filterJson: JSON.parse(filterKey) } : {}),
  }), [q, approval, bkstatus, filterKey]);

  const locations = jf(body, '$.data.location', true) || [];
  const data = jf(body, '$.data.data', true) || [];
  const total = locations.reduce((a, l) => a + (locationDataCount(data, l) || 0), 0);

  return (
    <>
      <TopBar back title={`${bkstatus ?? 'Active'} Bookings`} sub={s.Username || 'Manage and track your bookings'} right={<BrandLogo />} />
      <Page>
        <div className="hero">
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div className="eyebrow">TVS</div>
            <h2>{bkstatus ?? 'Active'} Bookings</h2>
            <div className="small" style={{ color: '#B5D6DC' }}>Manage and track your bookings</div>
          </div>
          <div className="row mt16" style={{ position: 'relative', zIndex: 1, gap: 8 }}>
            <span className="badge" style={{ background: 'rgba(255,255,255,.12)', color: '#fff' }}><CalendarCheck size={12} /> {loading ? '…' : total} bookings</span>
            <span className="badge gold"><MapPin size={12} /> {loading ? '…' : locations.length} locations</span>
          </div>
        </div>
        <div className="row mt16">
          <SearchBox value={search} onChange={setSearch} onSubmit={() => setQ(search)} placeholder="Search bookings..." />
        </div>
        <div className="stack mt12">
          {loading ? <SkeletonList /> : locations.length === 0 ? <Empty title="No bookings found" /> : locations.map((loc) => {
            const isOpen = !!open[loc];
            const items = isOpen ? locationData(data, loc) : [];
            return (
              <Card key={loc}>
                <div className="row between" style={{ padding: '14px 16px', cursor: 'pointer' }} onClick={() => setOpen((o) => ({ ...o, [loc]: !o[loc] }))}>
                  <div className="row">
                    <div className="avatar" style={{ width: 36, height: 36, borderRadius: 11 }}><MapPin size={16} /></div>
                    <div><div className="b">{`${loc} (${vod(locationDataCount(data, loc), 0)})`}</div>{!isOpen && <div className="tiny muted">Bookings</div>}</div>
                  </div>
                  <div className="row"><Badge tone="brand">{locationDataCount(data, loc) ?? 0}</Badge><ChevronDown size={18} style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: '.2s' }} /></div>
                </div>
                {isOpen && (
                  <div className="stack" style={{ padding: '0 12px 12px' }}>
                    {items.map((it, i) => (
                      <RecordCard key={it.b_id ?? i} initials={vod(getInitials(it.Customer_Name ?? ''), '##')} name={str(it.Customer_Name)}
                        model={str(it.Model)} no={str(it.Booking_No)} date={str(it.Entry_Date)} mobile={it.Customer_Mobile_No} showContact
                        onOpen={() => go('/tVSBookingDetail', { bookingid: it.b_id })}
                        extra={bkstatus === 'Approval' ? (
                          <div className="small mt8 row" style={{ gap: 6, color: 'var(--warning)' }}>
                            <MessageSquareWarning size={13} />{str(it.Approval_Remark)}
                          </div>
                        ) : null} />
                    ))}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </Page>
    </>
  );
}
