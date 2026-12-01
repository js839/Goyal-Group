import { useNavigate } from 'react-router-dom';
import { useAppState } from '../state/appState';

export const BRAND_IMG = { MG: '/brands/MG.png', Kia: '/brands/Kia.png', TVS: '/brands/TVSLOGO.png' };

/** Header brand logo — tap opens Brand switcher only when Role == 'MD' (same as original). */
export default function BrandLogo() {
  const s = useAppState();
  const nav = useNavigate();
  const isMD = s.Role === 'MD';
  const img = BRAND_IMG[s.brand];
  if (!['MG', 'Kia', 'Hyundai', 'TVS'].includes(s.brand)) return null;
  return (
    <button className="icon-btn" style={{ width: 'auto', padding: '0 10px', cursor: isMD ? 'pointer' : 'default' }} onClick={() => isMD && nav('/brand')} title={s.brand}>
      {img ? <img src={img} alt={s.brand} style={{ height: 22 }} /> : <b style={{ fontStyle: 'italic', color: '#002C5F', letterSpacing: '.5px' }}>HYUNDAI</b>}
    </button>
  );
}
