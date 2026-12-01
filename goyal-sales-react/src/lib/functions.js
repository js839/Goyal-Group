// 1:1 port of lib/flutter_flow/custom_functions.dart — logic intentionally unchanged
// Bug fixes vs original: filterFunction sends bkstatus's own value; selectedAccessoriesJson returns the selection.

const toInt = (v) => {
  if (v == null) return 0;
  if (typeof v === 'number') return Number.isInteger(v) ? v : 0; // Dart: only `int` passes, doubles -> 0
  if (typeof v === 'string') { const n = parseInt(v.replace(/,/g, '').trim(), 10); return Number.isNaN(n) || !/^-?\d+$/.test(v.replace(/,/g, '').trim()) ? 0 : n; }
  return 0;
};
const pad2 = (n) => String(n).padStart(2, '0');
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

export function warmLeadsCount(leads) {
  if (leads == null) return 0;
  return leads.filter((s) => String(s).toLowerCase().trim() === 'moderate').length;
}

export function uniquetdid() {
  const now = new Date();
  const random = Date.now();
  let id = '';
  for (let i = 0; i < 6; i++) id += CHARS[(random + i) % CHARS.length];
  return `TD-${pad2(now.getDate())}${pad2(now.getMonth() + 1)}${pad2(now.getFullYear() % 100)}${id}`;
}

export function uniqueid() {
  const now = new Date();
  const id = Array.from({ length: 6 }, () => CHARS[Math.floor(Math.random() * CHARS.length)]).join('');
  return `HL-${pad2(now.getMonth() + 1)}${pad2(now.getFullYear() % 100)}-${id}`;
}

export function getInitials(fullName) {
  if (fullName == null) return '';
  fullName = Array.isArray(fullName) ? String(fullName[0] ?? '') : String(fullName);
  if (!fullName.trim()) return '';
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export function setExShowrRoom(pricelist) {
  if (!pricelist || !pricelist.length) return 0;
  let ex;
  for (const item of pricelist) ex = item.price_ex_showroom ?? 0;
  return ex ?? 0;
}

// Shared core of totalRec / totalRecAPI / onRoadCalculation (identical maths in the Dart source).
function priceCore(variant, pricelist, ewType, insuranceType, corporatediscount, vehicleexchange, consumerdis, discountamount, accessorieslist, selectedaccessorieslist, bookingamount, exchangevehicleamount, rctype, _customettype, sot, _queryType, myconveinece, essentialkit) {
  let totalRecAmt = 0, totalDisAmt = 0, exshowroom = 0, cowcess = 0, consumerdiscount = 0, loyaltybonus = 0, statuorycharges = 0,
    corporate = 0, exchangeOffer = 0, sotAmt = 0, conv = 0, kit = 0, rto = 0, ins = 0, ew = 0, tcs = 0, fastTag = 0, typeOfSale = '';
  for (const item of pricelist) {
    exshowroom = toInt(item.price_ex_showroom);
    cowcess = toInt(item.price_cow_cess);
    loyaltybonus = toInt(item.price_loyalty_amount);
    statuorycharges = toInt(item.price_statuory_charges);
    totalRecAmt += toInt(item.price_ex_showroom) + toInt(item.price_fast_tag) + toInt(item.price_statuory_charges);
    typeOfSale = item.type_of_sale;
    fastTag = toInt(item.price_fast_tag);
    tcs = toInt(item.price_tcs_amount);
    totalRecAmt += toInt(item.price_cow_cess);
    rto = rctype === 'Normal' ? toInt(item.price_rto_amount) : toInt(item.price_temp_rto_amount);
    if (ewType) ew = toInt(item[ewType.replaceAll(' ', '_')]);
    if (insuranceType) ins = toInt(item[insuranceType.replaceAll(' ', '_')]);
    if (corporatediscount === true) corporate = toInt(item.price_corporate_scheme);
    consumerdiscount = toInt(item.price_customer_scheme);
    if (vehicleexchange === true) exchangeOffer = toInt(item.price_exchange_scheme);
    if (sot === true) sotAmt = toInt(item.price_sot_amount);
    if (myconveinece === true) conv = toInt(item.price_myconveinece_amount);
    if (essentialkit === true) kit = toInt(variant === 'totalRec' ? item.price_essential_kit : item.price_essential_kit_amount);
  }
  let access = 0;
  const selectedPaidAccessories = [];
  for (const a of accessorieslist || []) {
    const partNo = a.parts_no?.toString() ?? '';
    if (selectedaccessorieslist?.length && selectedaccessorieslist.includes(partNo)) {
      access += toInt(a.mrp);
      selectedPaidAccessories.push({ parts_no: partNo, description: a.description ?? '', mrp: a.mrp });
    }
  }
  // NOTE: totalRec (queryType variant) adds `statuorycharges` local which in Dart is the never-assigned 0 var.
  totalRecAmt += rto + tcs + ew + ins + sotAmt + conv + kit + (variant === 'totalRec' ? 0 : statuorycharges);
  if (variant !== 'totalRec') totalRecAmt += access;
  totalDisAmt += corporate + consumerdiscount + exchangeOffer + loyaltybonus + (discountamount ?? 0);
  const bookingamt = bookingamount ?? 0;
  const exchangeamt = exchangevehicleamount ?? 0;
  return { totalRecAmt, totalDisAmt, exshowroom, cowcess, loyaltybonus, statuorycharges, corporate, consumerdiscount, exchangeOffer, sotAmt, kit, conv, selectedPaidAccessories, rto, exchangeamt, ins, tcs, ew, fastTag, consumerdis, typeOfSale, access, bookingamt };
}

export function totalRec(...args) {
  const [pricelist] = args;
  if (!pricelist || !pricelist.length) return 0;
  const queryType = args[14];
  const r = priceCore('totalRec', ...args);
  switch (queryType) {
    case 1: return r.totalRecAmt;
    case 2: return r.totalDisAmt;
    case 3: return r.totalRecAmt - r.totalDisAmt;
    case 4: return r.access;
    case 6: return r.exshowroom;
    case 7: return r.rto;
    case 8: return r.totalRecAmt - (r.totalDisAmt + r.bookingamt + r.exchangeamt);
    case 9: return r.ins;
    case 10: return r.tcs;
    case 11: return r.corporate;
    case 12: return r.ew;
    case 13: return r.exchangeOffer;
    case 14: return r.sotAmt;
    case 15: return r.conv;
    case 16: return r.kit;
    case 17: return r.cowcess;
    case 18: return r.statuorycharges;
    default: return 0;
  }
}

function details(r, withType) {
  const d = {
    total_rec_amt: r.totalRecAmt, total_dis_amt: r.totalDisAmt, net_on_road: r.totalRecAmt - r.totalDisAmt,
    accessories_amount: r.access, exshowroom: r.exshowroom, cowcess: r.cowcess, loyaltybonus: r.loyaltybonus,
    statuorycharges: r.statuorycharges, corporate_discount: r.corporate, consumer_discount: r.consumerdiscount,
    exchange_offer: r.exchangeOffer, sot_amt: r.sotAmt, kit_amt: r.kit, myconveinence_amt: r.conv,
    selectedPaidAccessories: r.selectedPaidAccessories, rto_amt: r.rto, exchangeamt: r.exchangeamt,
    insurance_amount: r.ins, tcs_amt: r.tcs, ew_amt: r.ew, fast_tag: r.fastTag, consumerdis: r.consumerdis,
  };
  if (withType) d.type_of_sale = r.typeOfSale;
  d.balance_amount = r.totalRecAmt - (r.totalDisAmt + r.bookingamt + r.exchangeamt);
  return JSON.stringify([d]);
}

export function totalRecAPI(...args) {
  if (!args[0] || !args[0].length) return [];
  return details(priceCore('api', ...args), false);
}

export function onRoadCalculation(...args) {
  if (!args[0] || !args[0].length) return [];
  return details(priceCore('api', ...args), true);
}

export function selectedAccessories(accessorieslist, selected) {
  if (!accessorieslist || !accessorieslist.length) return [];
  let amt = 0;
  const sel = [];
  for (const a of accessorieslist) {
    const partNo = a.parts_no?.toString() ?? '';
    if (selected?.length && selected.includes(partNo)) {
      amt += toInt(a.mrp);
      sel.push({ parts_no: partNo, description: a.description ?? '', mrp: a.mrp });
    }
  }
  return JSON.stringify([{ accessories_amount: amt, selectedPaidAccessories: sel }]);
}

export function selectedAccessoriesJson(selected) {
  // fixed: original returned [] whenever something was selected (inverted check)
  return selected != null && selected.length ? selected : [];
}

export function mergeSlap(ranges = [], incentives = []) {
  ranges ??= []; incentives ??= [];
  return ranges.map((r, i) => ({ range: r, incentive: i < incentives.length ? incentives[i] : 0 }));
}

export function whatsAppURL(mobileNo) {
  return 'https://api.whatsapp.com/send/?phone=91' + mobileNo;
}

const iso = (d) => { const x = new Date(d); const p = (n, l = 2) => String(n).padStart(l, '0'); return `${x.getFullYear()}-${p(x.getMonth() + 1)}-${p(x.getDate())}T${p(x.getHours())}:${p(x.getMinutes())}:${p(x.getSeconds())}.${p(x.getMilliseconds(), 3)}`; };

export function filterFunction(leadnature, fromDate, toDate, leadno, model, source, bookingno, bklive, bkstatus, lstatus) {
  const f = [];
  if (leadnature) f.push({ LeadNature: leadnature });
  if (fromDate != null) f.push({ FromDateRange: iso(fromDate) });
  if (toDate != null) f.push({ ToDateRange: iso(toDate) });
  if (leadno) f.push({ Leadno: leadno });
  if (model) f.push({ Model: model });
  if (source) f.push({ Source: source });
  if (bookingno) f.push({ BookingNo: bookingno });
  if (bklive) f.push({ bklive });
  if (bkstatus) f.push({ bkstatus }); // fixed: original sent bklive's value here
  if (lstatus) f.push({ lstatus });
  return JSON.stringify(f);
}

export function calculateEMI(loanAmount, annualInterestRate, tenureYears) {
  if (loanAmount <= 0 || annualInterestRate <= 0 || tenureYears <= 0) return 0;
  const r = annualInterestRate / 12 / 100;
  const n = tenureYears * 12;
  return (loanAmount * r * (1 + r) ** n) / ((1 + r) ** n - 1);
}

export function calculateLoanSummary(loanAmount, emi, tenureYears) {
  if (loanAmount <= 0 || emi <= 0 || tenureYears <= 0) return { totalMonths: 0, totalPayable: 0, totalInterest: 0, principalPercent: 0, interestPercent: 0 };
  const totalMonths = tenureYears * 12;
  const totalPayable = Math.round(emi * totalMonths);
  const totalInterest = Math.round(totalPayable - loanAmount);
  return {
    totalMonths, totalPayable, totalInterest,
    principalPercent: Math.round((loanAmount / totalPayable) * 100),
    interestPercent: Math.round((totalInterest / totalPayable) * 100),
  };
}

export function locationData(bookingData, locationName) {
  if (bookingData == null) return [];
  for (const item of bookingData) if (item && typeof item === 'object' && locationName in item) return item[locationName] ?? [];
  return [];
}

export function locationDataCount(bookingData, locationName) {
  return locationData(bookingData, locationName).length;
}
