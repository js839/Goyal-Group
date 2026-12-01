// Ports of pages/location_wise, location_list, location_dashboard — spec core_dashboard.md §9–11.
import { sessionOk } from '../../lib/hooks';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, MapPin } from 'lucide-react';
import { CheckUserLoginCall, LocationListCall, LocationWiseDetailsCall, MyDashbaordCall } from '../../api/apiCalls';
import { getJsonField } from '../../api/apiManager';
import { useAppState } from '../../state/appState';
import { jf, useApi, useNav, useParams2 } from '../../lib/hooks';
import { Badge, Card, Empty, Page, SkeletonList, TopBar } from '../../components/ui';
import { DashboardBody, DashboardSkeleton } from './MyDashboard';
import { CS_C, firebaseSignOut, populateMasters, vd, yMMMd } from './coreLogic';

function LocationRow({ name, value, onClick, max }) {
  const n = Number(value);
  return (
    <Card hover className="loc-row" onClick={onClick}>
      <div className="loc-ico"><MapPin size={18} /></div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="sb ellipsis">{vd(name, '-')}</div>
        {value !== undefined && max > 0 && Number.isFinite(n) && <div className="bar mt8" style={{ height: 6 }}><i style={{ width: `${Math.min(100, (n / max) * 100)}%` }} /></div>}
      </div>
      {value !== undefined && <div className="b num" style={{ fontSize: 18 }}>{vd(value, '0')}</div>}
      <ChevronRight size={18} className="muted" />
    </Card>
  );
}

/** /locationWise?type=… */
export function LocationWise() {
  const s = useAppState();
  const p = useParams2();
  const go = useNav();
  const type = p.str('type');
  // BUG FIX: userId was not passed by the original.
  const { body, loading } = useApi(
    () => LocationWiseDetailsCall.call({ type, brand: s.brand, userEmailId: s.EmailID, userRole: s.Role, userId: s.UserID }),
    [type, s.brand, s.EmailID, s.Role, s.UserID],
  );
  const rows = jf(body, '$.data.data.data', true) || [];
  const max = Math.max(0, ...rows.map((r) => Number(getJsonField(r, '$.value')) || 0));
  return (
    <>
      <TopBar title="Location Wise" back />
      <Page>
        <section className="hero" style={{ padding: 20 }}>
          <div className="row between" style={{ position: 'relative', zIndex: 1 }}>
            <div><div className="eyebrow">{type || '-'}</div><h2 className="num" style={{ margin: '4px 0 0' }}>{vd(jf(body, '$.data.data.total'), '0')}</h2></div>
            <Badge tone="gold">{rows.length} locations</Badge>
          </div>
        </section>
        <div className="stack mt16">
          {loading && !body ? <SkeletonList n={5} /> : rows.length === 0 ? <Empty title="No locations" /> : rows.map((r, i) => (
            <LocationRow key={i} name={getJsonField(r, '$.name')} value={getJsonField(r, '$.value')} max={max}
              onClick={() => go('/locationDashboard', { location: getJsonField(r, '$.name') })} />
          ))}
        </div>
      </Page>
    </>
  );
}

/** /locationList (route only) */
export function LocationList() {
  const s = useAppState();
  const go = useNav();
  const { body, loading } = useApi(
    () => LocationListCall.call({ brand: s.brand, userEmailId: s.EmailID, userRole: s.Role, userId: s.UserID }),
    [s.brand, s.EmailID, s.Role, s.UserID],
  );
  const rows = jf(body, '$.data.data', true) || [];
  return (
    <>
      <TopBar title="Location List" back />
      <Page>
        <div className="stack">
          {loading && !body ? <SkeletonList n={5} /> : rows.length === 0 ? <Empty title="No locations" /> : rows.map((r, i) => (
            <LocationRow key={i} name={getJsonField(r, '$.name')} onClick={() => go('/locationDashboard', { location: getJsonField(r, '$.name') })} />
          ))}
        </div>
      </Page>
    </>
  );
}

/** /locationDashboard?location=… */
export function LocationDashboard() {
  const s = useAppState();
  const nav = useNavigate();
  const p = useParams2();
  const location = p.str('location');

  useEffect(() => {
    let alive = true;
    (async () => {
      // BUG FIX: original omitted brand here (defaulted to 'Hyundai').
      const r = await CheckUserLoginCall.call({ username: s.EmailID, loginToken: s.Token, brand: s.brand });
      if (!alive) return;
      if (sessionOk(r)) await populateMasters(s, 'LocationDashboard');
      else { s.update(CS_C); await firebaseSignOut(); nav('/login', { replace: true }); }
    })();
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // BUG FIX: userId was not passed by the original.
  const { body, loading } = useApi(
    () => MyDashbaordCall.call({ userEmailId: s.EmailID, userRole: s.Role, location, brand: s.brand, userId: s.UserID }),
    [s.EmailID, s.Role, location, s.brand, s.UserID],
  );

  return (
    <>
      <TopBar title={s.Username} sub={yMMMd(new Date())} back right={<Badge tone="gold">{s.Role || 'Role'}</Badge>} />
      <Page>
        {loading && !body ? <DashboardSkeleton /> : (
          <DashboardBody body={body} interactive={false} mdOnlyTabs subtitle={location || ''} />
        )}
      </Page>
    </>
  );
}
