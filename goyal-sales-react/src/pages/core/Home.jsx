// Port of pages/home ("Menu" tab) — spec core_dashboard.md §7. Same visibility rules & navigation.
import { sessionOk } from '../../lib/hooks';
import { createElement, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users, ListTodo, ShoppingBag, Store, XCircle, Calculator, Brain, BadgeCheck, TrendingDown, FileCheck2, CarFront, LogOut, MapPin, ChevronRight,
} from 'lucide-react';
import { CheckUserLoginCall } from '../../api/apiCalls';
import { useAppState } from '../../state/appState';
import { useNav } from '../../lib/hooks';
import { Card, Page, TopBar } from '../../components/ui';
import BrandLogo from '../../components/BrandLogo';
import { CS_C, firebaseSignOut, MMMEd, populateMasters, useLogout } from './coreLogic';

// FFAppConstants.Group — configuration of this build ('Goyal'); gates the Quiz tile.
const GROUP = 'Goyal';
// Business rule kept from the original: this specific account sees Leads/Bookings regardless of Level.
const SPECIAL_EMAIL = 'shobhit@jscoretech.com';

export default function Home() {
  const s = useAppState();
  const nav = useNavigate();
  const go = useNav();
  const logout = useLogout();

  // On load: check session → populate masters (Home row) / CS-C → Login.
  useEffect(() => {
    let alive = true;
    (async () => {
      const checkLogin = await CheckUserLoginCall.call({ username: s.EmailID, loginToken: s.Token, brand: s.brand });
      if (!alive) return;
      if (sessionOk(checkLogin)) {
        await populateMasters(s, 'Home');
      } else {
        s.update(CS_C);
        await firebaseSignOut();
        nav('/login', { replace: true });
      }
    })();
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const L = s.Level;
  const tvs = s.brand === 'TVS';
  const items = [
    { label: 'Leads', icon: Users, tone: 'brand', show: L <= 3 || s.EmailID === SPECIAL_EMAIL,
      // original: `if canPop → pop` first; Menu is a tab root here so there is nothing to pop.
      onClick: () => go('/leads', { leadtype: 'Active' }) },
    { label: 'Pending FollowUp', icon: ListTodo, tone: 'warning', show: L <= 3, onClick: () => go('/leads', { leadtype: 'Pending' }) },
    { label: 'Bookings', icon: ShoppingBag, tone: 'success', show: s.EmailID === SPECIAL_EMAIL || L <= 4,
      onClick: () => (tvs ? go('/myBookingsTVS', { bkstatus: 'Active', approval: false }) : go('/activeBookings', { approval: false, bkstatus: 'Active' })) },
    { label: 'My Retail', icon: Store, tone: 'gold', show: ['SC', 'TL', 'SM'].includes(s.Role),
      onClick: () => (tvs ? go('/myRetailTVS', {}, { replace: true }) : go('/myRetail', {}, { replace: true })) },
    { label: 'Cancellations', icon: XCircle, tone: 'danger', show: s.Role === 'SC', onClick: () => go('/myCancellations') },
    { label: 'EMI Calculator', icon: Calculator, tone: 'info', show: true, onClick: () => go('/eMICalculator') },
    { label: 'Quiz', icon: Brain, tone: 'brand', show: GROUP === 'JS Coretech', onClick: () => go('/quiz1') },
    { label: 'Approval', icon: BadgeCheck, tone: 'success', show: L > 1,
      onClick: () => (tvs ? go('/myBookingsTVS', { bkstatus: 'Active', approval: true }) : go('/approvalBookings', { approval: true, bkstatus: 'Approval' })) },
    { label: 'Lost Leads', icon: TrendingDown, tone: 'danger', show: ['TL', 'SM'].includes(s.Role), onClick: () => go('/leads', { leadtype: 'Lost' }) },
    { label: 'Retail Approval', icon: FileCheck2, tone: 'gold', show: L > 1,
      // BUG FIX: the original opened the *booking* approval list (ApprovalBookings) for non-TVS brands;
      // it now opens the RetailApproval screen.
      onClick: () => (tvs ? go('/myRetailTVS', { approval: true }) : go('/retailApproval')) },
    { label: 'Test Drive', icon: CarFront, tone: 'info', show: true, onClick: () => go('/todaysTestDrive') },
  ].filter((i) => i.show);

  return (
    <>
      <TopBar
        title="Home"
        sub={MMMEd(new Date())}
        right={(
          <div className="row" style={{ gap: 8 }}>
            <BrandLogo />
            <button className="icon-btn" onClick={logout} aria-label="Log out" title="Log out"><LogOut size={18} /></button>
          </div>
        )}
      />
      <Page>
        <section className="hero home-hero">
          <div className="row" style={{ gap: 14, position: 'relative', zIndex: 1 }}>
            <div className="home-av">{(s.Username || '?').trim().charAt(0).toUpperCase()}</div>
            <div style={{ minWidth: 0 }}>
              <div className="eyebrow">Welcome back</div>
              <h2 className="ellipsis" style={{ margin: '2px 0' }}>{s.Username || 'User'}</h2>
              <div className="row wrap" style={{ gap: 8, marginTop: 6 }}>
                {s.Role && <span className="hero-pill">{s.Role}</span>}
                {s.brand && <span className="hero-pill">{s.brand}</span>}
                {s.Location && <span className="hero-pill"><MapPin size={12} /> {s.Location}</span>}
              </div>
            </div>
          </div>
        </section>

        <div className="sec-title"><h3>Menu</h3><span className="tiny muted">{items.length} shortcuts</span></div>
        <div className="menu-grid">
          {items.map(({ label, icon, tone, onClick }) => (
            <Card key={label} hover onClick={onClick} className="menu-tile">
              <div className={`ico tone-${tone}`}>{createElement(icon, { size: 22 })}</div>
              <div className="t">{label}</div>
              <ChevronRight size={16} className="chev" />
            </Card>
          ))}
        </div>
      </Page>
    </>
  );
}
