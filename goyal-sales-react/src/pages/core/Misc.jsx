// Ports of setting, reset_password, quiz_1, quiz_2, s_c_list, update_app, test — spec core_dashboard.md §14–19.
import { createElement, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronRight, Eye, EyeOff, Info, LifeBuoy, LogOut, Rocket, ScrollText, Shield, ShieldCheck, Sparkles, Timer, Download, Users,
} from 'lucide-react';
import { TestDriveListCall } from '../../api/apiCalls';
import { useAppState } from '../../state/appState';
import { useApi, useParams2 } from '../../lib/hooks';
import { uniquetdid } from '../../lib/functions';
import { Button, Card, Empty, Field, Input, Page, Select, Toggle, TopBar, Upload, useToast } from '../../components/ui';
import { getAppVersion, tsFormat, useLogout, vd } from './coreLogic';

/* ---------------- Setting ---------------- */
export function Setting() {
  const s = useAppState();
  const logout = useLogout();
  const [version, setVersion] = useState(null);
  useEffect(() => {
    (async () => { const v = await getAppVersion(); setVersion(v); s.update({ version: v }); })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const rows = [['Getting Started', Rocket], ['About Us', Info], ['Help', LifeBuoy], ['Privacy Policy', Shield], ['Terms & Conditions', ScrollText]];
  return (
    <>
      <TopBar title="Settings Page" sub="Please evaluate your options below." back />
      <Page>
        <div style={{ maxWidth: 640 }}>
          <Card pad className="row" style={{ gap: 14 }}>
            <div className="avatar lg">{(s.Username || '?').trim().charAt(0).toUpperCase()}</div>
            <div style={{ minWidth: 0 }}>
              <div className="b ellipsis" style={{ fontSize: 17 }}>{s.Username || 'User'}</div>
              <div className="small muted ellipsis">{s.EmailID}</div>
              <div className="tiny muted">{[s.Role, s.brand, s.Location].filter(Boolean).join(' · ')}</div>
            </div>
          </Card>
          <Card className="mt16 settings-list">
            {rows.map(([label, icon]) => (
              <div key={label} className="settings-row">{createElement(icon, { size: 18 })}<span className="grow">{label}</span><ChevronRight size={16} className="muted" /></div>
            ))}
            <div className="settings-row"><Sparkles size={18} /><span className="grow">App Versions</span><b className="num">{vd(version, '0')}</b></div>
          </Card>
          <Button variant="danger" block icon={LogOut} className="mt16" style={{ marginTop: 16 }} onClick={logout}>Log Out</Button>
        </div>
      </Page>
    </>
  );
}

/* ---------------- ResetPassword ---------------- */
function PwField({ label, hint, value, onChange }) {
  const [show, setShow] = useState(false);
  return (
    <Field label={label}>
      <div className="input-icon" style={{ position: 'relative' }}>
        <ShieldCheck size={17} />
        <input className="input" type={show ? 'text' : 'password'} placeholder={hint} value={value} onChange={(e) => onChange(e.target.value)} style={{ paddingRight: 46 }} />
        <button type="button" className="pw-eye" onClick={() => setShow((v) => !v)}>{show ? <EyeOff size={17} /> : <Eye size={17} />}</button>
      </div>
    </Field>
  );
}
export function ResetPassword() {
  const toast = useToast();
  const [a, setA] = useState(''); const [b, setB] = useState(''); const [c, setC] = useState('');
  return (
    <>
      {/* BUG FIX: the back button only printed in the original; it now navigates back. */}
      <TopBar title="Security Settings" back />
      <Page>
        <Card pad style={{ maxWidth: 560 }}>
          <h3 style={{ margin: 0 }}>Change Password</h3>
          <p className="muted small">Enter your current password and choose a new secure password.</p>
          <div className="stack">
            <PwField label="Current Password" hint="Enter current password" value={a} onChange={setA} />
            <PwField label="New Password" hint="Enter new password" value={b} onChange={setB} />
            <PwField label="Confirm New Password" hint="Confirm new password" value={c} onChange={setC} />
          </div>
          <div className="info-box mt16">
            <div className="sb">Password Requirements</div>
            <div>• At least 8 characters long</div>
            <div>• Contains uppercase and lowercase letters</div>
            <div>• Includes at least one number</div>
            <div>• Contains at least one special character</div>
          </div>
          {/* No password-change API exists in the backend — the original button was a no-op (print). */}
          <Button block className="mt16" style={{ marginTop: 16 }} onClick={() => toast('Password change is not available yet. Please contact your administrator.', 'error')}>Update Password</Button>
        </Card>
      </Page>
    </>
  );
}

/* ---------------- Quiz ---------------- */
const mmss = (ms) => { const t = Math.max(0, Math.ceil(ms / 1000)); return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };
function useCountdown(initial) {
  const [left, setLeft] = useState(initial);
  const end = useRef(Date.now() + initial);
  useEffect(() => {
    const id = setInterval(() => setLeft(Math.max(0, end.current - Date.now())), 250);
    return () => clearInterval(id);
  }, []);
  return left;
}
function QuizScreen({ n, subject, left, onNext }) {
  const [opt, setOpt] = useState(null);
  return (
    <>
      <TopBar title="Quiz Challenge" back />
      <Page>
        <Card pad style={{ maxWidth: 640 }}>
          <div className="row between">
            <div><div className="tiny muted">Question {n} of 10</div><div className="b">{subject}</div></div>
            <div className="badge gold" style={{ fontSize: 14 }}><Timer size={14} /> {mmss(left)} <span className="tiny">seconds</span></div>
          </div>
          <div className="bar mt12"><i style={{ width: '30%' }} /></div>
          <h3 className="mt16">What is the chemical symbol for gold?</h3>
          <div className="stack mt12" style={{ gap: 8 }}>
            {['Option 1', 'Option 2', 'Option 3', 'Option 4'].map((o) => (
              <label key={o} className={`check ${opt === o ? 'on' : ''}`}><input type="radio" name="q" checked={opt === o} onChange={() => setOpt(o)} /><span className="sb">{o}</span></label>
            ))}
          </div>
          <div className="row mt16" style={{ gap: 10 }}>
            <Button variant="ghost" onClick={() => {}}>Skip</Button>
            <Button style={{ flex: 1 }} onClick={onNext}>Next Question</Button>
          </div>
        </Card>
      </Page>
    </>
  );
}
export function Quiz1() {
  const s = useAppState();
  const nav = useNavigate();
  const left = useCountdown(300000);
  return <QuizScreen n={1} subject="Knowledge Quiz" left={left} onNext={() => { s.update({ quiztimer: left }); nav('/quiz2'); }} />;
}
export function Quiz2() {
  const s = useAppState();
  const left = useCountdown(s.quiztimer);
  return <QuizScreen n={2} subject="Science Quiz" left={left} onNext={() => {}} />;
}

/* ---------------- SCList (static placeholder; no API in the original) ---------------- */
export function SCList() {
  return (
    <>
      <TopBar title="SC List" back />
      <Page>
        <Card pad className="row between"><span className="sb"><Users size={16} /> Total SCs :</span><b>0</b></Card>
        <Card className="mt16">
          <div className="row between" style={{ padding: '12px 16px', borderBottom: '1px solid var(--line)' }}><span className="sb">SC Name</span><span className="sb">Count</span></div>
          <Empty title="No SCs" />
        </Card>
      </Page>
    </>
  );
}

/* ---------------- UpdateApp ---------------- */
export function UpdateApp() {
  const open = () => {
    const android = /android/i.test(navigator.userAgent);
    window.open(android ? 'https://play.google.com/store/apps/details?id=com.goyal.group.sales' : 'https://apps.apple.com/in/app/goyal-group/id6759779519', '_blank', 'noopener');
  };
  return (
    <div className="splash">
      <img src="/brands/app-logo.png" alt="Goyal Group" />
      <h1>Update Available!</h1>
      <p className="muted" style={{ maxWidth: 380, textAlign: 'center' }}>A new version of the app is available with improved features and bug fixes. Update now to get the latest experience.</p>
      <Button icon={Download} onClick={open}>Update Now</Button>
    </div>
  );
}

/* ---------------- Test (prototype of TestDriveBook; Submit was a no-op) ---------------- */
export function TestPage() {
  const s = useAppState();
  const p = useParams2();
  const [timestamp, setTimestamp] = useState(() => tsFormat(new Date()));
  const [leadNo, setLeadNo] = useState(p.str('leadid') ?? '');
  const [tdId, setTdId] = useState(() => uniquetdid('TD-'));
  const [model, setModel] = useState(null);
  const [date, setDate] = useState('');
  const [loc, setLoc] = useState(null);
  const [addr, setAddr] = useState('');
  const [front, setFront] = useState(null);
  const [back, setBack] = useState(null);
  // BUG FIX: original omitted brand (→ 'Hyundai').
  const models = useApi(() => TestDriveListCall.call({ location: s.Location, brand: s.brand }), [s.Location, s.brand]);
  return (
    <>
      <TopBar title="Page Title" back />
      <Page>
        <Card className="form-sec" style={{ maxWidth: 720 }}>
          <div className="grid md-g3">
            <Field label="Timestamp"><Input value={timestamp} onChange={(e) => setTimestamp(e.target.value)} /></Field>
            <Field label="Lead No"><Input value={leadNo} onChange={(e) => setLeadNo(e.target.value)} /></Field>
            <Field label="TD ID"><Input value={tdId} onChange={(e) => setTdId(e.target.value)} /></Field>
          </div>
          <div className="grid md-g2 mt16">
            <Field label="Model"><Select placeholder="Select Model..." options={TestDriveListCall.colors(models.body) || []} value={model ?? ''} onChange={(e) => setModel(e.target.value || null)} /></Field>
            <Field label="Registration No"><Select placeholder="Select Registration No...." options={[]} value="" onChange={() => {}} /></Field>
            <Field label="Test Drive Date & Time"><Input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} /></Field>
            <Field label="Test Drive Location" required><Toggle options={['Showroom', 'Home']} value={loc} onChange={setLoc} /></Field>
          </div>
          {loc === 'Home' && <Field label="Home Address"><Input value={addr} onChange={(e) => setAddr(e.target.value)} /></Field>}
          <div className="grid md-g2 mt16">
            <Upload label="Driving License Front Image *" file={front} onChange={setFront} />
            <Upload label="Driving License Back Image *" file={back} onChange={setBack} />
          </div>
          <Button block className="mt16" style={{ marginTop: 16 }} onClick={() => {}}>Submit</Button>
        </Card>
      </Page>
    </>
  );
}
