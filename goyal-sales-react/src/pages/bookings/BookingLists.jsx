// Port of pages/active_bookings, pages/approval_bookings and extra/my_bookings — same API calls & args, new design.
// Search refetches on submit. Fixed vs original: when hasfilter == true the psfilters list is actually sent as filterJson
// to GetBookingByLocationCall (Active/Approval). HyundaiBookingsCall has no filter param, so MyBookings cannot send it.
import { useMemo, useState } from 'react';
import { CalendarDays, Car, ChevronDown, Filter as FilterIcon, MapPin, MessageCircle, MessageSquareText, Phone, ShoppingBag, UserRound } from 'lucide-react';
import { GetBookingByLocationCall, HyundaiBookingsCall } from '../../api/apiCalls';
import { useAppState } from '../../state/appState';
import { filterFunction, getInitials, locationData, locationDataCount, whatsAppURL } from '../../lib/functions';
import { jf, useApi, useNav, useParams2, useSessionCheck } from '../../lib/hooks';
import { vod } from '../../lib/dart';
import { Badge, Card, Empty, Page, SearchBox, SkeletonList, TopBar } from '../../components/ui';
import BrandLogo from '../../components/BrandLogo';

/** App-bar right side for list screens: S.Username + brand logo. */
export const UserChip = () => {
  const s = useAppState();
  return (
    <div className="row" style={{ gap: 8 }}>
      {s.Username && <span className="badge neutral bl-user"><UserRound size={12} />{s.Username}</span>}
      <BrandLogo />
    </div>
  );
};

/** Booking row card. Avatar = functions.getInitials(name) (default '##'). */
export function BookingCard({ name, bookingNo, date, model, remark, mobile, onOpen, whatsapp = true }) {
  const initials = vod(name == null ? null : getInitials(String(name)), '##');
  return (
    <Card hover className="list-item" onClick={onOpen}>
      <div className="avatar">{initials}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="b ellipsis">{name ?? ''}</div>
        <div className="meta">
          <span className="sb" style={{ color: 'var(--brand-700)' }}>#{bookingNo ?? ''}</span>
          {model != null && <span><Car size={13} />{String(model)}</span>}
          <span><CalendarDays size={13} />{date ?? ''}</span>
        </div>
        {remark !== undefined && (
          <div className="small bl-remark"><MessageSquareText size={13} />{remark == null ? '' : String(remark)}</div>
        )}
      </div>
      <div className="row" style={{ gap: 6 }} onClick={(e) => e.stopPropagation()}>
        <a className="icon-btn" href={`tel:${mobile}`} aria-label="Call"><Phone size={16} /></a>
        {whatsapp && <a className="icon-btn" href={whatsAppURL(mobile)} target="_blank" rel="noreferrer" aria-label="WhatsApp" style={{ color: '#128C7E' }}><MessageCircle size={16} /></a>}
      </div>
    </Card>
  );
}

/** Shared login check; returns psfilters (parsed list) when hasfilter == true, else undefined. */
function useBookingListSession(p) {
  useSessionCheck();
  const hasfilter = p.bool('hasfilter') === true;
  const key = [p.str('startdt'), p.str('enddt'), p.str('model'), p.str('bookingno'), p.str('status'), p.str('bkstatus')].join('|');
  return useMemo(() => (hasfilter
    ? JSON.parse(filterFunction('', p.date('startdt'), p.date('enddt'), '', p.str('model'), '', p.str('bookingno'), p.str('status'), p.str('bkstatus'), ''))
    : undefined),
  // eslint-disable-next-line react-hooks/exhaustive-deps
  [hasfilter, key]);
}

function LocationGroups({ body, loading, showRemark, countDefault, collapsedText }) {
  const go = useNav();
  const [open, setOpen] = useState({});
  const locations = jf(body, '$.data.location', true) || [];
  const data = jf(body, '$.data.data', true) || [];
  if (loading) return <SkeletonList />;
  if (locations.length === 0) return <Empty title="No bookings found" icon={ShoppingBag} />;
  return (
    <div className="stack">
      {locations.map((loc) => {
        const isOpen = !!open[loc];
        const count = locationDataCount(data, loc);
        const items = isOpen ? locationData(data, loc) : [];
        return (
          <Card key={loc}>
            <div className="row between" style={{ padding: '14px 16px', cursor: 'pointer' }} onClick={() => setOpen((o) => ({ ...o, [loc]: !o[loc] }))}>
              <div className="row" style={{ minWidth: 0 }}>
                <div className="avatar" style={{ width: 36, height: 36, borderRadius: 11 }}><MapPin size={16} /></div>
                <div style={{ minWidth: 0 }}>
                  <div className="b ellipsis">{loc}</div>
                  {!isOpen && collapsedText && <div className="tiny muted">{collapsedText}</div>}
                </div>
              </div>
              <div className="row"><Badge tone="brand">{countDefault ? vod(count, countDefault) : count}</Badge><ChevronDown size={18} style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: '.2s' }} /></div>
            </div>
            {isOpen && (
              <div className="stack" style={{ padding: '0 12px 12px' }}>
                {items.map((it, i) => (
                  <BookingCard key={i} name={it.Customer_Name} model={it.Model} bookingNo={it.Booking_No} date={it.Entry_Date} mobile={it.Customer_Mobile_No}
                    remark={showRemark ? it.Approval_Remark : undefined} onOpen={() => go('/bookingDetail', { bookingid: it.b_id })} />
                ))}
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}

/** /activeBookings — GetBookingByLocationCall(page 'ActiveBooking'). */
export function ActiveBookings() {
  const s = useAppState();
  const p = useParams2();
  const bkstatus = p.str('bkstatus');
  const approval = p.bool('approval', false);
  const [search, setSearch] = useState('');
  const [q, setQ] = useState('');
  const psfilters = useBookingListSession(p);
  const { body, loading } = useApi(() => GetBookingByLocationCall.call({
    userEmailId: s.EmailID, brand: s.brand, userRole: s.Role, userId: s.UserID, approval, bookingType: bkstatus, search: q, page: 'ActiveBooking', filterJson: psfilters,
  }), [approval, bkstatus, q, psfilters]);
  return (
    <>
      <TopBar back title={`${vod(bkstatus, 'Active')} Bookings`} sub="Manage and track your bookings" right={<UserChip />} />
      <Page>
        <SearchBox value={search} onChange={setSearch} onSubmit={() => setQ(search)} placeholder="Search bookings..." />
        <div className="mt16">
          <LocationGroups body={body} loading={loading} showRemark={bkstatus === 'Approval'} countDefault="0" collapsedText="Bookings" />
        </div>
      </Page>
    </>
  );
}

/** /approvalBookings — GetBookingByLocationCall(approval: true, page 'ApprovalBooking'), no bookingType. */
export function ApprovalBookings() {
  const s = useAppState();
  const p = useParams2();
  const [search, setSearch] = useState('');
  const [q, setQ] = useState('');
  const psfilters = useBookingListSession(p);
  const { body, loading } = useApi(() => GetBookingByLocationCall.call({
    brand: s.brand, userEmailId: s.EmailID, userRole: s.Role, userId: s.UserID, approval: true, search: q, page: 'ApprovalBooking', filterJson: psfilters,
  }), [q, psfilters]);
  return (
    <>
      <TopBar back title="Approval Pending Bookings" sub="Manage and track your sales opportunities" right={<UserChip />} />
      <Page>
        <SearchBox value={search} onChange={setSearch} onSubmit={() => setQ(search)} placeholder="Search bookings..." />
        <div className="mt16">
          <LocationGroups body={body} loading={loading} showRemark={false} />
        </div>
      </Page>
    </>
  );
}

/** /myBookings — HyundaiBookingsCall flat list. */
export function MyBookings() {
  const s = useAppState();
  const p = useParams2();
  const go = useNav();
  const pending = p.bool('pending');
  const approval = p.bool('approval', false);
  const [search, setSearch] = useState('');
  const [q, setQ] = useState('');
  useBookingListSession(p);
  const { body, loading } = useApi(() => HyundaiBookingsCall.call({
    userEmailId: s.EmailID, userRole: s.Role, search: q, pending, brand: s.brand, level: s.Level, approval, userId: s.UserID,
  }), [q, pending, approval]);
  const list = jf(body, '$.data.data', true) || [];
  return (
    <>
      <TopBar back title="My Bookings" sub="Manage and track your sales opportunities" right={<UserChip />} />
      <Page>
        <div className="row">
          <SearchBox value={search} onChange={setSearch} onSubmit={() => setQ(search)} placeholder="Search bookings..." />
          <button className="icon-btn" style={{ height: 46, width: 46 }} onClick={() => go('/filter', { filtertype: 'Booking' })} aria-label="Filter"><FilterIcon size={18} /></button>
        </div>
        <div className="sec-title"><h3>Active Bookings</h3>{!loading && <span className="small muted">{list.length}</span>}</div>
        <div className="stack">
          {loading ? <SkeletonList /> : list.length === 0 ? <Empty title="No bookings found" icon={ShoppingBag} /> : list.map((it, i) => (
            <BookingCard key={i} name={it.Customer_Name} model={it.Model} bookingNo={it.Booking_No} date={it.Entry_Date} mobile={it.Customer_Mobile_No}
              onOpen={() => go('/bookingDetail', { bookingid: it.b_id })} />
          ))}
        </div>
      </Page>
    </>
  );
}
