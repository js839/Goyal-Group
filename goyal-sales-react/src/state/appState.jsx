// Port of lib/app_state.dart (FFAppState). Same field names; persisted fields use the same
// 'ff_' keys (localStorage instead of SharedPreferences).
import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const PERSISTED = ['Username', 'EmailID', 'Location', 'Role', 'MobileNo', 'Cluster', 'Token', 'Source', 'PreferredBank', 'MfgYear',
  'OwnershipType', 'FollowUpCategory', 'CancellationReason', 'InsuranceType', 'EwType', 'StateList', 'PaymentMode', 'monthlist',
  'ModelYear', 'LocationList', 'version', 'brand', 'Level', 'uPass', 'UserID', 'startLocation', 'endLocation', 'TestDriveID',
  'TestDriveStatus', 'retailApproval'];

const DEFAULTS = {
  Username: '', EmailID: '', Location: '', Role: '', MobileNo: '', Cluster: '', Token: '',
  Source: [], PreferredBank: [], MfgYear: [], OwnershipType: [], FollowUpCategory: [], CancellationReason: [],
  InsuranceType: [], EwType: [], StateList: [], PaymentMode: [],
  BookedModel: [], BookedVaraint: [], BookedPrice: [], BookedPaidAcc: [], BookedFreeAcc: [], BookedInsurance: [], BookedEW: [], BookedRtoType: [],
  PageFuel: '', PageModel: '', Istimerrunning: false,
  // NOTE: original default is a single string containing the JSON array (FlutterFlow quirk) — kept as-is.
  monthlist: ['["January","February","March","April","May","June",\n"July","August","September","October","November","December"]\n'],
  ModelYear: [], LocationList: [], version: '', quiztimer: 0, brand: '', Level: 0, discountApproval: '', discountVerify: '',
  uPass: '', UserID: '', startLocation: null, endLocation: null, TestDriveID: 0, TestDriveStatus: '', retailApproval: '',
};

function load() {
  const s = { ...DEFAULTS };
  for (const k of PERSISTED) {
    try {
      const raw = localStorage.getItem('ff_' + k);
      if (raw != null) s[k] = JSON.parse(raw);
    } catch { /* ignore */ }
  }
  return s;
}

const Ctx = createContext(null);

export function AppStateProvider({ children }) {
  const [state, setState] = useState(load);
  const update = useCallback((patch) => {
    setState((prev) => {
      const next = { ...prev, ...(typeof patch === 'function' ? patch(prev) : patch) };
      for (const k of PERSISTED) {
        if (next[k] !== prev[k]) { try { localStorage.setItem('ff_' + k, JSON.stringify(next[k])); } catch { /* ignore */ } }
      }
      return next;
    });
  }, []);
  const reset = useCallback(() => {
    for (const k of PERSISTED) { try { localStorage.removeItem('ff_' + k); } catch { /* ignore */ } }
    setState({ ...DEFAULTS });
  }, []);
  const value = useMemo(() => ({ ...state, update, reset }), [state, update, reset]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useAppState = () => useContext(Ctx);

// Common user args passed to every ServerGroup call (brand/userEmailId/userRole/userId).
export const userArgs = (s) => ({ brand: s.brand, userEmailId: s.EmailID, userRole: s.Role, userId: s.UserID });
