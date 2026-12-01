// Port of pages/splashpage — spec core_dashboard.md §2.
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppState } from '../../state/appState';

export default function Splash() {
  const s = useAppState();
  const nav = useNavigate();
  useEffect(() => {
    if (s.EmailID !== '' && s.Token !== '') nav('/home', { replace: true });
    else nav('/login', { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="splash" onClick={() => nav('/login')}>
      <img src="/brands/app-logo.png" alt="Goyal Group" />
      <h1>Welcome</h1>
    </div>
  );
}
