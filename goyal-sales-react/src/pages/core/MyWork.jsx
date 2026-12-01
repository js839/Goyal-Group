// Port of pages/my_work ("My Task" tab) — spec core_dashboard.md §5.
import { useNavigate } from 'react-router-dom';
import { Settings, Store, PhoneCall, TrendingUp } from 'lucide-react';
import { MyDashbaordCall } from '../../api/apiCalls';
import { useAppState } from '../../state/appState';
import { jf, useApi } from '../../lib/hooks';
import { Badge, Card, Page, TopBar } from '../../components/ui';
import BrandLogo from '../../components/BrandLogo';
import { MMMEd, vd } from './coreLogic';


export default function MyWork() {
  const s = useAppState();
  const nav = useNavigate();
  const { body, loading } = useApi(
    () => MyDashbaordCall.call({ userEmailId: s.EmailID, userRole: s.Role, brand: s.brand, userId: s.UserID }),
    [s.EmailID, s.Role, s.brand, s.UserID],
  );
  const raw = (k) => vd(jf(body, `$.data.data.${k}`), '0');

  const rows = [
    { label: 'Pending Retail', value: raw('retail_plan'), icon: Store, tone: 'gold', hint: 'Bookings waiting to be retailed' },
    { label: 'Pending\nFollowups', value: vd(MyDashbaordCall.pendingfollowups(body), '0'), icon: PhoneCall, tone: 'warning', hint: 'Customers to call back' },
  ];

  return (
    <>
      <TopBar
        title="My Work"
        right={(
          <div className="row" style={{ gap: 8 }}>
            <BrandLogo />
            <button className="icon-btn" onClick={() => nav('/setting')} aria-label="Settings"><Settings size={18} /></button>
          </div>
        )}
      />
      <Page>
        <div className="row between" style={{ marginBottom: 14 }}>
          <div>
            <div className="b" style={{ fontSize: 17 }}>{s.Username}</div>
            <div className="small muted">{MMMEd(new Date())}</div>
          </div>
          {/* BUG FIX: the original badge was hard-coded 'SC'; it now shows the user's role. */}
          <Badge tone="gold">{s.Role || 'Role'}</Badge>
        </div>

        {loading && !body ? (
          <div className="stack"><div className="skel" style={{ height: 150, borderRadius: 28 }} /><div className="skel" style={{ height: 84 }} /><div className="skel" style={{ height: 84 }} /></div>
        ) : (
          <div className="work-layout">
            <section className="hero work-hero">
              <div className="row between" style={{ position: 'relative', zIndex: 1 }}>
                <div>
                  <div className="eyebrow">Avg Daily Retail to Meet Target</div>
                  <h2 className="num" style={{ fontSize: 40, margin: '8px 0 0' }}>{raw('avg_daily_retail')} <span style={{ fontSize: 18, fontFamily: 'var(--font)', fontWeight: 600, opacity: 0.8 }}>Retail</span></h2>
                </div>
                <div className="work-ico"><TrendingUp size={30} /></div>
              </div>
            </section>
            <div className="stack">
              {rows.map((r) => {
                const Icon = r.icon;
                return (
                  <Card key={r.label} className={`work-row tone-${r.tone}`}>
                    <div className="ico"><Icon size={22} /></div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="sb" style={{ whiteSpace: 'pre-line', lineHeight: 1.25 }}>{r.label}</div>
                      {r.hint && <div className="tiny muted mt8" style={{ marginTop: 2 }}>{r.hint}</div>}
                    </div>
                    <div className="work-val num">{r.value}</div>
                  </Card>
                );
              })}
            </div>
          </div>
        )}
      </Page>
    </>
  );
}
