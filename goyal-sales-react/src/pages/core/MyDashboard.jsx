// Port of pages/my_dashboard — spec core_dashboard.md §4. DashboardBody is shared with LocationDashboard (§11).
import { sessionOk } from '../../lib/hooks';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users, ShoppingCart, CalendarCheck2, ListTodo, CalendarX2, Clock3, TrendingDown, XCircle, ThumbsUp, Store, Target,
  Settings, Trophy, Wallet, Car, Activity,
} from 'lucide-react';
import { CheckUserLoginCall, MyDashbaordCall } from '../../api/apiCalls';
import { getJsonField } from '../../api/apiManager';
import { useAppState } from '../../state/appState';
import { jf, useApi, useNav } from '../../lib/hooks';
import { Badge, Card, Page, Stat, Tabs, TopBar } from '../../components/ui';
import BrandLogo from '../../components/BrandLogo';
import { CS_B, firebaseSignInWithEmail, firebaseSignOut, getAppVersion, populateMasters, vd, yMMMd } from './coreLogic';

const MGR = ['SC', 'TL', 'SM', 'GM'];
const pct = (v) => {
  const n = parseFloat(String(v ?? '').replace(/[^\d.-]/g, ''));
  return Number.isFinite(n) ? Math.max(0, Math.min(100, n)) : 0;
};
const raw = (body, k, d = '0') => vd(jf(body, `$.data.data.${k}`), d);

/** One ETBR progress row (LinearPercentIndicator: percent 0..1). */
function EtbrBar({ label, percent, text }) {
  const p = Math.max(0, Math.min(1, Number(percent) || 0));
  return (
    <div className="etbr-row">
      <div className="row between"><span className="sb">{label}</span><span className="b num">{text}</span></div>
      <div className="bar mt8"><i style={{ width: `${p * 100}%` }} /></div>
    </div>
  );
}

function Metric({ label, value, icon: Icon, tone = 'brand' }) {
  return (
    <div className={`metric tone-${tone}`}>
      <div className="ico">{Icon && <Icon size={17} />}</div>
      <div><div className="lbl">{label}</div><div className="val num">{value}</div></div>
    </div>
  );
}

function AchievementTab({ body }) {
  const D = MyDashbaordCall;
  return (
    <div className="stack">
      <h4 className="panel-h">Target Achievement</h4>
      <div className="metric-grid">
        <Metric label="Achieved Target" value={vd(D.targetachieved(body), '0')} icon={Trophy} tone="gold" />
        <Metric label="Remaining" value={raw(body, 'pending_target')} icon={Target} tone="warning" />
        <Metric label="Bookings" value={raw(body, 'total_booking')} icon={CalendarCheck2} />
        <Metric label="Retail" value={raw(body, 'total_retail')} icon={Store} tone="success" />
        <Metric label="Follow Up Done" value={raw(body, 'follow_up_done')} icon={ListTodo} tone="info" />
      </div>
    </div>
  );
}

function AddOnsTab({ body }) {
  const D = MyDashbaordCall;
  const rows = [['Finance', D.finance(body)], ['Insurance', D.insurance(body)], ['Accessory', D.accessories(body)], ['EW', D.ew(body)]];
  return (
    <div className="stack">
      <div>
        <h4 className="panel-h">Department Activity</h4>
        <div className="small muted">Track completion status across all departments</div>
      </div>
      <div className="addon-grid">
        {rows.map(([k, v]) => (
          <div key={k} className="addon"><div className="val num">{vd(v, '0')}</div><div className="lbl">{k}</div></div>
        ))}
      </div>
    </div>
  );
}

function IncentiveTab({ body }) {
  const D = MyDashbaordCall;
  const slap = D.targetslap(body) || [];
  return (
    <div className="stack">
      <h4 className="panel-h">Incentive Target</h4>
      <Card pad className="soft-card">
        <div className="tiny muted" style={{ textTransform: 'uppercase', letterSpacing: 1.2 }}>Current Achievement</div>
        <div className="metric-grid mt12" style={{ gridTemplateColumns: 'repeat(2,minmax(0,1fr))' }}>
          <Metric label="Cars Sold" value={vd(D.totaldelivery(body), '0')} icon={Car} />
          <Metric label="Earned" value={vd(D.incentiveearned(body), '₹ 0')} icon={Wallet} tone="gold" />
        </div>
      </Card>
      <div>
        <div className="sb" style={{ marginBottom: 8 }}>Incentive Structure</div>
        <div className="slab">
          {slap.filter((r) => r != null).map((r, i) => (
            <div key={i} className="row between"><span>{vd(getJsonField(r, '$.range'), '-')}</span><b>{vd(getJsonField(r, '$.incentive'), '-')}</b></div>
          ))}
        </div>
      </div>
      <div className="next-target"><span className="tiny">Next Target</span><div className="sb">{vd(D.targetremarks(body), 'Remark')}</div></div>
    </div>
  );
}

/**
 * Dashboard content. `interactive` = tiles navigate (MyDashboard) vs. no taps (LocationDashboard).
 */
export function DashboardBody({ body, interactive = true, mdOnlyTabs = false, subtitle = 'Track your performance metrics' }) {
  const s = useAppState();
  const go = useNav();
  const D = MyDashbaordCall;
  const isMgr = MGR.includes(s.Role);
  const isSC = s.Role === 'SC';
  const [tab, setTab] = useState('Achievment');

  const achievement = jf(body, '$.data.data.achievement_per');
  const tiles = [
    { label: 'Live Leads', value: vd(D.liveleads(body), '0'), icon: Users, tone: 'brand',
      onClick: () => (isMgr ? go('/leads', { leadtype: 'Active' }) : go('/locationWise', { type: 'Live Leads' })) },
    { label: 'Retail Pending', value: vd(D.pendingretail(body), '0'), icon: ShoppingCart, tone: 'gold',
      onClick: () => (isMgr ? go('/activeBookings', { bkstatus: 'Active', pending: true }) : go('/locationWise', { type: 'Pending Retail' })) },
    { label: 'Live Bookings', value: vd(D.livebookings(body), '0'), icon: CalendarCheck2, tone: 'success',
      onClick: () => (isMgr ? go('/activeBookings', { bkstatus: 'Active', approval: false, status: 'Live' }) : go('/locationWise', { type: 'Live Bookings' })) },
    { label: 'Pending Follow Up', value: vd(D.pendingfollowups(body), '0'), icon: ListTodo, tone: 'warning',
      onClick: () => (isMgr ? go('/leads', { leadtype: 'Pending', pending: true }) : go('/locationWise', { type: 'Pending Followup' })) },
    { label: 'InActive Bookings', value: vd(D.inactivebookings(body), '0'), icon: CalendarX2, tone: 'info',
      onClick: () => (isMgr ? go('/activeBookings', { bkstatus: 'Active', approval: false, status: 'Inactive' }) : go('/locationWise', { type: 'Inactive Bookings' })) },
    { label: 'MTD Leads', value: vd(D.totalleads(body), '0'), icon: Clock3, tone: 'brand',
      onClick: () => (isSC ? go('/leads', { leadtype: 'Active' }) : go('/locationWise', { type: 'Total Leads' })) },
    { label: 'Lost Leads', value: vd(D.lostleads(body), '0'), icon: TrendingDown, tone: 'danger',
      onClick: () => (isSC ? go('/leads', { leadtype: 'Lost' }) : go('/locationWise', { type: 'Lost Leads' })) },
    { label: 'MTD Cancellations', value: vd(D.cancellations(body), '0'), icon: XCircle, tone: 'danger',
      onClick: () => (isSC ? go('/myCancellations') : go('/locationWise', { type: 'Cancellation' })) },
    { label: 'Pending Booking Discount / Manager Approval', icon: ThumbsUp, tone: 'gold', onClick: null,
      value: `${raw(body, 'pending_dis_approval')} / ${vd(D.pendingbookingapproval(body), '0')}` },
    { label: 'MTD Retail', value: vd(D.totalretail(body), '0'), icon: Store, tone: 'success',
      onClick: () => (isSC ? go('/myRetail') : go('/locationWise', { type: 'Total Retail' })) },
    { label: 'Sales Target', value: vd(D.target(body), '0'), icon: Target, tone: 'brand', onClick: null },
  ];

  const etbrP = (k) => jf(body, `$.data.data.${k}`) ?? 0.0;
  const tabs = isSC && !mdOnlyTabs ? ['Achievment', 'Add Ons', 'Incentive'] : s.Role === 'MD' ? ['Achievment', 'Add Ons'] : null;

  return (
    <>
      <section className="hero dash-hero">
        <div className="dash-hero-in">
          <div style={{ minWidth: 0 }}>
            <div className="eyebrow">Sales Dashboard</div>
            <div className="hero-sub">{subtitle}</div>
            <div className="dash-target">
              <div className="tiny" style={{ color: '#9CCBD4', letterSpacing: 1.2, textTransform: 'uppercase' }}>Monthly Target</div>
              <h2 className="num">{vd(D.totaldelivery(body), '0')} Delivery</h2>
              <div className="ach-chip">{'Achievement: ' + vd(achievement, '0')}</div>
            </div>
          </div>
          <div className="ring dash-ring" style={{ '--p': pct(achievement) }}>
            <div><span className="num">{vd(achievement, '0')}</span></div>
          </div>
        </div>
      </section>

      <div className="kpi-grid mt16">
        {tiles.map((t) => (
          <Stat key={t.label} icon={t.icon} label={t.label} value={t.value} tone={t.tone} onClick={interactive && t.onClick ? t.onClick : undefined} />
        ))}
      </div>

      <div className={`dash-lower mt16 ${tabs ? 'has-tabs' : ''}`}>
        <Card pad>
          <div className="row between" style={{ marginBottom: 14 }}>
            <h4 className="panel-h" style={{ margin: 0 }}>ETBR Performance :</h4>
            <Activity size={18} color="var(--brand-600)" />
          </div>
          <div className="stack" style={{ gap: 16 }}>
            <EtbrBar label="E to B" percent={etbrP('lead_booking')} text={raw(body, 'lead_booking_per')} />
            <EtbrBar label="E to R" percent={etbrP('lead_retail')} text={raw(body, 'lead_retail_per')} />
            <EtbrBar label="B to R" percent={etbrP('booking_retail')} text={raw(body, 'booking_retail_per')} />
          </div>
        </Card>

        {tabs && (
          <Card pad>
            <Tabs tabs={tabs} value={tab} onChange={setTab} />
            <div className="mt16">
              {tab === 'Achievment' && <AchievementTab body={body} />}
              {tab === 'Add Ons' && <AddOnsTab body={body} />}
              {tab === 'Incentive' && isSC && <IncentiveTab body={body} />}
            </div>
          </Card>
        )}
      </div>
    </>
  );
}

export function DashboardSkeleton() {
  return (
    <>
      <div className="skel" style={{ height: 190, borderRadius: 28 }} />
      <div className="kpi-grid mt16">{Array.from({ length: 10 }).map((_, i) => <div key={i} className="skel" style={{ height: 124, borderRadius: 20 }} />)}</div>
    </>
  );
}

export default function MyDashboard() {
  const s = useAppState();
  const nav = useNavigate();

  // On page load (§4).
  useEffect(() => {
    let alive = true;
    (async () => {
      const currentversion = await getAppVersion(); // STUB: constant on web
      // BUG FIX: the original went to Login whenever uPass was empty (every visit after the first),
      // causing a Login ⇄ Dashboard bounce. Now the real API session (EmailID + Token) is always
      // validated with CheckUserLoginCall; uPass is only used for the (stubbed) Firebase sign-in.
      if (s.EmailID === '' || s.Token === '') { nav('/login', { replace: true }); return; }
      if (s.uPass !== '') {
        const user = await firebaseSignInWithEmail(s.EmailID, s.uPass); // STUB: always succeeds on web
        if (!user || !alive) return;
      }
      const checkLogin = await CheckUserLoginCall.call({ username: s.EmailID, loginToken: s.Token, brand: s.brand, version: currentversion });
      if (!alive) return;
      const b = checkLogin?.jsonBody ?? '';
      if (sessionOk(checkLogin)) {
        if (CheckUserLoginCall.updatestatus(b) === true) { nav('/updateApp', { replace: true }); return; }
        await populateMasters(s, 'MyDashboard'); // also sets uPass = '' and Level
        return;
      }
      s.update(CS_B);
      await firebaseSignOut();
      // BUG FIX: original stayed on an empty dashboard after clearing the session; go to Login.
      nav('/login', { replace: true });
    })();
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { body, loading } = useApi(
    () => MyDashbaordCall.call({ userEmailId: s.EmailID, userRole: s.Role, brand: s.brand, userId: s.UserID }),
    [s.EmailID, s.Role, s.brand, s.UserID],
  );

  return (
    <>
      <TopBar
        title={s.Username}
        sub={yMMMd(new Date())}
        right={(
          <div className="row" style={{ gap: 8 }}>
            <BrandLogo />
            <Badge tone="gold">{s.Role || 'Role'}</Badge>
            <button className="icon-btn" onClick={() => nav('/setting')} aria-label="Settings"><Settings size={18} /></button>
          </div>
        )}
      />
      <Page>
        {loading && !body ? <DashboardSkeleton /> : <DashboardBody body={body} />}
      </Page>
    </>
  );
}
