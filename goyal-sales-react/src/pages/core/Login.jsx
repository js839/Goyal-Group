// Port of pages/login — spec core_dashboard.md §3. Same calls, args, state writes & navigation.
import { sessionOk } from '../../lib/hooks';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ShieldCheck, TrendingUp, Gauge } from 'lucide-react';
import { CheckUserLoginCall, UserLoginCall } from '../../api/apiCalls';
import { useAppState } from '../../state/appState';
import { Button, Field, useToast } from '../../components/ui';
import { BRAND_IMG } from '../../components/BrandLogo';
import { USE_MOCK } from '../../api/apiManager';
import { CS_A, firebaseSignOut, getNotificationPermission, levelOf } from './coreLogic';

export default function Login() {
  const s = useAppState();
  const nav = useNavigate();
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const fcmToken = useRef(null);

  // On page load (in order): permission → FCM token → session check.
  useEffect(() => {
    let alive = true;
    (async () => {
      // 1. Request notification permission — STUB: web build does not register for push.
      // 2. fcmToken = actions.getNotificationPermission() — STUB returns null on web.
      fcmToken.current = await getNotificationPermission();
      // 3.
      if (s.EmailID !== '' && s.Token !== '') {
        const checkLogin = await CheckUserLoginCall.call({ username: s.EmailID, loginToken: s.Token, brand: s.brand });
        if (!alive) return;
        if (sessionOk(checkLogin)) {
          nav('/myDashboard'); // pushNamedAuth(MyDashboard)
        } else {
          await firebaseSignOut();
          s.update(CS_A);
        }
      } else {
        await firebaseSignOut(); // 4.
      }
    })();
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = async (e) => {
    e?.preventDefault();
    setBusy(true);
    const r = await UserLoginCall.call({ username: email, password, fcmToken: fcmToken.current });
    const b = r?.jsonBody ?? '';
    if (UserLoginCall.status(b)) {
      const Role = UserLoginCall.userRole(b);
      s.update({
        Username: UserLoginCall.userName(b),
        EmailID: UserLoginCall.userEmailID(b),
        Location: UserLoginCall.userLocation(b),
        Role,
        MobileNo: UserLoginCall.userMobileNo(b),
        Token: UserLoginCall.userLoginToken(b),
        brand: UserLoginCall.brand(b),
        uPass: password,
        UserID: UserLoginCall.userID(b),
        // BUG FIX: the original never stored Cluster (only cleared it); now set from $.user.cluster.
        Cluster: UserLoginCall.userCluster(b) ?? '',
        Level: levelOf(Role),
      });
      await new Promise((res) => setTimeout(res, 100));
      setBusy(false);
      nav('/myDashboard', { replace: true }); // go(MyDashboard)
    } else {
      setBusy(false);
      toast('Invalid Username or Password', 'error');
    }
  };

  return (
    <div className="auth">
      <aside className="auth-art">
        <div className="row" style={{ gap: 12 }}>
          <img src="/brands/app-logo.png" alt="" className="login-logo" />
          <div>
            <div style={{ fontFamily: 'var(--serif)', fontSize: 20, fontWeight: 600 }}>Goyal Group</div>
            <div className="tiny" style={{ letterSpacing: 1.6, textTransform: 'uppercase', color: '#9CCBD4' }}>Sales Suite</div>
          </div>
        </div>
        <div>
          <div className="hero-eyebrow">Automobile Dealership Network</div>
          <h1>Every lead, booking &amp; delivery — in one place.</h1>
          <div className="login-points">
            <div><Gauge size={18} /> Live targets, achievement &amp; incentives</div>
            <div><TrendingUp size={18} /> Leads → bookings → retail, end to end</div>
            <div><ShieldCheck size={18} /> Approvals for discounts &amp; retail</div>
          </div>
        </div>
        <div className="login-brands">
          <span className="hy">HYUNDAI</span>
          <img src={BRAND_IMG.Kia} alt="Kia" />
          <img src={BRAND_IMG.MG} alt="MG" />
          <img src={BRAND_IMG.TVS} alt="TVS" />
        </div>
      </aside>

      <form className="auth-form" onSubmit={login}>
        <div className="row login-mobile-brand">
          <img src="/brands/app-logo.png" alt="" className="login-logo" />
          <b style={{ fontFamily: 'var(--serif)', fontSize: 20 }}>Goyal Group</b>
        </div>
        <h2 className="login-title">Welcome back</h2>
        <p className="muted" style={{ margin: '4px 0 26px' }}>Sign in to continue to your account</p>

        <div className="stack" style={{ gap: 16 }}>
          <Field label="Email">
            <div className="input-icon">
              <Mail size={17} />
              <input className="input" type="email" autoComplete="email" placeholder="Enter your email id here......" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </Field>
          <Field label="Password">
            <div className="input-icon">
              <Lock size={17} />
              <input className="input" type={show ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter your Password....." value={password} onChange={(e) => setPassword(e.target.value)} style={{ paddingRight: 46 }} />
              <button type="button" className="pw-eye" onClick={() => setShow((v) => !v)} aria-label="Toggle password">{show ? <EyeOff size={17} /> : <Eye size={17} />}</button>
            </div>
          </Field>
          <div style={{ textAlign: 'right', marginTop: -6 }}>
            <a className="link" onClick={() => nav('/resetPassword')}>Forgot password?</a>
          </div>
          <Button type="submit" block loading={busy}>Login</Button>
        </div>
        {USE_MOCK && (
          <p className="tiny muted" style={{ marginTop: 18, textAlign: 'center' }}>
            Demo mode: any email / password signs in. Use an email starting with md@, tl@, sm@, gm@ or ceo@ to preview that role.
          </p>
        )}
        <p className="tiny muted" style={{ marginTop: 28, textAlign: 'center' }}>© Goyal Group · Sales</p>
      </form>
    </div>
  );
}
