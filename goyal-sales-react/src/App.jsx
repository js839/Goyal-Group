// Routes = same paths as flutter_flow/nav/nav.dart. NavBarPage tabs: Dashboard, My Task, Day Book, Menu.
import { createElement, useCallback, useMemo, useState } from 'react';
import { Navigate, NavLink, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { BookOpen, CalendarCheck2, LayoutDashboard, LayoutGrid, Users, ShoppingBag, Store, XCircle, Calculator, LogOut } from 'lucide-react';
import { useAppState } from './state/appState';
import { USE_MOCK } from './api/apiManager';
import ErrorBoundary from './components/ErrorBoundary';
import { RefreshCtx } from './components/ui';

import Leads, { MyLeads } from './pages/leads/Leads';
import LeadDetail from './pages/leads/LeadDetail';
import { AddNewLeads, AddFollowUp, Followupresponses, Filter } from './pages/leads/LeadForms';
import BookingForm from './pages/bookings/BookingForm';
import BookingDetail from './pages/bookings/BookingDetail';
import { ActiveBookings, ApprovalBookings, MyBookings } from './pages/bookings/BookingLists';
import { AddCancellation, MyCancellations, CancellationDetails } from './pages/bookings/Cancellations';
import RetailAdd from './pages/retail/RetailAdd';
import RetailDetail from './pages/retail/RetailDetail';
import { MyRetail, RetailApproval, MyRetailTVS, MyBookingsTVS } from './pages/retail/RetailLists';
import TVSForm from './pages/retail/TVSForm';
import TVSRetailDetail from './pages/retail/TVSRetailDetail';
import TVSBookingDetail from './pages/retail/TVSBookingDetail';
import Login from './pages/core/Login';
import Splash from './pages/core/Splash';
import Home from './pages/core/Home';
import Brand from './pages/core/Brand';
import MyDashboard from './pages/core/MyDashboard';
import MyWork from './pages/core/MyWork';
import Daybook from './pages/core/Daybook';
import { LocationDashboard, LocationList, LocationWise } from './pages/core/Locations';
import { StockModel, StockVariant, StockVariantColor } from './pages/core/Stock';
import EMICalculator from './pages/core/EMICalculator';
import { Setting, ResetPassword, Quiz1, Quiz2, SCList, UpdateApp, TestPage } from './pages/core/Misc';
import { TestDriveBook, TestDriveDetail, TodaysTestDrive } from './pages/core/TestDrive';
import { useLogout } from './pages/core/coreLogic';

const TABS = [
  { to: '/myDashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/myWork', label: 'My Task', icon: CalendarCheck2 },
  { to: '/daybook', label: 'Day Book', icon: BookOpen },
  { to: '/home', label: 'Menu', icon: LayoutGrid },
];
const QUICK = [
  { to: '/leads?leadtype=Active', label: 'Leads', icon: Users },
  { to: '/myBookings', label: 'Bookings', icon: ShoppingBag },
  { to: '/myRetail', label: 'Retail', icon: Store },
  { to: '/myCancellations', label: 'Cancellations', icon: XCircle },
  { to: '/eMICalculator', label: 'EMI Calculator', icon: Calculator },
];

// Screens with forms: no refresh button there (a reload would wipe what the user typed).
const FORM_ROUTES = ['/bookingAdd', '/bookingAddCopy', '/bookingEdit', '/addNewLeads', '/addFollowUp', '/filter', '/addCancellation',
  '/retailAdd', '/tVSBooking', '/tVSRetail', '/tVSEdit', '/testDriveBook', '/resetPassword', '/eMICalculator'];

function Shell() {
  const loc = useLocation();
  const [refreshKey, setRefreshKey] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const refresh = useCallback(() => { setSpinning(true); setRefreshKey((k) => k + 1); setTimeout(() => setSpinning(false), 900); }, []);
  const rf = useMemo(() => ({ enabled: !FORM_ROUTES.includes(loc.pathname), refresh, spinning }), [loc.pathname, refresh, spinning]);
  const s = useAppState();
  const logout = useLogout();
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo"><img src="/brands/app-logo.png" alt="" /><div><b>Goyal Group</b><small>Sales Suite</small></div></div>
        <div className="side-sec">Main</div>
        {TABS.map(({ to, label, icon }) => <NavLink key={to} to={to} className="side-link">{createElement(icon, { size: 18 })}{label}</NavLink>)}
        <div className="side-sec">Quick access</div>
        {QUICK.map(({ to, label, icon }) => <NavLink key={to} to={to} className="side-link">{createElement(icon, { size: 18 })}{label}</NavLink>)}
        <div style={{ flex: 1 }} />
        <div className="row" style={{ padding: 10, borderRadius: 14, background: 'rgba(255,255,255,.05)' }}>
          <div className="avatar" style={{ width: 36, height: 36, background: 'var(--gold-500)', color: '#2B1F07' }}>{(s.Username || '?')[0]}</div>
          <div style={{ minWidth: 0, flex: 1 }}><div className="sb ellipsis" style={{ color: '#fff' }}>{s.Username || 'User'}</div><div className="tiny" style={{ color: '#8FB6BE' }}>{s.Role} · {s.brand}</div></div>
          {/* Same action as Home app-bar logout (CS-D then Login) */}
          <button onClick={logout} title="Log out" aria-label="Log out" style={{ color: '#8FB6BE', background: 'none', border: 0, cursor: 'pointer', padding: 4 }}><LogOut size={16} /></button>
        </div>
      </aside>
      <div className="main">
        {USE_MOCK && <div className="demo-banner">Demo mode · dummy data · API requests are built exactly like the live app (see console)</div>}
        <RefreshCtx.Provider value={rf}>
          <ErrorBoundary resetKey={loc.pathname + loc.search + refreshKey}><div key={refreshKey} style={{ display: "contents" }}><Outlet /></div></ErrorBoundary>
        </RefreshCtx.Provider>
      </div>
      <nav className="bottom-nav">
        {TABS.map(({ to, label, icon }) => (
          <NavLink key={to} to={to}><span className="pill">{createElement(icon, { size: 20 })}</span>{label}</NavLink>
        ))}
      </nav>
    </div>
  );
}

function RequireAuth({ children }) {
  const s = useAppState();
  return s.EmailID ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const s = useAppState();
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/splashpage" element={<Splash />} />
      <Route path="/updateApp" element={<UpdateApp />} />
      <Route element={<RequireAuth><Shell /></RequireAuth>}>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/myDashboard" element={<MyDashboard />} />
        <Route path="/myWork" element={<MyWork />} />
        <Route path="/daybook" element={<Daybook />} />
        <Route path="/brand" element={<Brand />} />
        <Route path="/leads" element={<Leads />} />
        <Route path="/myLeads" element={<MyLeads />} />
        <Route path="/leadDetail" element={<LeadDetail />} />
        <Route path="/addNewLeads" element={<AddNewLeads />} />
        <Route path="/addFollowUp" element={<AddFollowUp />} />
        <Route path="/followupresponses" element={<Followupresponses />} />
        <Route path="/filter" element={<Filter />} />
        <Route path="/bookingAdd" element={<BookingForm mode="add" />} />
        <Route path="/bookingAddCopy" element={<BookingForm mode="copy" />} />
        <Route path="/bookingEdit" element={<BookingForm mode="edit" />} />
        <Route path="/bookingDetail" element={<BookingDetail />} />
        <Route path="/activeBookings" element={<ActiveBookings />} />
        <Route path="/approvalBookings" element={<ApprovalBookings />} />
        <Route path="/myBookings" element={<MyBookings />} />
        <Route path="/addCancellation" element={<AddCancellation />} />
        <Route path="/myCancellations" element={<MyCancellations />} />
        <Route path="/cacellationDetails" element={<CancellationDetails />} />
        <Route path="/retailAdd" element={<RetailAdd />} />
        <Route path="/retailDetail" element={<RetailDetail />} />
        <Route path="/retailApproval" element={<RetailApproval />} />
        <Route path="/myRetail" element={<MyRetail />} />
        <Route path="/myRetailTVS" element={<MyRetailTVS />} />
        <Route path="/myBookingsTVS" element={<MyBookingsTVS />} />
        <Route path="/tVSBooking" element={<TVSForm mode="booking" />} />
        <Route path="/tVSRetail" element={<TVSForm mode="retail" />} />
        <Route path="/tVSEdit" element={<TVSForm mode="edit" />} />
        <Route path="/tVSRetailDetail" element={<TVSRetailDetail />} />
        <Route path="/tVSBookingDetail" element={<TVSBookingDetail />} />
        <Route path="/locationDashboard" element={<LocationDashboard />} />
        <Route path="/locationList" element={<LocationList />} />
        <Route path="/locationWise" element={<LocationWise />} />
        <Route path="/stockModel" element={<StockModel />} />
        <Route path="/stockVariant" element={<StockVariant />} />
        <Route path="/stockVariantColor" element={<StockVariantColor />} />
        <Route path="/eMICalculator" element={<EMICalculator />} />
        <Route path="/setting" element={<Setting />} />
        <Route path="/resetPassword" element={<ResetPassword />} />
        <Route path="/quiz1" element={<Quiz1 />} />
        <Route path="/quiz2" element={<Quiz2 />} />
        <Route path="/sCList" element={<SCList />} />
        <Route path="/test" element={<TestPage />} />
        <Route path="/testDriveBook" element={<TestDriveBook />} />
        <Route path="/testDriveDetail" element={<TestDriveDetail />} />
        <Route path="/todaysTestDrive" element={<TodaysTestDrive />} />
      </Route>
      <Route path="*" element={<Navigate to={s.EmailID ? '/home' : '/login'} replace />} />
    </Routes>
  );
}
