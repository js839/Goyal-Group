// Shared logic for the core/auth/dashboard screens (spec core_dashboard.md §0).
// Everything here mirrors the FlutterFlow code; web-impossible pieces are explicit stubs.
import { useNavigate } from 'react-router-dom';
import { MasterListCall } from '../../api/apiCalls';
import { getJsonField } from '../../api/apiManager';
import { useAppState } from '../../state/appState';

/** Logout button (Home app bar, Setting, sidebar): CS-D, Firebase signOut (stub), then Login. */
export function useLogout() {
  const s = useAppState();
  const nav = useNavigate();
  return async () => {
    s.update(CS_D);
    await firebaseSignOut();
    nav('/login');
  };
}

/* ------------------------------------------------------------------ */
/* WEB STUBS (not reproducible in a browser build)                     */
/* ------------------------------------------------------------------ */

/** actions.getAppVersion() → "<version>+<buildNumber>" via package_info.
 *  STUB: package_info does not exist on web — returns the pubspec version constant. */
export const APP_VERSION = '9.0.9+99';
export async function getAppVersion() { return APP_VERSION; }

/** actions.getNotificationPermission() / getFCMToken() → Firebase Messaging token.
 *  STUB: no FCM on this web build — always null (UserLoginCall then sends fcm_token: null). */
export async function getNotificationPermission() { return null; }

/** authManager.signInWithEmail(email, password).
 *  STUB: Firebase Auth is not used on web; the API session (EmailID + Token) is the only auth.
 *  Returns a truthy fake "user" so the original flow continues as on a successful sign-in. */
export async function firebaseSignInWithEmail(/* email, password */) { return { loggedIn: true }; }

/** authManager.signOut(). STUB: no Firebase session on web — no-op. */
export async function firebaseSignOut() { /* no-op on web */ }

/* ------------------------------------------------------------------ */
/* Role → Level (§0.4)                                                 */
/* ------------------------------------------------------------------ */
export function levelOf(role) {
  if (role === 'SC') return 1;
  if (role === 'TL') return 2;
  if (role === 'SM') return 3;
  if (role === 'GM') return 4;
  if (role === 'CEO') return 5;
  if (role === 'MD') return 6;
  return 0;
}

/* ------------------------------------------------------------------ */
/* Clear-session variants (§0.5) — exact field sets per screen         */
/* ------------------------------------------------------------------ */
export const CS_A = { Username: '', EmailID: '', Location: '', Role: '', MobileNo: '', Cluster: '', Token: '', Source: [], PreferredBank: [], MfgYear: [], OwnershipType: [] };
export const CS_B = { Username: '', EmailID: '', Location: '', Role: '', MobileNo: '', Cluster: '', Token: '', brand: '', uPass: '' };
export const CS_C = { Username: '', EmailID: '', Location: '', Role: '', MobileNo: '', Cluster: '', Token: '' };
export const CS_D = { Token: '', Username: '', EmailID: '', Location: '', Role: '', MobileNo: '', Cluster: '', Source: [], PreferredBank: [], MfgYear: [], OwnershipType: [], brand: '', Level: 0 };

/* ------------------------------------------------------------------ */
/* Dart toString helpers                                               */
/* ------------------------------------------------------------------ */
/** Dart `x.toString()` for JSON values: null → "null", List → "[a, b]". */
export function dstr(v) {
  if (v === undefined || v === null) return 'null';
  if (Array.isArray(v)) return `[${v.map(dstr).join(', ')}]`;
  if (typeof v === 'object') return `{${Object.entries(v).map(([k, x]) => `${k}: ${dstr(x)}`).join(', ')}}`;
  return String(v);
}
/** valueOrDefault(x?.toString(), d) */
export const vd = (v, d) => (v === undefined || v === null || v === '' ? d : dstr(v));

/* ------------------------------------------------------------------ */
/* Populate masters (§0.6). Each list = items.map(e => getJsonField(e,'$.name').toString()).
 * Applied in the original order; a null list (Dart `!`) aborts the remaining assignments
 * exactly like the thrown exception would, keeping the ones already made.            */
/* ------------------------------------------------------------------ */
const names = (list) => {
  if (list == null) throw new Error('Null check operator used on a null value');
  // BUG FIX: items without a name are dropped instead of becoming the text "null".
  return list.map((e) => getJsonField(e, '$.name')).filter((x) => x != null).map(String);
};
const strs = (list) => {
  if (list == null) throw new Error('Null check operator used on a null value');
  return list.filter((e) => e != null).map((e) => String(e));
};

/** screen: 'MyDashboard' | 'Home' | 'Brand' | 'LocationDashboard'. Returns the patch applied. */
export async function populateMasters(s, screen) {
  // BUG FIX: the original always called this with NO args (brand 'Hyundai', empty email/role);
  // it now sends the signed-in user's real brand / email / role / id.
  const allMasters = await MasterListCall.call({ brand: s.brand, userEmailId: s.EmailID, userRole: s.Role, userId: s.UserID });
  const M = allMasters?.jsonBody ?? '';
  const steps = {
    MyDashboard: [
      ['Source', () => names(MasterListCall.leadSource(M))],
      ['CancellationReason', () => names(MasterListCall.cancellationReasons(M))],
      ['StateList', () => names(MasterListCall.stateList(M))],
      ['ModelYear', () => strs(MasterListCall.modelYear(M))],
      ['LocationList', () => names(MasterListCall.locationlist(M))],
      ['uPass', () => ''],
      ['OwnershipType', () => names(MasterListCall.ownershipType(M))],
      ['Level', () => levelOf(s.Role)],
    ],
    Home: [
      ['Source', () => names(MasterListCall.leadSource(M))],
      ['FollowUpCategory', () => names(MasterListCall.followUpStatus(M))],
      ['CancellationReason', () => names(MasterListCall.cancellationReasons(M))],
      ['OwnershipType', () => names(MasterListCall.ownershipType(M))],
      ['StateList', () => names(MasterListCall.stateList(M))],
      ['Level', () => levelOf(s.Role)],
    ],
    Brand: [
      ['Source', () => names(MasterListCall.leadSource(M))],
      ['CancellationReason', () => names(MasterListCall.cancellationReasons(M))],
      ['StateList', () => names(MasterListCall.stateList(M))],
      ['OwnershipType', () => names(MasterListCall.ownershipType(M))],
      ['FollowUpCategory', () => names(MasterListCall.followUpStatus(M))],
      ['ModelYear', () => strs(MasterListCall.modelYear(M))],
      ['LocationList', () => names(MasterListCall.locationlist(M))],
    ],
    LocationDashboard: [
      ['Source', () => names(MasterListCall.leadSource(M))],
      ['CancellationReason', () => names(MasterListCall.cancellationReasons(M))],
      ['StateList', () => names(MasterListCall.stateList(M))],
      ['OwnershipType', () => names(MasterListCall.ownershipType(M))],
      ['FollowUpCategory', () => names(MasterListCall.followUpStatus(M))],
      ['ModelYear', () => strs(MasterListCall.modelYear(M))],
    ],
  }[screen];
  const patch = {};
  // BUG FIX: a missing list no longer aborts the remaining assignments (Dart `!` threw);
  // that field just keeps its previous value.
  for (const [k, f] of steps) {
    try { patch[k] = f(); } catch { /* list missing in response — keep current value */ }
  }
  s.update(patch);
  return patch;
}

/** Shorthand date formats used by the app (intl en). */
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
/** DateFormat.yMMMd → "Dec 1, 2026" */
export const yMMMd = (d) => `${MON[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
/** DateFormat.MMMEd → "Tue, Dec 1" */
export const MMMEd = (d) => `${WD[d.getDay()]}, ${MON[d.getMonth()]} ${d.getDate()}`;

const p2 = (n) => String(n).padStart(2, '0');
const h12 = (d) => p2(d.getHours() % 12 === 0 ? 12 : d.getHours() % 12);
/** "dd/MM/yyyy hh:mm:ss". BUG FIX: original pattern "dd/mm/yyyy" put minutes in the month slot. */
export const tsFormat = (d) => `${p2(d.getDate())}/${p2(d.getMonth() + 1)}/${d.getFullYear()} ${h12(d)}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`;
/** "dd/MM/yy hh:mm" (same month/minute fix). */
export const tdFormat = (d) => (d ? `${p2(d.getDate())}/${p2(d.getMonth() + 1)}/${String(d.getFullYear()).slice(2)} ${h12(d)}:${p2(d.getMinutes())}` : '');
