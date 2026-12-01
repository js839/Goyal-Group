// Port of pages/brand (MD only, via header logo) — spec core_dashboard.md §8.
import { sessionOk } from '../../lib/hooks';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check as CheckIcon } from 'lucide-react';
import { CheckUserLoginCall } from '../../api/apiCalls';
import { useAppState } from '../../state/appState';
import { Card, Page, TopBar } from '../../components/ui';
import { BRAND_IMG } from '../../components/BrandLogo';
import { CS_C, firebaseSignOut, populateMasters } from './coreLogic';

const BRANDS = [
  { label: 'HYUNDAI', value: 'Hyundai' },
  { label: 'MG', value: 'MG' },
  { label: 'KIA', value: 'Kia' },
  { label: 'TVS', value: 'TVS' },
];

export default function Brand() {
  const s = useAppState();
  const nav = useNavigate();

  useEffect(() => {
    let alive = true;
    (async () => {
      const r = await CheckUserLoginCall.call({ username: s.EmailID, loginToken: s.Token, brand: s.brand });
      if (!alive) return;
      if (sessionOk(r)) await populateMasters(s, 'Brand');
      else { s.update(CS_C); await firebaseSignOut(); nav('/login', { replace: true }); }
    })();
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pick = (b) => { s.update({ brand: b }); nav('/myDashboard'); };

  return (
    <>
      <TopBar title="Select  Brand" sub="Switch the brand you are working on" back />
      <Page>
        <div className="brand-pick" style={{ maxWidth: 640 }}>
          {BRANDS.map((b) => (
            <Card key={b.value} hover className={`brand-card ${s.brand === b.value ? 'on' : ''}`} onClick={() => pick(b.value)}>
              {BRAND_IMG[b.value] ? <img src={BRAND_IMG[b.value]} alt={b.label} /> : <span className="hy-word">HYUNDAI</span>}
              <span>{b.label}</span>
              {s.brand === b.value && <span className="brand-on"><CheckIcon size={14} /></span>}
            </Card>
          ))}
        </div>
      </Page>
    </>
  );
}
