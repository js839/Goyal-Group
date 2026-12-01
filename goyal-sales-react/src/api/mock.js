// DUMMY DATA LAYER — used only when USE_MOCK is on. Builds responses whose shape matches
// exactly the JSON paths the real app reads (shapes.json is generated from api_calls.dart).
import shapes from './shapes.json';

const NAMES = ['Rahul Sharma', 'Priya Verma', 'Amit Gupta', 'Neha Singh', 'Vikas Yadav', 'Pooja Jain', 'Rohit Mehta', 'Sneha Agarwal'];
const MODELS = ['CRETA', 'VENUE', 'VERNA', 'EXTER', 'i20', 'ALCAZAR', 'TUCSON', 'GRAND i10 NIOS'];
const VARIANTS = ['SX(O) 1.5 Turbo DCT', 'S(O) 1.2 MT', 'SX 1.5 CRDi AT', 'E 1.2 MT', 'Asta(O) IVT'];
const COLORS = ['Atlas White', 'Abyss Black', 'Titan Grey', 'Fiery Red', 'Starry Night'];
const LOCS = ['Jaipur - Tonk Road', 'Jaipur - Ajmer Road', 'Kota', 'Ajmer', 'Bhilwara'];
const STATUS = ['Hot', 'Warm', 'Cold', 'Booked', 'Lost'];
const pick = (a, i) => a[i % a.length];
const day = (i) => { const d = new Date(); d.setDate(d.getDate() - i); return d.toISOString().slice(0, 10); };

function fake(key, i) {
  const k = key.toLowerCase();
  if (k === 'status' || k === 'success' || k === 'ok') return true;
  if (k === 'message') return 'Success';
  if (/name/.test(k) && /customer|^name$|father|nominee|sales_person/.test(k)) return pick(NAMES, i + (/father|nominee/.test(k) ? 3 : 0));
  if (/mobile/.test(k)) return `98${(29000000 + i * 7731).toString().slice(0, 8)}`;
  if (/mail/.test(k)) return `user${i + 1}@example.com`;
  if (/model/.test(k)) return pick(MODELS, i);
  if (/var(i|ai)ant/.test(k)) return pick(VARIANTS, i);
  if (/color/.test(k)) return pick(COLORS, i);
  if (/fuel/.test(k)) return pick(['Petrol', 'Diesel', 'CNG'], i);
  if (/location|cluster/.test(k)) return pick(LOCS, i);
  if (/l_status|followup_status/.test(k)) return pick(STATUS, i);
  if (/nature/.test(k)) return pick(['Walk-in', 'Telephonic', 'Digital'], i);
  if (/source/.test(k)) return pick(['Walk-in', 'Website', 'Reference', 'Social Media'], i);
  if (/bull_?eye|test_drive|exchange|fin_req|finance_required|approved|loyalty$|prg|show_incentive/.test(k)) return pick(['Yes', 'No'], i);
  if (/date|_on$|created|follow_up$|start_time|end_time/.test(k)) return day(i);
  if (/_no$|^b_id$|^id$|lead_id|td_no|booking_no|lead_no/.test(k)) return `${k.includes('book') ? 'BK' : k.includes('td') ? 'TD' : 'LD'}${(24000 + i * 17)}`;
  if (/amount|amt|price|discount|showroom|cess|rto|tcs|insurance|scheme|bonus|charges|kit|tag|road|balance|target|incentive|sot|accessor/.test(k)) return Math.round(((i % 5) + 1) * (k.includes('showroom') || k.includes('road') ? 245000 : 4200));
  if (/^(live_|pending_|total_|inactive_|auto_|lost_|cancellation|finance|ew|free_stock|range)/.test(k)) return 12 + ((i * 7 + k.length) % 40);
  if (/role/.test(k)) return 'SC';
  if (/year/.test(k)) return String(2026 - (i % 2));
  if (/remark|description|reason/.test(k)) return pick(['Customer interested, call back on weekend', 'Price negotiation pending', 'Wants test drive first'], i);
  if (/address/.test(k)) return `${12 + i}, Malviya Nagar, Jaipur`;
  if (/state/.test(k)) return 'Rajasthan';
  if (/pin/.test(k)) return '302017';
  if (/pan/.test(k)) return 'ABCDE1234F';
  if (/aadhar/.test(k)) return '1234 5678 9012';
  return `${key.replace(/_/g, ' ')} ${i + 1}`;
}

let LIST_LEN = 8;
const SINGLE_RECORD = ['Hyundai Lead', 'Hyundai Booking', 'Hyundai Retail', 'Hyundai Cancellation', 'Hyundai Test Drive', 'Update Documents'];
function setPath(root, tokens, i0 = 0) {
  let node = root;
  for (let t = 0; t < tokens.length; t++) {
    const tok = tokens[t];
    const last = t === tokens.length - 1;
    if (tok === '[:]') continue;
    const nextIsList = tokens[t + 1] === '[:]';
    if (last) { if (!(tok in node)) node[tok] = fake(tok, i0); return; }
    if (nextIsList) {
      if (!Array.isArray(node[tok])) node[tok] = Array.from({ length: LIST_LEN }, () => ({}));
      const rest = tokens.slice(t + 2);
      node[tok].forEach((item, i) => { if (rest.length) setPath(item, rest, i); });
      return;
    }
    if (typeof node[tok] !== 'object' || node[tok] == null) node[tok] = {};
    node = node[tok];
  }
}

const LIST_KEYS = { source: 1, followup_status: 1, ownership_type: 1, rto_type: 1, cancellation_reasons: 1, states: 1, payment_mode: 1, preferred_bank: 1, mfg_year: 1, extended_warranty: 1, insurance_type: 1 };

export function mockResponse(callName, body) {
  const out = { status: true, message: 'Success' };
  LIST_LEN = SINGLE_RECORD.includes(callName) ? 1 : 8;
  for (const p of shapes[callName] || []) {
    const tokens = p.replace(/^\$/, '').split(/\.|(?=\[:\])/).filter(Boolean);
    setPath(out, tokens);
  }
  // master lists: return arrays of strings like the real data-masters endpoint
  if (callName.startsWith('Master List')) {
    const base = out.data && typeof out.data === 'object' ? out.data : (out.data = {});
    Object.keys(LIST_KEYS).forEach((k, j) => { base[k] = Array.from({ length: 5 }, (_, i) => fake(k, i + j)); });
  }
  // dropdown sources: $.data.data is a List<String>
  const STR_LISTS = {
    'Fuel List ': ['Petrol', 'Diesel', 'CNG'], 'Model List': MODELS, 'Variant List': VARIANTS, 'Color List': COLORS,
    'Chassis List ': ['MALBB51BLRM123401', 'MALBB51BLRM123402', 'MALBB51BLRM123403'], 'Engine No': ['G4FLRM00121', 'G4FLRM00122'],
    'Test Drive List': MODELS.slice(0, 4),
  };
  if (STR_LISTS[callName]) out.data = { ...(out.data || {}), data: STR_LISTS[callName] };
  if (callName === 'Accessories List') {
    out.data = { data: {
      paid: ['Mud Flaps', 'Floor Mats 3D', 'Body Cover', 'Seat Covers Premium', 'Dash Cam', 'Door Visor'].map((d, i) => ({ parts_no: `ACC-${1001 + i}`, description: d, mrp: 1500 + i * 950 })),
      free: [{ parts_no: 'FOC-1', description: 'Key Chain' }, { parts_no: 'FOC-2', description: 'Perfume' }],
    } };
  }
  // location-grouped lists: { data: { location: [..], data: [ { <loc>: [items] } ] } }
  if (['Get Leads By Location', 'Get Booking By Location', 'Get Retail By Location'].includes(callName)) {
    const locs = LOCS.slice(0, 4);
    out.data = {
      location: locs,
      data: locs.map((loc, li) => ({ [loc]: Array.from({ length: 3 + li }, (_, i) => {
        const k = li * 7 + i;
        return {
          id: 100 + k, b_id: 200 + k, r_id: 300 + k, Customer_Name: pick(NAMES, k), Customer_Mobile_No: fake('mobile', k), Model: pick(MODELS, k),
          Variant: pick(VARIANTS, k), Lead_No: `HL-1226-${(4800 + k)}`, Booking_No: `BK-${24000 + k}`, Retail_No: `RT-${51000 + k}`,
          Entry_Date: day(k), Approval_Remark: 'Discount above slab', Chassis_No: `MALBB51BLRM1234${k}`, l_nature: pick(['Hot', 'Moderate', 'Cold'], k),
        };
      }) })),
    };
  }
  if (callName === 'Check User Login') { out.ok = true; out.version_update = false; }
  if (callName === 'User Login' || callName === 'Check User Login') {
    out.status = true;
    out.data = { ...(out.data || {}), name: body?.username ? 'Demo Consultant' : 'Demo Consultant', role: 'SC', brand: 'Hyundai', cluster: 'Jaipur', location: 'Jaipur - Tonk Road', email_id: body?.username || 'demo@goyalgroup.in', mobile_no: '9829012345', login_token: 'demo-token', id: '101' };
  }
  // ---- core/dashboard overrides (shapes the core screens actually read) ----
  if (callName === 'User Login') {
    // UserLoginCall getters read $.ok and $.user.* — demo role can be forced with a username like "md@..." / "tl@..."
    const u = String(body?.username || '');
    const pre = u.split('@')[0].toUpperCase();
    const role = ['SC', 'TL', 'SM', 'GM', 'CEO', 'MD'].includes(pre) ? pre : 'SC';
    out.ok = true;
    out.user = { name: 'Demo Consultant', role, location: 'Jaipur - Tonk Road', cluster: 'Jaipur', email_id: u || 'demo@goyalgroup.in', login_token: 'demo-token', mobile_no: '9829012345', brand: 'Hyundai', id: '101' };
  }
  if (callName === 'Check User Login') { out.ok = true; out.version_update = false; }
  if (callName === 'Master List ') {
    // real data-masters returns lists of { name } objects
    const NAMED = { source: ['Walk-in', 'Website', 'Reference', 'Social Media', 'Digital'], followup_status: ['Hot', 'Warm', 'Cold', 'Booked', 'Lost'],
      cancellation_reasons: ['Price Issue', 'Finance Rejected', 'Bought Competitor', 'Plan Dropped'], states: ['Rajasthan', 'Delhi', 'Haryana', 'Gujarat'],
      ownership_type: ['Individual', 'Company', 'Partnership'], mfg_year: ['2026', '2025'], location: LOCS, payment_mode: ['Cash', 'Cheque', 'UPI', 'NEFT'],
      preferred_bank: ['HDFC Bank', 'ICICI Bank', 'SBI', 'Axis Bank'], extended_warranty: ['2 Year', '3 Year', '4 Year'], insurance_type: ['Zero Dep', 'Comprehensive', 'Third Party'],
      rto_type: ['Normal', 'Temporary'], corporate_category: ['Govt', 'PSU', 'Private'], tvs_insurance_type: ['1+5', '5+5'],
      kia_additional_service: ['Kia Care'], additional_service: ['Shield of Trust'], mg_additional_service: ['MG Shield'], loyalty_program: ['Exchange', 'Loyalty'] };
    for (const [k, v] of Object.entries(NAMED)) out[k] = v.map((name) => ({ name }));
  }
  if (callName === 'My Dashbaord' || callName === 'My Dashbaord Copy') {
    const d = out.data?.data || {};
    Object.assign(d, {
      live_leads: 48, pending_retail: 9, live_bookings: 21, pending_followup: 14, inactive_bookings: 4, total_leads: 63, auto_leads: 11,
      total_retail: 17, total_booking: 24, pending_booking_approval: 3, cancellation: 2, lost_leads: 6, pending_delviery: 5,
      finance: 12, insurance: 15, accessories: 10, ew: 7, target: 25, target_achieved: 17, incentive_earned: 18500, total_delviery: 17,
      target_reamrk: 'Sell 3 more cars to unlock ₹ 2,000 / car', free_stock: 38,
      target_slap: [{ range: '0 - 10', incentive: '₹ 500 / car' }, { range: '11 - 20', incentive: '₹ 1,000 / car' }, { range: '21+', incentive: '₹ 2,000 / car' }],
      achievement_per: '68%', pending_dis_approval: 2, lead_booking: 0.38, lead_booking_per: '38%', lead_retail: 0.27, lead_retail_per: '27%',
      booking_retail: 0.71, booking_retail_per: '71%', pending_target: 8, follow_up_done: 31, avg_daily_retail: 0.6, booking_plan: 3, retail_plan: 9,
      today_test_drive_model: 4,
    });
    out.data = { ...(out.data || {}), data: d };
  }
  if (callName === 'Location List') {
    out.data = { data: LOCS.map((l) => ({ name: l, value: l })) };
  }
  if (callName === 'Location Wise Details') {
    const rows = LOCS.map((l, i) => ({ name: l, value: 6 + ((i * 5) % 13) }));
    out.data = { data: { total: rows.reduce((a, r) => a + r.value, 0), data: rows } };
  }
  if (callName === 'Get Free Stock') {
    const rows = body?.variant
      ? COLORS.map((c, i) => ({ model: body.model, variant: body.variant, color: c, total: 1 + (i % 3) }))
      : body?.model
        ? VARIANTS.map((v, i) => ({ model: body.model, variant: v, total: 2 + ((i * 3) % 5) }))
        : MODELS.map((m, i) => ({ model: m, variant: pick(VARIANTS, i), total: 3 + ((i * 7) % 11) }));
    out.ok = true;
    out.data = { total_free_stock: rows.reduce((a, r) => a + r.total, 0), data: rows };
  }
  if (callName === 'Hyundai TestDrives' || callName === 'Hyundai Test Drive') {
    const rows = Array.from({ length: callName === 'Hyundai Test Drive' ? 1 : 6 }, (_, i) => ({
      id: 500 + i, td_no: `TD-0112${26 + i}AB${i}C`, l_no: `HL-1226-${4800 + i}`, model: pick(MODELS, i), test_drive_on: day(i % 2), sales_location: pick(LOCS, i),
      td_location: pick(['Showroom', 'Home'], i), home_address: `${12 + i}, Malviya Nagar, Jaipur`, remarks: 'Customer liked the ride quality',
      registration_no: `RJ14 CX ${1200 + i}`, leads: { l_customer_name: pick(NAMES, i), l_customer_mobile_no: fake('mobile', i) },
    }));
    out.data = { total_records: rows.length, data: rows };
  }
  return out;
}
