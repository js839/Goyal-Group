/* eslint-disable no-unused-vars -- generated: mirrors Dart params even when unused */
// AUTO-GENERATED from lib/backend/api_requests/api_calls.dart (FlutterFlow).
// Regenerate with convert_api.mjs instead of editing. Intentional fixes vs original: dashboard "end_date" sends endDate (was startDate);
// "filter" in bookings/retails/leads bodies is a properly escaped JSON string (original produced invalid JSON when filters were set).
import { makeApiCall, getJsonField, castToType, escapeStringForJson, serializeJson, serializeList, dartStr } from './apiManager';

export const ServerGroup = {
  getBaseUrl: ({ brand = 'Hyundai', userEmailId = '', userRole = '', userId = '', page = '' } = {}) =>
    'https://mis.gitanshmotors.com/api/',
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': 'sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9',
  },
};

/** Hyundai Leads — POST hyundai-lead (JSON) */
export const HyundaiLeadsCall = {
  callName: "Hyundai Leads",
  async call({ leadId = "", filtersJson, search = "", pending, lost, brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const filters = serializeJson(filtersJson, true);
    const ffApiRequestBody = `
{
  "scemailid": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "search": ${search == null ? 'null' : '"' + escapeStringForJson(search) + '"'},
  "filters": ${dartStr(filters)},
  "pending": ${pending == null ? 'null' : '"' + dartStr(pending) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "lost": ${lost == null ? 'null' : '"' + dartStr(lost) + '"'},
  "user_id": ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'}
}`;
    return makeApiCall({
      callName: "Hyundai Leads",
      apiUrl: `${baseUrl}hyundai-lead`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadsData: (response) => getJsonField(response, "$.data.data", true),
  totalActiveLeads: (response) => castToType(getJsonField(response, "$.data.total_records"), 'int'),
  leadnature: (response) => castToType(getJsonField(response, "$.data.data[:].l_nature"), 'String'),
  leadNo: (response) => (getJsonField(response, "$.data.data[:].l_no", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  bullseye: (response) => (getJsonField(response, "$.data.data[:].l_bull_eye", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  testdrive: (response) => (getJsonField(response, "$.data.data[:].l_test_drive", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
};

/** Hyundai TestDrives — POST get-td (JSON) */
export const HyundaiTestDrivesCall = {
  callName: "Hyundai TestDrives",
  async call({ startDate = "", endDate = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "scemailid": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "start_date": ${startDate == null ? 'null' : '"' + escapeStringForJson(startDate) + '"'},
  "end_date": ${endDate == null ? 'null' : '"' + escapeStringForJson(endDate) + '"'}
}`;
    return makeApiCall({
      callName: "Hyundai TestDrives",
      apiUrl: `${baseUrl}get-td`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadsData: (response) => getJsonField(response, "$.data.data", true),
  totalActiveLeads: (response) => castToType(getJsonField(response, "$.data.total_records"), 'int'),
  leadnature: (response) => castToType(getJsonField(response, "$.data.data[:].l_nature"), 'String'),
  leadNo: (response) => (getJsonField(response, "$.data.data[:].l_no", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  bullseye: (response) => (getJsonField(response, "$.data.data[:].l_bull_eye", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  testdrive: (response) => (getJsonField(response, "$.data.data[:].l_test_drive", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
};

/** Hyundai Bookings — POST hyundai-booking (JSON) */
export const HyundaiBookingsCall = {
  callName: "Hyundai Bookings",
  async call({ search = "", pending, level, approval, brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "scemailid": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "search": ${search == null ? 'null' : '"' + escapeStringForJson(search) + '"'},
  "pending": ${pending == null ? 'null' : '"' + dartStr(pending) + '"'},
  "level": ${level == null ? 'null' : '"' + dartStr(level) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "approval": ${approval == null ? 'null' : '"' + dartStr(approval) + '"'},
  "user_id": ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'},
  "page": ${page == null ? 'null' : '"' + escapeStringForJson(page) + '"'}
}`;
    return makeApiCall({
      callName: "Hyundai Bookings",
      apiUrl: `${baseUrl}hyundai-booking`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  bookingData: (response) => getJsonField(response, "$.data.data", true),
  totalActiveBookings: (response) => castToType(getJsonField(response, "$.data.total_records"), 'int'),
  leadnature: (response) => (getJsonField(response, "$.data.data[:].Model", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  leadNo: (response) => (getJsonField(response, "$.data.data[:].Booking_No", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  variant: (response) => (getJsonField(response, "$.data.data[:].Variant", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
};

/** Hyundai Cancellations — POST hyundai-cancellation (JSON) */
export const HyundaiCancellationsCall = {
  callName: "Hyundai Cancellations",
  async call({ search = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "scemailid": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "search": ${search == null ? 'null' : '"' + escapeStringForJson(search) + '"'},
  "user_id": ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'}
}`;
    return makeApiCall({
      callName: "Hyundai Cancellations",
      apiUrl: `${baseUrl}hyundai-cancellation`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  cancelData: (response) => getJsonField(response, "$.data.data", true),
  totalCancelBookings: (response) => castToType(getJsonField(response, "$.data.total_records"), 'int'),
  model: (response) => (getJsonField(response, "$.data.data[:].Model", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  bookingNo: (response) => (getJsonField(response, "$.data.data[:].Booking_No", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  variant: (response) => (getJsonField(response, "$.data.data[:].Variant", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
};

/** Hyundai Retails — POST hyundai-retail (JSON) */
export const HyundaiRetailsCall = {
  callName: "Hyundai Retails",
  async call({ search = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "scemailid": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "search": ${search == null ? 'null' : '"' + escapeStringForJson(search) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "user_id": ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'}
}`;
    return makeApiCall({
      callName: "Hyundai Retails",
      apiUrl: `${baseUrl}hyundai-retail`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadsData: (response) => getJsonField(response, "$.data.data", true),
  totalActiveLeads: (response) => castToType(getJsonField(response, "$.data.total_records"), 'int'),
  leadnature: (response) => (getJsonField(response, "$.data.data[:].Model", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  leadNo: (response) => (getJsonField(response, "$.data.data[:].Booking_No", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  variant: (response) => (getJsonField(response, "$.data.data[:].Variant", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
};

/** Hyundai Booking — POST hyundai-booking (JSON) */
export const HyundaiBookingCall = {
  callName: "Hyundai Booking",
  async call({ bookingid, brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "scemailid": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "bookingid": ${dartStr(bookingid)},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "user_id": ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'},
  "page": ${page == null ? 'null' : '"' + escapeStringForJson(page) + '"'}
}`;
    return makeApiCall({
      callName: "Hyundai Booking",
      apiUrl: `${baseUrl}hyundai-booking`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadsData: (response) => getJsonField(response, "$.data.data", true),
  totalActiveLeads: (response) => castToType(getJsonField(response, "$.data.total_records"), 'int'),
  model: (response) => castToType(getJsonField(response, "$.data.data[:].Model"), 'String'),
  bookingNo: (response) => castToType(getJsonField(response, "$.data.data[:].Booking_No"), 'String'),
  variant: (response) => castToType(getJsonField(response, "$.data.data[:].Variant"), 'String'),
  color: (response) => castToType(getJsonField(response, "$.data.data[:].Color"), 'String'),
  customerName: (response) => castToType(getJsonField(response, "$.data.data[:].Customer_Name"), 'String'),
  enquiryNo: (response) => castToType(getJsonField(response, "$.data.data[:].Lead_No"), 'String'),
  fathername: (response) => castToType(getJsonField(response, "$.data.data[:].Father_Name"), 'String'),
  address: (response) => castToType(getJsonField(response, "$.data.data[:].Registration_Address"), 'String'),
  state: (response) => castToType(getJsonField(response, "$.data.data[:].State"), 'String'),
  pinCode: (response) => castToType(getJsonField(response, "$.data.data[:].Pin_Code"), 'int'),
  customerMobile: (response) => castToType(getJsonField(response, "$.data.data[:].Customer_Mobile_No"), 'String'),
  customerEmailId: (response) => castToType(getJsonField(response, "$.data.data[:].E_mail_id"), 'String'),
  pannumber: (response) => castToType(getJsonField(response, "$.data.data[:].PAN_Number"), 'String'),
  aadharNumber: (response) => castToType(getJsonField(response, "$.data.data[:].Aadhar_Number"), 'String'),
  typeofSale: (response) => castToType(getJsonField(response, "$.data.data[:].Type_of_sale"), 'String'),
  corporateDiscount: (response) => castToType(getJsonField(response, "$.data.data[:].Corporate_Discount"), 'String'),
  fuel: (response) => castToType(getJsonField(response, "$.data.data[:].Fuel_Type"), 'String'),
  vehicleExchange: (response) => castToType(getJsonField(response, "$.data.data[:].Vehicle_Exchange"), 'String'),
  rTOType: (response) => castToType(getJsonField(response, "$.data.data[:].RTO_Type"), 'String'),
  mfgYear: (response) => castToType(getJsonField(response, "$.data.data[:].MFG_Year"), 'String'),
  exshowroom: (response) => castToType(getJsonField(response, "$.data.data[:].Ex_Showroom"), 'String'),
  accAmount: (response) => castToType(getJsonField(response, "$.data.data[:].Accessories_Amount"), 'String'),
  rTOAmount: (response) => castToType(getJsonField(response, "$.data.data[:].RTO_Amount"), 'String'),
  coatingAmount: (response) => castToType(getJsonField(response, "$.data.data[:].Coating_Amount"), 'String'),
  tCSAmount: (response) => castToType(getJsonField(response, "$.data.data[:].TCS_Amount"), 'String'),
  cowCess: (response) => castToType(getJsonField(response, "$.data.data[:].COW_CESS"), 'String'),
  insurancetype: (response) => castToType(getJsonField(response, "$.data.data[:].Insurance_Type"), 'String'),
  insuranceAMount: (response) => castToType(getJsonField(response, "$.data.data[:].Insurance_Amount"), 'String'),
  eWType: (response) => castToType(getJsonField(response, "$.data.data[:].Extended_Warranty_Type"), 'String'),
  eWAmount: (response) => castToType(getJsonField(response, "$.data.data[:].Extended_Warranty_Amount"), 'String'),
  insuranceDiscount: (response) => castToType(getJsonField(response, "$.data.data[:].Insurance_Discount"), 'String'),
  totalREC: (response) => castToType(getJsonField(response, "$.data.data[:].Total_Rec_Amount"), 'String'),
  exchangeAmount: (response) => castToType(getJsonField(response, "$.data.data[:].Exchange_Amount"), 'String'),
  exchangeBonus: (response) => castToType(getJsonField(response, "$.data.data[:].Exchange_discount_Amount"), 'String'),
  gTDiscount: (response) => castToType(getJsonField(response, "$.data.data[:].GT_Discount_Amount"), 'String'),
  coatingDiscount: (response) => castToType(getJsonField(response, "$.data.data[:].Coating_Discount"), 'String'),
  consumerAMount: (response) => castToType(getJsonField(response, "$.data.data[:].Consumer_Sch_Amount"), 'String'),
  totalOnRoad: (response) => castToType(getJsonField(response, "$.data.data[:].Total_On_Road_Price"), 'String'),
  corporateAmount: (response) => castToType(getJsonField(response, "$.data.data[:].Corporate_Sch_Amount"), 'String'),
  bookingAmount: (response) => castToType(getJsonField(response, "$.data.data[:].Booking_Amount"), 'String'),
  discountAMount: (response) => castToType(getJsonField(response, "$.data.data[:].Discount_Amount"), 'String'),
  payementMode: (response) => castToType(getJsonField(response, "$.data.data[:].Payment_Mode_List"), 'String'),
  balanceAmount: (response) => castToType(getJsonField(response, "$.data.data[:].Balance_Amount"), 'String'),
  financeRequired: (response) => castToType(getJsonField(response, "$.data.data[:].Finance_Required"), 'String'),
  financeAmount: (response) => castToType(getJsonField(response, "$.data.data[:].Finance_Amount"), 'String'),
  deliveryDate: (response) => castToType(getJsonField(response, "$.data.data[:].Delivery_Date"), 'String'),
  bookingID: (response) => castToType(getJsonField(response, "$.data.data[:].b_id"), 'int'),
  approved: (response) => castToType(getJsonField(response, "$.data.data[:].Approved"), 'String'),
  fOCAccessrioes: (response) => castToType(getJsonField(response, "$.data.data[:].FOC_Accessrioes"), 'String'),
  bullsEye: (response) => castToType(getJsonField(response, "$.data.data[:].BullsEye"), 'String'),
  discountApproval: (response) => castToType(getJsonField(response, "$.data.data[:].Discount_Approval"), 'String'),
  discountApprovalRole: (response) => castToType(getJsonField(response, "$.data.data[:].Discount_Approval_Role"), 'String'),
  managerStatus: (response) => castToType(getJsonField(response, "$.data.data[:].Approved"), 'String'),
  managerStatusRole: (response) => castToType(getJsonField(response, "$.data.data[:].Manager_Approval_Role"), 'String'),
  sotamount: (response) => castToType(getJsonField(response, "$.data.data[:].SOTAmount"), 'int'),
  loyaltyamount: (response) => castToType(getJsonField(response, "$.data.data[:].loyalty_amount"), 'String'),
  loyalty: (response) => castToType(getJsonField(response, "$.data.data[:].loyalty"), 'String'),
  statutoryCharges: (response) => castToType(getJsonField(response, "$.data.data[:].StatutoryCharges"), 'String'),
  nomineeName: (response) => castToType(getJsonField(response, "$.data.data[:].Nominee_Name"), 'String'),
  nomineeAge: (response) => castToType(getJsonField(response, "$.data.data[:].Nominee_Age"), 'String'),
  nomineeRelationship: (response) => castToType(getJsonField(response, "$.data.data[:].Nominee_Relation"), 'String'),
  sCMailId: (response) => castToType(getJsonField(response, "$.data.data[:].SC_Mail_Id"), 'String'),
  tenDeliveryDate: (response) => castToType(getJsonField(response, "$.data.data[:].Delivery_Date"), 'String'),
  sCname: (response) => castToType(getJsonField(response, "$.data.data[:].Sales_Person"), 'String'),
};

/** Get Booking By Location — POST bookings (JSON) */
export const GetBookingByLocationCall = {
  callName: "Get Booking By Location",
  async call({ approval, search = "", filterJson, bookingType = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const filter = serializeJson(filterJson, true);
    const ffApiRequestBody = `
{
  "scemailid": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "approval": ${approval == null ? 'null' : '"' + dartStr(approval) + '"'},
  "user_id": ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'},
  "search": ${search == null ? 'null' : '"' + escapeStringForJson(search) + '"'},
  "filter": ${JSON.stringify(dartStr(filter))},
  "booking_type": ${bookingType == null ? 'null' : '"' + escapeStringForJson(bookingType) + '"'},
  "page": ${page == null ? 'null' : '"' + escapeStringForJson(page) + '"'}
}`;
    return makeApiCall({
      callName: "Get Booking By Location",
      apiUrl: `${baseUrl}bookings`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  location: (response) => (getJsonField(response, "$.data.location", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  prg: (response) => getJsonField(response, "$.data.data.PRG", true),
  data: (response) => getJsonField(response, "$.data.data", true),
};

/** Get Retail By Location — POST retails (JSON) */
export const GetRetailByLocationCall = {
  callName: "Get Retail By Location",
  async call({ approval, search = "", filterJson, brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const filter = serializeJson(filterJson, true);
    const ffApiRequestBody = `
{
  "scemailid": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "approval": ${approval == null ? 'null' : '"' + dartStr(approval) + '"'},
  "user_id": ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'},
  "search": ${search == null ? 'null' : '"' + escapeStringForJson(search) + '"'},
  "filter": ${JSON.stringify(dartStr(filter))},
  "page": ${page == null ? 'null' : '"' + escapeStringForJson(page) + '"'}
}`;
    return makeApiCall({
      callName: "Get Retail By Location",
      apiUrl: `${baseUrl}retails`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  location: (response) => (getJsonField(response, "$.data.location", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  prg: (response) => getJsonField(response, "$.data.data.PRG", true),
  data: (response) => getJsonField(response, "$.data.data", true),
};

/** Get Leads By Location — POST leads (JSON) */
export const GetLeadsByLocationCall = {
  callName: "Get Leads By Location",
  async call({ search = "", filterJson, leadType = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const filter = serializeJson(filterJson, true);
    const ffApiRequestBody = `
{
  "scemailid": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "user_id": ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'},
  "search": ${search == null ? 'null' : '"' + escapeStringForJson(search) + '"'},
  "filter": ${JSON.stringify(dartStr(filter))},
  "LeadType": ${leadType == null ? 'null' : '"' + escapeStringForJson(leadType) + '"'}
}`;
    return makeApiCall({
      callName: "Get Leads By Location",
      apiUrl: `${baseUrl}leads`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  location: (response) => (getJsonField(response, "$.data.location", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  prg: (response) => getJsonField(response, "$.data.data.PRG", true),
  data: (response) => getJsonField(response, "$.data.data", true),
};

/** Hyundai Cancellation — POST hyundai-cancellation (JSON) */
export const HyundaiCancellationCall = {
  callName: "Hyundai Cancellation",
  async call({ cancellationid, search = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "scemailid": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "cancellationid": ${cancellationid == null ? 'null' : '"' + dartStr(cancellationid) + '"'},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "search": ${search == null ? 'null' : '"' + escapeStringForJson(search) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "user_id": ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'}
}`;
    return makeApiCall({
      callName: "Hyundai Cancellation",
      apiUrl: `${baseUrl}hyundai-cancellation`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadsData: (response) => getJsonField(response, "$.data.data", true),
  totalActiveLeads: (response) => castToType(getJsonField(response, "$.data.total_records"), 'int'),
  model: (response) => castToType(getJsonField(response, "$.data.data[:].Model"), 'String'),
  bookingNo: (response) => castToType(getJsonField(response, "$.data.data[:].Booking_No"), 'String'),
  variant: (response) => castToType(getJsonField(response, "$.data.data[:].Variant"), 'String'),
  color: (response) => castToType(getJsonField(response, "$.data.data[:].Color"), 'String'),
  customerName: (response) => castToType(getJsonField(response, "$.data.data[:].Customer_Name"), 'String'),
  enquiryNo: (response) => castToType(getJsonField(response, "$.data.data[:].Lead_No"), 'String'),
  fathername: (response) => castToType(getJsonField(response, "$.data.data[:].Father_Name"), 'String'),
  address: (response) => castToType(getJsonField(response, "$.data.data[:].Registration_Address"), 'String'),
  state: (response) => castToType(getJsonField(response, "$.data.data[:].State"), 'String'),
  pinCode: (response) => castToType(getJsonField(response, "$.data.data[:].Pin_Code"), 'int'),
  customerMobile: (response) => castToType(getJsonField(response, "$.data.data[:].Customer_Mobile_No"), 'String'),
  customerEmailId: (response) => castToType(getJsonField(response, "$.data.data[:].E_mail_id"), 'String'),
  pannumber: (response) => castToType(getJsonField(response, "$.data.data[:].PAN_Number"), 'String'),
  aadharNumber: (response) => castToType(getJsonField(response, "$.data.data[:].Aadhar_Number"), 'String'),
  typeofSale: (response) => castToType(getJsonField(response, "$.data.data[:].Type_of_sale"), 'String'),
  corporateDiscount: (response) => castToType(getJsonField(response, "$.data.data[:].Corporate_Discount"), 'String'),
  fuel: (response) => castToType(getJsonField(response, "$.data.data[:].Fuel_Type"), 'String'),
  vehicleExchange: (response) => castToType(getJsonField(response, "$.data.data[:].Vehicle_Exchange"), 'String'),
  rTOType: (response) => castToType(getJsonField(response, "$.data.data[:].RTO_Type"), 'String'),
  mfgYear: (response) => castToType(getJsonField(response, "$.data.data[:].MFG_Year"), 'String'),
  exshowroom: (response) => castToType(getJsonField(response, "$.data.data[:].Ex_Showroom"), 'String'),
  accAmount: (response) => castToType(getJsonField(response, "$.data.data[:].Accessories_Amount"), 'String'),
  rTOAmount: (response) => castToType(getJsonField(response, "$.data.data[:].RTO_Amount"), 'String'),
  coatingAmount: (response) => castToType(getJsonField(response, "$.data.data[:].Coating_Amount"), 'String'),
  tCSAmount: (response) => castToType(getJsonField(response, "$.data.data[:].TCS_Amount"), 'String'),
  cowCess: (response) => castToType(getJsonField(response, "$.data.data[:].COW_CESS"), 'String'),
  insurancetype: (response) => castToType(getJsonField(response, "$.data.data[:].Insurance_Type"), 'String'),
  insuranceAMount: (response) => castToType(getJsonField(response, "$.data.data[:].Insurance_Amount"), 'String'),
  eWType: (response) => castToType(getJsonField(response, "$.data.data[:].Extended_Warranty_Type"), 'String'),
  eWAmount: (response) => castToType(getJsonField(response, "$.data.data[:].Extended_Warranty_Amount"), 'String'),
  insuranceDiscount: (response) => castToType(getJsonField(response, "$.data.data[:].Insurance_Discount"), 'String'),
  totalREC: (response) => castToType(getJsonField(response, "$.data.data[:].Total_Rec_Amount"), 'String'),
  exchangeAmount: (response) => castToType(getJsonField(response, "$.data.data[:].Exchange_Amount"), 'String'),
  exchangeBonus: (response) => castToType(getJsonField(response, "$.data.data[:].Exchange_discount_Amount"), 'String'),
  gTDiscount: (response) => castToType(getJsonField(response, "$.data.data[:].GT_Discount_Amount"), 'String'),
  coatingDiscount: (response) => castToType(getJsonField(response, "$.data.data[:].Coating_Discount"), 'String'),
  consumerAMount: (response) => castToType(getJsonField(response, "$.data.data[:].Consumer_Sch_Amount"), 'String'),
  totalOnRoad: (response) => castToType(getJsonField(response, "$.data.data[:].Total_On_Road_Price"), 'String'),
  corporateAmount: (response) => castToType(getJsonField(response, "$.data.data[:].Corporate_Sch_Amount"), 'String'),
  bookingAmount: (response) => castToType(getJsonField(response, "$.data.data[:].Booking_Amount"), 'String'),
  discountAMount: (response) => castToType(getJsonField(response, "$.data.data[:].Discount_Amount"), 'String'),
  payementMode: (response) => castToType(getJsonField(response, "$.data.data[:].Payment_Mode_List"), 'String'),
  balanceAmount: (response) => castToType(getJsonField(response, "$.data.data[:].Balance_Amount"), 'String'),
  financeRequired: (response) => castToType(getJsonField(response, "$.data.data[:].Finance_Required"), 'String'),
  financeAmount: (response) => castToType(getJsonField(response, "$.data.data[:].Finance_Amount"), 'String'),
  deliveryDate: (response) => castToType(getJsonField(response, "$.data.data[:].Delivery_Date"), 'String'),
  bookingID: (response) => castToType(getJsonField(response, "$.data.data[:].b_id"), 'int'),
};

/** Hyundai Retail — POST hyundai-retail (JSON) */
export const HyundaiRetailCall = {
  callName: "Hyundai Retail",
  async call({ retailid, search = "", approval, brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "scemailid": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "retailid": ${dartStr(retailid)},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "search": ${search == null ? 'null' : '"' + escapeStringForJson(search) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "user_id": ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'},
  "page": ${page == null ? 'null' : '"' + escapeStringForJson(page) + '"'},
  "approval": ${approval == null ? 'null' : '"' + dartStr(approval) + '"'}
}`;
    return makeApiCall({
      callName: "Hyundai Retail",
      apiUrl: `${baseUrl}hyundai-retail`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  retailData: (response) => getJsonField(response, "$.data.data", true),
  totalRetail: (response) => castToType(getJsonField(response, "$.data.total_records"), 'int'),
  model: (response) => castToType(getJsonField(response, "$.data.data[:].Model"), 'String'),
  bookingNo: (response) => castToType(getJsonField(response, "$.data.data[:].Booking_No"), 'String'),
  variant: (response) => castToType(getJsonField(response, "$.data.data[:].Variant"), 'String'),
  color: (response) => castToType(getJsonField(response, "$.data.data[:].Color"), 'String'),
  incentiveBtn: (response) => castToType(getJsonField(response, "$.data.data[:].show_incentive_btn"), 'int'),
  cowcess: (response) => castToType(getJsonField(response, "$.data.data[:].COW_CESS"), 'String'),
  discountApproval: (response) => castToType(getJsonField(response, "$.data.data[:].Discount_Approval"), 'String'),
  discountApprovalBy: (response) => castToType(getJsonField(response, "$.data.data[:].Discount_Approval_By"), 'String'),
  customerName: (response) => castToType(getJsonField(response, "$.data.data[:].Customer_Name"), 'String'),
  customerMobile: (response) => castToType(getJsonField(response, "$.data.data[:].Customer_Mobile_No"), 'String'),
  emailid: (response) => castToType(getJsonField(response, "$.data.data[:].E_mail_id"), 'String'),
  typeofsale: (response) => castToType(getJsonField(response, "$.data.data[:].Type_of_sale"), 'String'),
  fuel: (response) => castToType(getJsonField(response, "$.data.data[:].Fuel_Type"), 'String'),
};

/** Hyundai Lead — POST hyundai-lead (JSON) */
export const HyundaiLeadCall = {
  callName: "Hyundai Lead",
  async call({ leadId = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "scemailid": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "leadid": ${leadId == null ? 'null' : '"' + escapeStringForJson(leadId) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "user_id": ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'}
}`;
    return makeApiCall({
      callName: "Hyundai Lead",
      apiUrl: `${baseUrl}hyundai-lead`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadsData: (response) => getJsonField(response, "$.data.data", true),
  totalActiveLeads: (response) => castToType(getJsonField(response, "$.data.total_records"), 'int'),
  leadnature: (response) => castToType(getJsonField(response, "$.data.data[:].l_nature"), 'String'),
  leadNo: (response) => castToType(getJsonField(response, "$.data.data[:].l_no"), 'String'),
  entryDate: (response) => castToType(getJsonField(response, "$.data.data[:].l_entry_date"), 'String'),
  customerName: (response) => castToType(getJsonField(response, "$.data.data[:].l_customer_name"), 'String'),
  customerMobile: (response) => castToType(getJsonField(response, "$.data.data[:].l_customer_mobile_no"), 'String'),
  fuel: (response) => castToType(getJsonField(response, "$.data.data[:].l_fuel"), 'String'),
  model: (response) => castToType(getJsonField(response, "$.data.data[:].l_model"), 'String'),
  variant: (response) => castToType(getJsonField(response, "$.data.data[:].l_varaint"), 'String'),
  financeRequired: (response) => castToType(getJsonField(response, "$.data.data[:].l_fin_req"), 'String'),
  remark: (response) => castToType(getJsonField(response, "$.data.data[:].l_remark"), 'String'),
  cluster: (response) => castToType(getJsonField(response, "$.data.data[:].l_cluster"), 'String'),
  source: (response) => castToType(getJsonField(response, "$.data.data[:].l_source"), 'String'),
  typeofSale: (response) => castToType(getJsonField(response, "$.data.data[:].l_corporate"), 'String'),
  vehicleExchange: (response) => castToType(getJsonField(response, "$.data.data[:].l_v_exchange"), 'String'),
  timeStamp: (response) => castToType(getJsonField(response, "$.data.data[:].l_created_on"), 'String'),
  followupremark: (response) => castToType(getJsonField(response, "$.data.data[:].l_follow_up_remark"), 'String'),
  status: (response) => castToType(getJsonField(response, "$.data.data[:].l_status"), 'String'),
  nextFollowUp: (response) => castToType(getJsonField(response, "$.data.data[:].l_next_follow_up"), 'String'),
  category: (response) => castToType(getJsonField(response, "$.data.data[:].all_remark[:].lr_category"), 'String'),
  allFollowUp: (response) => getJsonField(response, "$.data.data[:].all_remark", true),
  bullsEye: (response) => castToType(getJsonField(response, "$.data.data[:].l_bull_eye"), 'String'),
  emailid: (response) => castToType(getJsonField(response, "$.data.data[:].l_customer_email_id"), 'String'),
};

/** Update Documents — POST upload-documents (MULTIPART) */
export const UpdateDocumentsCall = {
  callName: "Update Documents",
  async call({ salesLocation = "", remark = "", bookingNo = "", aadharCard, photo, bookingForm, entryType = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    return makeApiCall({
      callName: "Update Documents",
      apiUrl: `${baseUrl}upload-documents`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: { "sales_location": salesLocation, "remark": remark, "booking_no": bookingNo, "pan_card": photo, "brand": brand, "user_email_id": userEmailId, "page": page, "aadhar_card": aadharCard, "booking_form": bookingForm, "entry_type": entryType },
      body: undefined,
      bodyType: "MULTIPART",
    });
  },
  leadsData: (response) => getJsonField(response, "$.data.data", true),
  totalActiveLeads: (response) => castToType(getJsonField(response, "$.data.total_records"), 'int'),
  leadnature: (response) => castToType(getJsonField(response, "$.data.data[:].l_nature"), 'String'),
  leadNo: (response) => castToType(getJsonField(response, "$.data.data[:].l_no"), 'String'),
  entryDate: (response) => castToType(getJsonField(response, "$.data.data[:].l_entry_date"), 'String'),
  customerName: (response) => castToType(getJsonField(response, "$.data.data[:].l_customer_name"), 'String'),
  customerMobile: (response) => castToType(getJsonField(response, "$.data.data[:].l_customer_mobile_no"), 'String'),
  fuel: (response) => castToType(getJsonField(response, "$.data.data[:].l_fuel"), 'String'),
  model: (response) => castToType(getJsonField(response, "$.data.data[:].l_model"), 'String'),
  variant: (response) => castToType(getJsonField(response, "$.data.data[:].l_varaint"), 'String'),
  financeRequired: (response) => castToType(getJsonField(response, "$.data.data[:].l_fin_req"), 'String'),
  remark: (response) => castToType(getJsonField(response, "$.data.data[:].l_remark"), 'String'),
  cluster: (response) => castToType(getJsonField(response, "$.data.data[:].l_cluster"), 'String'),
  source: (response) => castToType(getJsonField(response, "$.data.data[:].l_source"), 'String'),
  typeofSale: (response) => castToType(getJsonField(response, "$.data.data[:].l_corporate"), 'String'),
  vehicleExchange: (response) => castToType(getJsonField(response, "$.data.data[:].l_v_exchange"), 'String'),
  timeStamp: (response) => castToType(getJsonField(response, "$.data.data[:].l_created_on"), 'String'),
  followupremark: (response) => castToType(getJsonField(response, "$.data.data[:].l_follow_up_remark"), 'String'),
  status: (response) => castToType(getJsonField(response, "$.data.data[:].l_status"), 'String'),
  nextFollowUp: (response) => castToType(getJsonField(response, "$.data.data[:].l_next_follow_up"), 'String'),
  category: (response) => castToType(getJsonField(response, "$.data.data[:].all_remark[:].lr_category"), 'String'),
  allFollowUp: (response) => getJsonField(response, "$.data.data[:].all_remark", true),
  bullsEye: (response) => castToType(getJsonField(response, "$.data.data[:].l_bull_eye"), 'String'),
  emailid: (response) => castToType(getJsonField(response, "$.data.data[:].l_customer_email_id"), 'String'),
};

/** Hyundai Test Drive — POST get-td (JSON) */
export const HyundaiTestDriveCall = {
  callName: "Hyundai Test Drive",
  async call({ tdid = "", startDate = "", endDate = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "scemailid": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "start_date": ${startDate == null ? 'null' : '"' + escapeStringForJson(startDate) + '"'},
  "end_date": ${endDate == null ? 'null' : '"' + escapeStringForJson(endDate) + '"'},
  "tdid": ${tdid == null ? 'null' : '"' + escapeStringForJson(tdid) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'}
}`;
    return makeApiCall({
      callName: "Hyundai Test Drive",
      apiUrl: `${baseUrl}get-td`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadsData: (response) => getJsonField(response, "$.data.data", true),
  totalActiveLeads: (response) => castToType(getJsonField(response, "$.data.total_records"), 'int'),
  leadnature: (response) => castToType(getJsonField(response, "$.data.data[:].l_nature"), 'String'),
  leadNo: (response) => castToType(getJsonField(response, "$.data.data[:].l_no"), 'String'),
  entryDate: (response) => castToType(getJsonField(response, "$.data.data[:].l_entry_date"), 'String'),
  customerName: (response) => castToType(getJsonField(response, "$.data.data[:].l_customer_name"), 'String'),
  customerMobile: (response) => castToType(getJsonField(response, "$.data.data[:].l_customer_mobile_no"), 'String'),
  fuel: (response) => castToType(getJsonField(response, "$.data.data[:].l_fuel"), 'String'),
  model: (response) => castToType(getJsonField(response, "$.data.data[:].l_model"), 'String'),
  variant: (response) => castToType(getJsonField(response, "$.data.data[:].l_varaint"), 'String'),
  financeRequired: (response) => castToType(getJsonField(response, "$.data.data[:].l_fin_req"), 'String'),
  remark: (response) => castToType(getJsonField(response, "$.data.data[:].l_remark"), 'String'),
  cluster: (response) => castToType(getJsonField(response, "$.data.data[:].l_cluster"), 'String'),
  source: (response) => castToType(getJsonField(response, "$.data.data[:].l_source"), 'String'),
  typeofSale: (response) => castToType(getJsonField(response, "$.data.data[:].l_corporate"), 'String'),
  vehicleExchange: (response) => castToType(getJsonField(response, "$.data.data[:].l_v_exchange"), 'String'),
  timeStamp: (response) => castToType(getJsonField(response, "$.data.data[:].l_created_on"), 'String'),
  followupremark: (response) => castToType(getJsonField(response, "$.data.data[:].l_follow_up_remark"), 'String'),
  status: (response) => castToType(getJsonField(response, "$.data.data[:].l_status"), 'String'),
  nextFollowUp: (response) => castToType(getJsonField(response, "$.data.data[:].l_next_follow_up"), 'String'),
  category: (response) => castToType(getJsonField(response, "$.data.data[:].all_remark[:].lr_category"), 'String'),
  allFollowUp: (response) => getJsonField(response, "$.data.data[:].all_remark", true),
  bullsEye: (response) => castToType(getJsonField(response, "$.data.data[:].l_bull_eye"), 'String'),
  tDNo: (response) => (getJsonField(response, "$.data.data[:].td_no", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  tDModel: (response) => (getJsonField(response, "$.data.data[:].model", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  registrationno: (response) => (getJsonField(response, "$.data.data[:].registration_no", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  testdrivedate: (response) => (getJsonField(response, "$.data.data[:].test_drive_on", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  saleslocation: (response) => (getJsonField(response, "$.data.data[:].sales_location", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  tDLocation: (response) => (getJsonField(response, "$.data.data[:].td_location", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  homeaddress: (response) => (getJsonField(response, "$.data.data[:].home_address", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  starttime: (response) => getJsonField(response, "$.data.data[:].start_time", true),
  endtime: (response) => getJsonField(response, "$.data.data[:].end_time", true),
};

/** Hyundai Save Lead Response — POST save-lead-responses (JSON) */
export const HyundaiSaveLeadResponseCall = {
  callName: "Hyundai Save Lead Response",
  async call({ leadNo = "", status = "", nextFollowUp = "", remark = "", category = "", scName = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "lead_no": ${leadNo == null ? 'null' : '"' + escapeStringForJson(leadNo) + '"'},
  "status": ${status == null ? 'null' : '"' + escapeStringForJson(status) + '"'},
  "next_follow_up": ${nextFollowUp == null ? 'null' : '"' + escapeStringForJson(nextFollowUp) + '"'},
  "remark": ${remark == null ? 'null' : '"' + escapeStringForJson(remark) + '"'},
  "category": ${category == null ? 'null' : '"' + escapeStringForJson(category) + '"'},
  "sc_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "sc_name": ${scName == null ? 'null' : '"' + escapeStringForJson(scName) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'}
}`;
    return makeApiCall({
      callName: "Hyundai Save Lead Response",
      apiUrl: `${baseUrl}save-lead-responses`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  status: (response) => castToType(getJsonField(response, "$.success"), 'bool'),
  leadID: (response) => castToType(getJsonField(response, "$.data.lead_id"), 'int'),
};

/** Hyundai Save Lead — POST save-hyundai-lead (JSON) */
export const HyundaiSaveLeadCall = {
  callName: "Hyundai Save Lead",
  async call({ location = "", cluster = "", scName = "", scMobileNo = "", typeOfSale = "", source = "", customerName = "", customerMobileNo = "", customerEmailId = "", fuel = "", model = "", variant = "", remark = "", vehicleexchange = true, financerequired = true, nature = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "location": ${location == null ? 'null' : '"' + escapeStringForJson(location) + '"'},
  "cluster": ${cluster == null ? 'null' : '"' + escapeStringForJson(cluster) + '"'},
  "type_of_sale": ${typeOfSale == null ? 'null' : '"' + escapeStringForJson(typeOfSale) + '"'},
  "remark": ${remark == null ? 'null' : '"' + escapeStringForJson(remark) + '"'},
  "sc_mobile_no": ${scMobileNo == null ? 'null' : '"' + escapeStringForJson(scMobileNo) + '"'},
  "sc_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "sc_name": ${scName == null ? 'null' : '"' + escapeStringForJson(scName) + '"'},
  "source": ${source == null ? 'null' : '"' + escapeStringForJson(source) + '"'},
  "customer_name": ${customerName == null ? 'null' : '"' + escapeStringForJson(customerName) + '"'},
  "customer_mobile_no": ${customerMobileNo == null ? 'null' : '"' + escapeStringForJson(customerMobileNo) + '"'},
  "customer_email_id": ${customerEmailId == null ? 'null' : '"' + escapeStringForJson(customerEmailId) + '"'},
  "fuel": ${fuel == null ? 'null' : '"' + escapeStringForJson(fuel) + '"'},
  "model": ${model == null ? 'null' : '"' + escapeStringForJson(model) + '"'},
  "variant": ${variant == null ? 'null' : '"' + escapeStringForJson(variant) + '"'},
  "nature": ${nature == null ? 'null' : '"' + escapeStringForJson(nature) + '"'},
  "exchnage": ${vehicleexchange == null ? 'null' : '"' + dartStr(vehicleexchange) + '"'},
  "finance": ${financerequired == null ? 'null' : '"' + dartStr(financerequired) + '"'},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'}
}`;
    return makeApiCall({
      callName: "Hyundai Save Lead",
      apiUrl: `${baseUrl}save-hyundai-lead`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadID: (response) => castToType(getJsonField(response, "$.data.lead_id"), 'int'),
  status: (response) => castToType(getJsonField(response, "$.success"), 'bool'),
};

/** Hyundai Save Cancellation — POST save-hyundai-cancellation (JSON) */
export const HyundaiSaveCancellationCall = {
  callName: "Hyundai Save Cancellation",
  async call({ location = "", cluster = "", scName = "", scMobileNo = "", typeOfSale = "", source = "", customerName = "", customerMobileNo = "", customerEmailId = "", fuel = "", model = "", variant = "", remark = "", cancellationReason = "", bookingAmount, leadNo = "", bookingNo = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "location": ${location == null ? 'null' : '"' + escapeStringForJson(location) + '"'},
  "cluster": ${cluster == null ? 'null' : '"' + escapeStringForJson(cluster) + '"'},
  "type_of_sale": ${typeOfSale == null ? 'null' : '"' + escapeStringForJson(typeOfSale) + '"'},
  "remark": ${remark == null ? 'null' : '"' + escapeStringForJson(remark) + '"'},
  "sc_mobile_no": ${scMobileNo == null ? 'null' : '"' + escapeStringForJson(scMobileNo) + '"'},
  "sc_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "sc_name": ${scName == null ? 'null' : '"' + escapeStringForJson(scName) + '"'},
  "customer_name": ${customerName == null ? 'null' : '"' + escapeStringForJson(customerName) + '"'},
  "customer_mobile_no": ${customerMobileNo == null ? 'null' : '"' + escapeStringForJson(customerMobileNo) + '"'},
  "customer_email_id": ${customerEmailId == null ? 'null' : '"' + escapeStringForJson(customerEmailId) + '"'},
  "fuel": ${fuel == null ? 'null' : '"' + escapeStringForJson(fuel) + '"'},
  "model": ${model == null ? 'null' : '"' + escapeStringForJson(model) + '"'},
  "variant": ${variant == null ? 'null' : '"' + escapeStringForJson(variant) + '"'},
  "cancellation_reason": ${cancellationReason == null ? 'null' : '"' + escapeStringForJson(cancellationReason) + '"'},
  "booking_amount": ${bookingAmount == null ? 'null' : '"' + dartStr(bookingAmount) + '"'},
  "booking_no": ${bookingNo == null ? 'null' : '"' + escapeStringForJson(bookingNo) + '"'},
  "lead_no": ${leadNo == null ? 'null' : '"' + escapeStringForJson(leadNo) + '"'},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
"brand" : ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'}
}`;
    return makeApiCall({
      callName: "Hyundai Save Cancellation",
      apiUrl: `${baseUrl}save-hyundai-cancellation`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadID: (response) => castToType(getJsonField(response, "$.data.lead_id"), 'int'),
  status: (response) => castToType(getJsonField(response, "$.success"), 'bool'),
};

/** Hyundai Save Test Drive — POST save-test-drive (JSON) */
export const HyundaiSaveTestDriveCall = {
  callName: "Hyundai Save Test Drive",
  async call({ location = "", scEmailId = "", customerName = "", model = "", homeAddress = "", tdNo = "", leadNo = "", testDriveDate = "", tdLocation = "", remarks = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "location": ${location == null ? 'null' : '"' + escapeStringForJson(location) + '"'},
  "sc_email_id": ${scEmailId == null ? 'null' : '"' + escapeStringForJson(scEmailId) + '"'},
  "customer_name": ${customerName == null ? 'null' : '"' + escapeStringForJson(customerName) + '"'},
  "model": ${model == null ? 'null' : '"' + escapeStringForJson(model) + '"'},
  "home_address": ${homeAddress == null ? 'null' : '"' + escapeStringForJson(homeAddress) + '"'},
  "lead_no": ${leadNo == null ? 'null' : '"' + escapeStringForJson(leadNo) + '"'},
  "test_drive_date": ${testDriveDate == null ? 'null' : '"' + escapeStringForJson(testDriveDate) + '"'},
  "td_location": ${tdLocation == null ? 'null' : '"' + escapeStringForJson(tdLocation) + '"'},
  "td_no": ${tdNo == null ? 'null' : '"' + escapeStringForJson(tdNo) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "remarks": ${remarks == null ? 'null' : '"' + escapeStringForJson(remarks) + '"'},
  "user_id": ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'}
}`;
    return makeApiCall({
      callName: "Hyundai Save Test Drive",
      apiUrl: `${baseUrl}save-test-drive`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadID: (response) => castToType(getJsonField(response, "$.data.lead_id"), 'int'),
  status: (response) => castToType(getJsonField(response, "$.success"), 'bool'),
};

/** Hyundai Lead Bulls Eye — POST update-hyundai-lead (JSON) */
export const HyundaiLeadBullsEyeCall = {
  callName: "Hyundai Lead Bulls Eye",
  async call({ leadId = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
"sc_email_id" : ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
"lead_id" : ${leadId == null ? 'null' : '"' + escapeStringForJson(leadId) + '"'},
"role" : ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'}

}`;
    return makeApiCall({
      callName: "Hyundai Lead Bulls Eye",
      apiUrl: `${baseUrl}update-hyundai-lead`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadID: (response) => castToType(getJsonField(response, "$.data.lead_id"), 'int'),
  status: (response) => castToType(getJsonField(response, "$.success"), 'bool'),
};

/** Lost Lead Approval — POST update-hyundai-lead (JSON) */
export const LostLeadApprovalCall = {
  callName: "Lost Lead Approval",
  async call({ leadId = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "sc_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "lead_id": ${leadId == null ? 'null' : '"' + escapeStringForJson(leadId) + '"'},
  "user_id": ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'}
}`;
    return makeApiCall({
      callName: "Lost Lead Approval",
      apiUrl: `${baseUrl}update-hyundai-lead`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadID: (response) => castToType(getJsonField(response, "$.data.lead_id"), 'int'),
  status: (response) => castToType(getJsonField(response, "$.success"), 'bool'),
};

/** Incentive Request — POST update-hyundai-retail (JSON) */
export const IncentiveRequestCall = {
  callName: "Incentive Request",
  async call({ retailId = "", incentiveRequest, brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "sc_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "retail_id": ${retailId == null ? 'null' : '"' + escapeStringForJson(retailId) + '"'},
  "incentive_request": ${incentiveRequest == null ? 'null' : '"' + dartStr(incentiveRequest) + '"'},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'}
}`;
    return makeApiCall({
      callName: "Incentive Request",
      apiUrl: `${baseUrl}update-hyundai-retail`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadID: (response) => castToType(getJsonField(response, "$.data.lead_id"), 'int'),
  status: (response) => castToType(getJsonField(response, "$.success"), 'bool'),
};

/** Hyundai Retail Plan  — POST update-hyundai-booking (JSON) */
export const HyundaiRetailPlanCall = {
  callName: "Hyundai Retail Plan ",
  async call({ bookingId = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
"sc_email_id" : ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
"booking_id" : ${bookingId == null ? 'null' : '"' + escapeStringForJson(bookingId) + '"'}

}`;
    return makeApiCall({
      callName: "Hyundai Retail Plan ",
      apiUrl: `${baseUrl}update-hyundai-booking`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadID: (response) => castToType(getJsonField(response, "$.data.lead_id"), 'int'),
  status: (response) => castToType(getJsonField(response, "$.success"), 'bool'),
};

/** Hyundai Discount Approval — POST update-hyundai-booking (JSON) */
export const HyundaiDiscountApprovalCall = {
  callName: "Hyundai Discount Approval",
  async call({ bookingId = "", discountStatus = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "sc_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "booking_id": ${bookingId == null ? 'null' : '"' + escapeStringForJson(bookingId) + '"'},
  "discount_status": ${discountStatus == null ? 'null' : '"' + escapeStringForJson(discountStatus) + '"'},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "user_id": ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'}
}`;
    return makeApiCall({
      callName: "Hyundai Discount Approval",
      apiUrl: `${baseUrl}update-hyundai-booking`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadID: (response) => castToType(getJsonField(response, "$.data.lead_id"), 'int'),
  status: (response) => castToType(getJsonField(response, "$.success"), 'bool'),
};

/** Hyundai Retail Approval — POST update-hyundai-retail (JSON) */
export const HyundaiRetailApprovalCall = {
  callName: "Hyundai Retail Approval",
  async call({ retailId = "", approvalStatus = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "sc_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "retail_id": ${retailId == null ? 'null' : '"' + escapeStringForJson(retailId) + '"'},
  "Approval_Status": ${approvalStatus == null ? 'null' : '"' + escapeStringForJson(approvalStatus) + '"'},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "user_id": ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'}
}`;
    return makeApiCall({
      callName: "Hyundai Retail Approval",
      apiUrl: `${baseUrl}update-hyundai-retail`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadID: (response) => castToType(getJsonField(response, "$.data.lead_id"), 'int'),
  status: (response) => castToType(getJsonField(response, "$.success"), 'bool'),
};

/** Hyundai Discount Verify — POST update-hyundai-booking (JSON) */
export const HyundaiDiscountVerifyCall = {
  callName: "Hyundai Discount Verify",
  async call({ bookingId = "", verificationStatus = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "sc_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "booking_id": ${bookingId == null ? 'null' : '"' + escapeStringForJson(bookingId) + '"'},
  "verification_status": ${verificationStatus == null ? 'null' : '"' + escapeStringForJson(verificationStatus) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
"user_id" : ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'}
}`;
    return makeApiCall({
      callName: "Hyundai Discount Verify",
      apiUrl: `${baseUrl}update-hyundai-booking`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadID: (response) => castToType(getJsonField(response, "$.data.lead_id"), 'int'),
  status: (response) => castToType(getJsonField(response, "$.success"), 'bool'),
};

/** Hyundai Save Booking — POST save-booking (JSON) */
export const HyundaiSaveBookingCall = {
  callName: "Hyundai Save Booking",
  async call({ salesLocation = "", salesPerson = "", salesPersonMobileNo = "", typeOfSale = "", leadNo = "", customerName = "", customerMobileNo = "", eMailId = "", fuelType = "", model = "", variant = "", vehicleExchange = true, financeRequired = "", entryDate = "", fatherName = "", pinCode, pANNumber = "", registrationAddress = "", state = "", customerAltNo, aadharNumber, gSTINNumber = "", corporateDiscount, color = "", rTOType = "", exchangeModel = "", exchangeVehicleAmount, exchangeKM, insuranceType = "", essentialKit, bookingAmount, discountAmount, paymentModeList = "", transactionNo = "", financeBank = "", financeAmount, deliveryDate = "", remarks = "", mFGYear = "", accessoriesListJson, panCard = "", aadharCard = "", bookingForm = "", gSTCertificate = "", corporateIDSalarySlip = "", corporateCategory = "", typeOfCustomer = "", aadharCardCopy = "", panCardCopy = "", bookingFormCopy = "", extendedWarrantyType = "", accessoryAmount, loyaltyScheme, myConvenience, sot, calculationPriceJson, ownership = "", occupation = "", nomineeName = "", nomineeAge, nomineeRelation = "", selectedPaidAccessoriesJson, additionalExchangeBonus, scrapageRCDiscount, exchangeDiscount, scrapAge, addService = "", loyaltyType = "", regNo = "", rCDiscount, coatingAmount, brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const accessoriesList = serializeJson(accessoriesListJson, true);
    const calculationPrice = serializeJson(calculationPriceJson, true);
    const selectedPaidAccessories = serializeJson(selectedPaidAccessoriesJson, true);
    const ffApiRequestBody = `
{
  "Lead_No": ${leadNo == null ? 'null' : '"' + escapeStringForJson(leadNo) + '"'},
  "Sales_Location": ${salesLocation == null ? 'null' : '"' + escapeStringForJson(salesLocation) + '"'},
  "Sales_Person_Email_ID": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "Sales_Person": ${salesPerson == null ? 'null' : '"' + escapeStringForJson(salesPerson) + '"'},
  "Sales_Person_Mobile_No": ${salesPersonMobileNo == null ? 'null' : '"' + escapeStringForJson(salesPersonMobileNo) + '"'},
  "Entry_Date": ${entryDate == null ? 'null' : '"' + escapeStringForJson(entryDate) + '"'},
  "Customer_Name": ${customerName == null ? 'null' : '"' + escapeStringForJson(customerName) + '"'},
  "Father_Name": ${fatherName == null ? 'null' : '"' + escapeStringForJson(fatherName) + '"'},
  "Registration_Address": ${registrationAddress == null ? 'null' : '"' + escapeStringForJson(registrationAddress) + '"'},
  "State": ${state == null ? 'null' : '"' + escapeStringForJson(state) + '"'},
  "Pin_Code": ${pinCode == null ? 'null' : '"' + dartStr(pinCode) + '"'},
  "Customer_Mobile_No": ${customerMobileNo == null ? 'null' : '"' + escapeStringForJson(customerMobileNo) + '"'},
  "Customer_Alt_No": ${customerAltNo == null ? 'null' : '"' + dartStr(customerAltNo) + '"'},
  "E_mail_id": ${eMailId == null ? 'null' : '"' + escapeStringForJson(eMailId) + '"'},
  "PAN_Number": ${pANNumber == null ? 'null' : '"' + escapeStringForJson(pANNumber) + '"'},
  "Aadhar_Number": ${aadharNumber == null ? 'null' : '"' + dartStr(aadharNumber) + '"'},
  "GSTIN_Number": ${gSTINNumber == null ? 'null' : '"' + escapeStringForJson(gSTINNumber) + '"'},
  "Ownership": ${ownership == null ? 'null' : '"' + escapeStringForJson(ownership) + '"'},
  "Type_of_sale": ${typeOfSale == null ? 'null' : '"' + escapeStringForJson(typeOfSale) + '"'},
  "Corporate_Discount": ${corporateDiscount == null ? 'null' : '"' + dartStr(corporateDiscount) + '"'},
  "Fuel_Type": ${fuelType == null ? 'null' : '"' + escapeStringForJson(fuelType) + '"'},
  "Model": ${model == null ? 'null' : '"' + escapeStringForJson(model) + '"'},
  "Variant": ${variant == null ? 'null' : '"' + escapeStringForJson(variant) + '"'},
  "Color": ${color == null ? 'null' : '"' + escapeStringForJson(color) + '"'},
  "Vehicle_Exchange": ${vehicleExchange == null ? 'null' : '"' + dartStr(vehicleExchange) + '"'},
  "RTO_Type": ${rTOType == null ? 'null' : '"' + escapeStringForJson(rTOType) + '"'},
  "Exchange_Model": ${exchangeModel == null ? 'null' : '"' + escapeStringForJson(exchangeModel) + '"'},
  "Exchange_KM": ${exchangeKM == null ? 'null' : '"' + dartStr(exchangeKM) + '"'},
  "Exchange_Amount": ${exchangeVehicleAmount == null ? 'null' : '"' + dartStr(exchangeVehicleAmount) + '"'},
  "Insurance_Type": ${insuranceType == null ? 'null' : '"' + escapeStringForJson(insuranceType) + '"'},
  "Essential_Kit": ${essentialKit == null ? 'null' : '"' + dartStr(essentialKit) + '"'},
  "Booking_Amount": ${bookingAmount == null ? 'null' : '"' + dartStr(bookingAmount) + '"'},
  "Discount_Amount": ${discountAmount == null ? 'null' : '"' + dartStr(discountAmount) + '"'},
  "Payment_Mode_List": ${paymentModeList == null ? 'null' : '"' + escapeStringForJson(paymentModeList) + '"'},
  "Transaction_No": ${transactionNo == null ? 'null' : '"' + escapeStringForJson(transactionNo) + '"'},
  "Finance_Required": ${financeRequired == null ? 'null' : '"' + escapeStringForJson(financeRequired) + '"'},
  "Finance_Amount": ${financeAmount == null ? 'null' : '"' + dartStr(financeAmount) + '"'},
  "Finance_Bank": ${financeBank == null ? 'null' : '"' + escapeStringForJson(financeBank) + '"'},
  "Delivery_Date": ${deliveryDate == null ? 'null' : '"' + escapeStringForJson(deliveryDate) + '"'},
  "Remarks": ${remarks == null ? 'null' : '"' + escapeStringForJson(remarks) + '"'},
  "MFG_Year": ${mFGYear == null ? 'null' : '"' + escapeStringForJson(mFGYear) + '"'},
  "Accessories_List": ${dartStr(accessoriesList)},
  "Loyalty_Scheme": ${loyaltyScheme == null ? 'null' : '"' + dartStr(loyaltyScheme) + '"'},
  "Pan_Card": ${panCard == null ? 'null' : '"' + escapeStringForJson(panCard) + '"'},
  "Aadhar_Card": ${aadharCard == null ? 'null' : '"' + escapeStringForJson(aadharCard) + '"'},
  "Booking_Form": ${bookingForm == null ? 'null' : '"' + escapeStringForJson(bookingForm) + '"'},
  "GST_Certificate": ${gSTCertificate == null ? 'null' : '"' + escapeStringForJson(gSTCertificate) + '"'},
  "Corporate_ID_Salary_Slip": ${corporateIDSalarySlip == null ? 'null' : '"' + escapeStringForJson(corporateIDSalarySlip) + '"'},
  "Corporate_Category": ${corporateCategory == null ? 'null' : '"' + escapeStringForJson(corporateCategory) + '"'},
  "Type_of_Customer": ${typeOfCustomer == null ? 'null' : '"' + escapeStringForJson(typeOfCustomer) + '"'},
  "Extended_Warranty_Type": ${extendedWarrantyType == null ? 'null' : '"' + escapeStringForJson(extendedWarrantyType) + '"'},
  "Calculation_price": ${dartStr(calculationPrice)},
  "My_Convenience": ${myConvenience == null ? 'null' : '"' + dartStr(myConvenience) + '"'},
  "SOT": ${sot == null ? 'null' : '"' + dartStr(sot) + '"'},
  "Occupation": ${occupation == null ? 'null' : '"' + escapeStringForJson(occupation) + '"'},
  "Nominee_Name": ${nomineeName == null ? 'null' : '"' + escapeStringForJson(nomineeName) + '"'},
  "Nominee_Age": ${nomineeAge == null ? 'null' : '"' + dartStr(nomineeAge) + '"'},
  "Nominee_Relation": ${nomineeRelation == null ? 'null' : '"' + escapeStringForJson(nomineeRelation) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "selected_paid_accessories": ${dartStr(selectedPaidAccessories)},
  "Additional_Exchange_Bonus": ${additionalExchangeBonus == null ? 'null' : '"' + dartStr(additionalExchangeBonus) + '"'},
  "Scrapage_RC_Discount": ${scrapageRCDiscount == null ? 'null' : '"' + dartStr(scrapageRCDiscount) + '"'},
  "Exchange_Discount": ${exchangeDiscount == null ? 'null' : '"' + dartStr(exchangeDiscount) + '"'},
  "Scrap_Age": ${scrapAge == null ? 'null' : '"' + dartStr(scrapAge) + '"'},
  "Add_Service": ${addService == null ? 'null' : '"' + escapeStringForJson(addService) + '"'},
"Loyalty_Type": ${loyaltyType == null ? 'null' : '"' + escapeStringForJson(loyaltyType) + '"'},
"Reg_No": ${regNo == null ? 'null' : '"' + escapeStringForJson(regNo) + '"'},
"RC_Discount":${rCDiscount == null ? 'null' : '"' + dartStr(rCDiscount) + '"'},
"Coating_Amount" : ${coatingAmount == null ? 'null' : '"' + dartStr(coatingAmount) + '"'}
}`;
    return makeApiCall({
      callName: "Hyundai Save Booking",
      apiUrl: `${baseUrl}save-booking`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadID: (response) => castToType(getJsonField(response, "$.data.lead_id"), 'int'),
  status: (response) => castToType(getJsonField(response, "$.success"), 'bool'),
};

/** Hyundai Save Retail — POST save-retail (JSON) */
export const HyundaiSaveRetailCall = {
  callName: "Hyundai Save Retail",
  async call({ salesLocation = "", salesPerson = "", salesPersonMobileNo = "", typeOfSale = "", leadNo = "", customerName = "", customerMobileNo = "", eMailId = "", fuelType = "", model = "", variant = "", vehicleExchange = true, financeRequired = "", entryDate = "", fatherName = "", pinCode, pANNumber = "", registrationAddress = "", state = "", customerAltNo, aadharNumber, gSTINNumber = "", corporateDiscount = true, color = "", rTOType = "", exchangeModel = "", exchangeAmount, exchangeKM, insuranceType = "", essentialKit = "", bookingAmount, discountAmount, paymentModeList = "", transactionNo = "", financeBank = "", financeAmount, deliveryDate = "", remarks = "", mFGYear = "", accessoriesListJson, panCard = "", aadharCard = "", bookingForm = "", gSTCertificate = "", corporateIDSalarySlip = "", corporateCategory = "", typeOfCustomer = "", aadharCardCopy = "", panCardCopy = "", bookingFormCopy = "", extendedWarrantyType = "", accessoryAmount, calculationPriceJson, ownership = "", receiptNo = "", corporateScheme, chassisNo = "", bookingNo = "", sot, myConvenience, loyaltyScheme, occupation = "", nomineeName = "", nomineeAge, nomineeRelation = "", selectedPaidAccessoriesJson, additionalExchangeBonus, scrapageRCDiscount, exchangeDiscount, scrapAge, disbursedAmount, rCDiscount, coatingAmount, addService = "", loyaltyType = "", regNo = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const accessoriesList = serializeJson(accessoriesListJson, true);
    const calculationPrice = serializeJson(calculationPriceJson, true);
    const selectedPaidAccessories = serializeJson(selectedPaidAccessoriesJson, true);
    const ffApiRequestBody = `
{
  "Sales_Location": ${salesLocation == null ? 'null' : '"' + escapeStringForJson(salesLocation) + '"'},
  "Sales_Person_Email_ID": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "Sales_Person": ${salesPerson == null ? 'null' : '"' + escapeStringForJson(salesPerson) + '"'},
  "Sales_Person_Mobile_No": ${salesPersonMobileNo == null ? 'null' : '"' + escapeStringForJson(salesPersonMobileNo) + '"'},
  "Entry_Date": ${entryDate == null ? 'null' : '"' + escapeStringForJson(entryDate) + '"'},
  "Customer_Name": ${customerName == null ? 'null' : '"' + escapeStringForJson(customerName) + '"'},
  "Father_Name": ${fatherName == null ? 'null' : '"' + escapeStringForJson(fatherName) + '"'},
  "Registration_Address": ${registrationAddress == null ? 'null' : '"' + escapeStringForJson(registrationAddress) + '"'},
  "State": ${state == null ? 'null' : '"' + escapeStringForJson(state) + '"'},
  "Pin_Code": ${pinCode == null ? 'null' : '"' + dartStr(pinCode) + '"'},
  "Customer_Mobile_No": ${customerMobileNo == null ? 'null' : '"' + escapeStringForJson(customerMobileNo) + '"'},
  "Customer_Alt_No": ${customerAltNo == null ? 'null' : '"' + dartStr(customerAltNo) + '"'},
  "E_mail_id": ${eMailId == null ? 'null' : '"' + escapeStringForJson(eMailId) + '"'},
  "PAN_Number": ${pANNumber == null ? 'null' : '"' + escapeStringForJson(pANNumber) + '"'},
  "Aadhar_Number": ${aadharNumber == null ? 'null' : '"' + dartStr(aadharNumber) + '"'},
  "GSTIN_Number": ${gSTINNumber == null ? 'null' : '"' + escapeStringForJson(gSTINNumber) + '"'},
  "Ownership": ${ownership == null ? 'null' : '"' + escapeStringForJson(ownership) + '"'},
  "Type_of_sale": ${typeOfSale == null ? 'null' : '"' + escapeStringForJson(typeOfSale) + '"'},
  "Corporate_Discount": ${corporateDiscount == null ? 'null' : '"' + dartStr(corporateDiscount) + '"'},
  "Fuel_Type": ${fuelType == null ? 'null' : '"' + escapeStringForJson(fuelType) + '"'},
  "Model": ${model == null ? 'null' : '"' + escapeStringForJson(model) + '"'},
  "Variant": ${variant == null ? 'null' : '"' + escapeStringForJson(variant) + '"'},
  "Color": ${color == null ? 'null' : '"' + escapeStringForJson(color) + '"'},
  "Vehicle_Exchange": ${vehicleExchange == null ? 'null' : '"' + dartStr(vehicleExchange) + '"'},
  "RTO_Type": ${rTOType == null ? 'null' : '"' + escapeStringForJson(rTOType) + '"'},
  "Exchange_Model": ${exchangeModel == null ? 'null' : '"' + escapeStringForJson(exchangeModel) + '"'},
  "Exchange_KM": ${exchangeKM == null ? 'null' : '"' + dartStr(exchangeKM) + '"'},
  "Exchange_Amount": ${exchangeAmount == null ? 'null' : '"' + dartStr(exchangeAmount) + '"'},
  "Insurance_Type": ${insuranceType == null ? 'null' : '"' + escapeStringForJson(insuranceType) + '"'},
  "Essential_Kit": ${essentialKit == null ? 'null' : '"' + escapeStringForJson(essentialKit) + '"'},
  "Booking_Amount": ${bookingAmount == null ? 'null' : '"' + dartStr(bookingAmount) + '"'},
  "Discount_Amount": ${discountAmount == null ? 'null' : '"' + dartStr(discountAmount) + '"'},
  "Payment_Mode_List": ${paymentModeList == null ? 'null' : '"' + escapeStringForJson(paymentModeList) + '"'},
  "Transaction_No": ${transactionNo == null ? 'null' : '"' + escapeStringForJson(transactionNo) + '"'},
  "Finance_Required": ${financeRequired == null ? 'null' : '"' + escapeStringForJson(financeRequired) + '"'},
  "Finance_Amount": ${financeAmount == null ? 'null' : '"' + dartStr(financeAmount) + '"'},
  "Finance_Bank": ${financeBank == null ? 'null' : '"' + escapeStringForJson(financeBank) + '"'},
  "Delivery_Date": ${deliveryDate == null ? 'null' : '"' + escapeStringForJson(deliveryDate) + '"'},
  "Remarks": ${remarks == null ? 'null' : '"' + escapeStringForJson(remarks) + '"'},
  "MFG_Year": ${mFGYear == null ? 'null' : '"' + escapeStringForJson(mFGYear) + '"'},
  "Accessories_List": ${dartStr(accessoriesList)},
  "Loyalty_Scheme": ${loyaltyScheme == null ? 'null' : '"' + dartStr(loyaltyScheme) + '"'},
  "Pan_Card": ${panCard == null ? 'null' : '"' + escapeStringForJson(panCard) + '"'},
  "Aadhar_Card": ${aadharCard == null ? 'null' : '"' + escapeStringForJson(aadharCard) + '"'},
  "Booking_Form": ${bookingForm == null ? 'null' : '"' + escapeStringForJson(bookingForm) + '"'},
  "GST_Certificate": ${gSTCertificate == null ? 'null' : '"' + escapeStringForJson(gSTCertificate) + '"'},
  "Corporate_ID_Salary_Slip": ${corporateIDSalarySlip == null ? 'null' : '"' + escapeStringForJson(corporateIDSalarySlip) + '"'},
  "Corporate_Category": ${corporateCategory == null ? 'null' : '"' + escapeStringForJson(corporateCategory) + '"'},
  "Type_of_Customer": ${typeOfCustomer == null ? 'null' : '"' + escapeStringForJson(typeOfCustomer) + '"'},
  "Extended_Warranty_Type": ${extendedWarrantyType == null ? 'null' : '"' + escapeStringForJson(extendedWarrantyType) + '"'},
  "Calculation_price": ${dartStr(calculationPrice)},
  "My_Convenience": ${myConvenience == null ? 'null' : '"' + dartStr(myConvenience) + '"'},
  "receipt_no": ${receiptNo == null ? 'null' : '"' + escapeStringForJson(receiptNo) + '"'},
  "corporate_discount": ${corporateScheme == null ? 'null' : '"' + dartStr(corporateScheme) + '"'},
  "SOT": ${sot == null ? 'null' : '"' + dartStr(sot) + '"'},
  "Chassis_No": ${chassisNo == null ? 'null' : '"' + escapeStringForJson(chassisNo) + '"'},
  "Booking_No": ${bookingNo == null ? 'null' : '"' + escapeStringForJson(bookingNo) + '"'},
  "Occupation": ${occupation == null ? 'null' : '"' + escapeStringForJson(occupation) + '"'},
  "Nominee_Name": ${nomineeName == null ? 'null' : '"' + escapeStringForJson(nomineeName) + '"'},
  "Nominee_Age": ${nomineeAge == null ? 'null' : '"' + dartStr(nomineeAge) + '"'},
  "Nominee_Relation": ${nomineeRelation == null ? 'null' : '"' + escapeStringForJson(nomineeRelation) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "user_id": ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'},
  "selected_paid_accessories": ${dartStr(selectedPaidAccessories)},
  "Additional_Exchange_Bonus": ${additionalExchangeBonus == null ? 'null' : '"' + dartStr(additionalExchangeBonus) + '"'},
  "Scrapage_RC_Discount": ${scrapageRCDiscount == null ? 'null' : '"' + dartStr(scrapageRCDiscount) + '"'},
  "Exchange_Discount": ${exchangeDiscount == null ? 'null' : '"' + dartStr(exchangeDiscount) + '"'},
  "Scrap_Age": ${scrapAge == null ? 'null' : '"' + dartStr(scrapAge) + '"'},
  "Disbursed_Amount": ${disbursedAmount == null ? 'null' : '"' + dartStr(disbursedAmount) + '"'},
  "RC_Discount": ${rCDiscount == null ? 'null' : '"' + dartStr(rCDiscount) + '"'},
  "Coating_Amount": ${coatingAmount == null ? 'null' : '"' + dartStr(coatingAmount) + '"'},
  "Add_Service": ${addService == null ? 'null' : '"' + escapeStringForJson(addService) + '"'},
"Loyalty_Type": ${loyaltyType == null ? 'null' : '"' + escapeStringForJson(loyaltyType) + '"'},
"Reg_No":${regNo == null ? 'null' : '"' + escapeStringForJson(regNo) + '"'}
}`;
    return makeApiCall({
      callName: "Hyundai Save Retail",
      apiUrl: `${baseUrl}save-retail`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadID: (response) => castToType(getJsonField(response, "$.data.lead_id"), 'int'),
  status: (response) => castToType(getJsonField(response, "$.success"), 'bool'),
};

/** TVS Retail Update — POST update-hyundai-retail (JSON) */
export const TVSRetailUpdateCall = {
  callName: "TVS Retail Update",
  async call({ retailId = "", approval = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "sc_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "retail_id": ${retailId == null ? 'null' : '"' + escapeStringForJson(retailId) + '"'},
  "approval": ${approval == null ? 'null' : '"' + escapeStringForJson(approval) + '"'},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'}
}`;
    return makeApiCall({
      callName: "TVS Retail Update",
      apiUrl: `${baseUrl}update-hyundai-retail`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadID: (response) => castToType(getJsonField(response, "$.data.lead_id"), 'int'),
  status: (response) => castToType(getJsonField(response, "$.success"), 'bool'),
};

/** Model List — POST model-data (JSON) */
export const ModelListCall = {
  callName: "Model List",
  async call({ typeOfSale = "", fuel = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "action": "model",
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "fuel": ${fuel == null ? 'null' : '"' + escapeStringForJson(fuel) + '"'},
  "type_of_sale": ${typeOfSale == null ? 'null' : '"' + escapeStringForJson(typeOfSale) + '"'},
  "user_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'}
}`;
    return makeApiCall({
      callName: "Model List",
      apiUrl: `${baseUrl}model-data`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  models: (response) => (getJsonField(response, "$.data.data", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
};

/** Fuel List  — POST model-data (JSON) */
export const FuelListCall = {
  callName: "Fuel List ",
  async call({ typeOfSale = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "action": "fuel",
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "type_of_sale": ${typeOfSale == null ? 'null' : '"' + escapeStringForJson(typeOfSale) + '"'},
  "user_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'}
}`;
    return makeApiCall({
      callName: "Fuel List ",
      apiUrl: `${baseUrl}model-data`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  fuel: (response) => (getJsonField(response, "$.data.data", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
};

/** Price List — POST model-data (JSON) */
export const PriceListCall = {
  callName: "Price List",
  async call({ typeOfSale = "", fuel = "", model = "", variant = "", insuranceType = "", ewType = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "action": "price",
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "fuel": ${fuel == null ? 'null' : '"' + escapeStringForJson(fuel) + '"'},
  "type_of_sale": ${typeOfSale == null ? 'null' : '"' + escapeStringForJson(typeOfSale) + '"'},
  "model": ${model == null ? 'null' : '"' + escapeStringForJson(model) + '"'},
  "variant": ${variant == null ? 'null' : '"' + escapeStringForJson(variant) + '"'},
  "insurance_type": ${insuranceType == null ? 'null' : '"' + escapeStringForJson(insuranceType) + '"'},
  "user_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'}
}`;
    return makeApiCall({
      callName: "Price List",
      apiUrl: `${baseUrl}model-data`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  priceDetail: (response) => (getJsonField(response, "$.data.data", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  exshowroom: (response) => castToType(getJsonField(response, "$.data.data.price_ex_showroom"), 'int'),
  insurance: (response) => castToType(getJsonField(response, "$.data.data.Insurance"), 'int'),
  accessoryKit: (response) => castToType(getJsonField(response, "$.data.data.price_essential_kit"), 'int'),
  tcs: (response) => castToType(getJsonField(response, "$.data.data.price_tcs"), 'int'),
  rc: (response) => castToType(getJsonField(response, "$.data.data.price_rto_amount"), 'int'),
  fastag: (response) => castToType(getJsonField(response, "$.data.data.price_fast_tag"), 'int'),
  cowCess: (response) => castToType(getJsonField(response, "$.data.data.price_cow_cess"), 'int'),
  corporateDiscount: (response) => castToType(getJsonField(response, "$.data.data.price_corporate_scheme"), 'int'),
  consumerDiscount: (response) => castToType(getJsonField(response, "$.data.data.price_customer_scheme"), 'int'),
  tempRC: (response) => castToType(getJsonField(response, "$.data.data.price_temp_rto_amount"), 'int'),
  loyaltyamount: (response) => castToType(getJsonField(response, "$.data.data.price_loyalty_bonus"), 'int'),
};

/** Get On Road — POST get-on-road (JSON) */
export const GetOnRoadCall = {
  callName: "Get On Road",
  async call({ typeOfSale = "", fuel = "", model = "", variant = "", insuranceType = "", ewType = "", rtoType = "", customerType = "", vehicleExchange, sot, myConvience, corporateDiscount, corporateCategory = "", essentialKit, discountAmount, exchangeAmount, selectedPaidAccessoriesJson, selectedFreeAccessoriesJson, bookingAmount, accessoriesListList, additionalExchangeBonus, mFGYear = "", scrapageRCDiscount, exchangeDiscount, scrapAge, coatingAmount, addService = "", loyaltyType = "", state = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const accessoriesList = serializeList(accessoriesListList);
    const selectedPaidAccessories = serializeJson(selectedPaidAccessoriesJson, true);
    const selectedFreeAccessories = serializeJson(selectedFreeAccessoriesJson, true);
    const ffApiRequestBody = `
{
  "action": "price",
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "Fuel_Type": ${fuel == null ? 'null' : '"' + escapeStringForJson(fuel) + '"'},
  "Type_of_sale": ${typeOfSale == null ? 'null' : '"' + escapeStringForJson(typeOfSale) + '"'},
  "Model": ${model == null ? 'null' : '"' + escapeStringForJson(model) + '"'},
  "Variant": ${variant == null ? 'null' : '"' + escapeStringForJson(variant) + '"'},
  "Insurance_Type": ${insuranceType == null ? 'null' : '"' + escapeStringForJson(insuranceType) + '"'},
  "user_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "Extended_Warranty_Type": ${ewType == null ? 'null' : '"' + escapeStringForJson(ewType) + '"'},
  "RTO_Type": ${rtoType == null ? 'null' : '"' + escapeStringForJson(rtoType) + '"'},
  "Type_of_Customer": ${customerType == null ? 'null' : '"' + escapeStringForJson(customerType) + '"'},
  "Corporate_Category": ${corporateCategory == null ? 'null' : '"' + escapeStringForJson(corporateCategory) + '"'},
  "Vehicle_Exchange": ${vehicleExchange == null ? 'null' : '"' + dartStr(vehicleExchange) + '"'},
  "SOT": ${sot == null ? 'null' : '"' + dartStr(sot) + '"'},
  "My_Convenience": ${myConvience == null ? 'null' : '"' + dartStr(myConvience) + '"'},
  "Corporate_Discount": ${corporateDiscount == null ? 'null' : '"' + dartStr(corporateDiscount) + '"'},
  "Essential_Kit": ${essentialKit == null ? 'null' : '"' + dartStr(essentialKit) + '"'},
  "Discount_Amount": ${discountAmount == null ? 'null' : '"' + dartStr(discountAmount) + '"'},
  "Exchange_Amount": ${exchangeAmount == null ? 'null' : '"' + dartStr(exchangeAmount) + '"'},
  "selected_paid_accessories": ${dartStr(selectedPaidAccessories)},
  "selected_free_accessories": ${dartStr(selectedFreeAccessories)},
  "Booking_Amount": ${bookingAmount == null ? 'null' : '"' + dartStr(bookingAmount) + '"'},
  "user_id": ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'},
  "user_role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "accessories_list": ${dartStr(accessoriesList)},
  "Additional_Exchange_Bonus": ${additionalExchangeBonus == null ? 'null' : '"' + dartStr(additionalExchangeBonus) + '"'},
  "MFG_Year": ${mFGYear == null ? 'null' : '"' + escapeStringForJson(mFGYear) + '"'},
  "Scrapage_RC_Discount": ${scrapageRCDiscount == null ? 'null' : '"' + dartStr(scrapageRCDiscount) + '"'},
  "Exchange_Discount": ${exchangeDiscount == null ? 'null' : '"' + dartStr(exchangeDiscount) + '"'},
  "Scrap_Age": ${scrapAge == null ? 'null' : '"' + dartStr(scrapAge) + '"'},
  "Coating_Amount": ${coatingAmount == null ? 'null' : '"' + dartStr(coatingAmount) + '"'},
  "Add_Service": ${addService == null ? 'null' : '"' + escapeStringForJson(addService) + '"'},
"loyalty_type":${loyaltyType == null ? 'null' : '"' + escapeStringForJson(loyaltyType) + '"'},
"State" : ${state == null ? 'null' : '"' + escapeStringForJson(state) + '"'}
}`;
    return makeApiCall({
      callName: "Get On Road",
      apiUrl: `${baseUrl}get-on-road`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  priceDetail: (response) => (getJsonField(response, "$.data.data", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  totalrec: (response) => castToType(getJsonField(response, "$.data.data.total_rec_amt"), 'int'),
  discountamt: (response) => castToType(getJsonField(response, "$.data.data.total_dis_amt"), 'int'),
  cashdiscount: (response) => castToType(getJsonField(response, "$.data.data.cash_discount"), 'String'),
  exchangbonus: (response) => castToType(getJsonField(response, "$.data.data.exchange_bonus"), 'int'),
  onroad: (response) => castToType(getJsonField(response, "$.data.data.net_on_road"), 'int'),
  accamt: (response) => castToType(getJsonField(response, "$.data.data.accessories_amount"), 'int'),
  exshowroom: (response) => castToType(getJsonField(response, "$.data.data.exshowroom"), 'int'),
  cowcess: (response) => castToType(getJsonField(response, "$.data.data.cowcess"), 'int'),
  loyaltybonus: (response) => castToType(getJsonField(response, "$.data.data.loyalty_amt"), 'int'),
  statuaorycharge: (response) => castToType(getJsonField(response, "$.data.data.statuorycharges"), 'int'),
  corporatedis: (response) => castToType(getJsonField(response, "$.data.data.corporate_discount"), 'int'),
  consumerdis: (response) => castToType(getJsonField(response, "$.data.data.consumer_discount"), 'int'),
  exchangedis: (response) => castToType(getJsonField(response, "$.data.data.exchange_offer"), 'int'),
  sotamt: (response) => castToType(getJsonField(response, "$.data.data.sot_amt"), 'int'),
  kitamt: (response) => castToType(getJsonField(response, "$.data.data.kit_amt"), 'int'),
  myconvienence: (response) => castToType(getJsonField(response, "$.data.data.myconveinence_amt"), 'int'),
  accessoryamt: (response) => castToType(getJsonField(response, "$.data.data.selectedPaidAccessories"), 'int'),
  rtoamt: (response) => castToType(getJsonField(response, "$.data.data.rto_amt"), 'int'),
  exchangeamt: (response) => castToType(getJsonField(response, "$.data.data.exchangeamt"), 'int'),
  insuranceamt: (response) => castToType(getJsonField(response, "$.data.data.insurance_amount"), 'int'),
  tcsamt: (response) => castToType(getJsonField(response, "$.data.data.tcs_amt"), 'int'),
  ewmt: (response) => castToType(getJsonField(response, "$.data.data.ew_amt"), 'int'),
  fastag: (response) => castToType(getJsonField(response, "$.data.data.fast_tag"), 'int'),
  balanceamt: (response) => castToType(getJsonField(response, "$.data.data.balance_amount"), 'int'),
  addserviceamount: (response) => castToType(getJsonField(response, "$.data.data.additional_service_amount"), 'int'),
  scrapagebonus: (response) => castToType(getJsonField(response, "$.data.price.price_scrappage"), 'int'),
};

/** Get On Road Copy — POST get-on-road (JSON) */
export const GetOnRoadCopyCall = {
  callName: "Get On Road Copy",
  async call({ typeOfSale = "", fuel = "", model = "", variant = "", insuranceType = "", ewType = "", rtoType = "", customerType = "", vehicleExchange, sot, myConvience, corporateDiscount, corporateCategory = "", essentialKit, discountAmount, exchangeAmount, selectedPaidAccessoriesJson, selectedFreeAccessoriesJson, bookingAmount, accessoriesListList, additionalExchangeBonus, mFGYear = "", scrapageRCDiscount, exchangeDiscount, scrapAge, coatingAmount, addService = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const accessoriesList = serializeList(accessoriesListList);
    const selectedPaidAccessories = serializeJson(selectedPaidAccessoriesJson, true);
    const selectedFreeAccessories = serializeJson(selectedFreeAccessoriesJson, true);
    const ffApiRequestBody = `
{
  "action": "price",
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "Fuel_Type": ${fuel == null ? 'null' : '"' + escapeStringForJson(fuel) + '"'},
  "Type_of_sale": ${typeOfSale == null ? 'null' : '"' + escapeStringForJson(typeOfSale) + '"'},
  "Model": ${model == null ? 'null' : '"' + escapeStringForJson(model) + '"'},
  "Variant": ${variant == null ? 'null' : '"' + escapeStringForJson(variant) + '"'},
  "Insurance_Type": ${insuranceType == null ? 'null' : '"' + escapeStringForJson(insuranceType) + '"'},
  "user_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "Extended_Warranty_Type": ${ewType == null ? 'null' : '"' + escapeStringForJson(ewType) + '"'},
  "RTO_Type": ${rtoType == null ? 'null' : '"' + escapeStringForJson(rtoType) + '"'},
  "Type_of_Customer": ${customerType == null ? 'null' : '"' + escapeStringForJson(customerType) + '"'},
  "Corporate_Category": ${corporateCategory == null ? 'null' : '"' + escapeStringForJson(corporateCategory) + '"'},
  "Vehicle_Exchange": ${vehicleExchange == null ? 'null' : '"' + dartStr(vehicleExchange) + '"'},
  "SOT": ${sot == null ? 'null' : '"' + dartStr(sot) + '"'},
  "My_Convenience": ${myConvience == null ? 'null' : '"' + dartStr(myConvience) + '"'},
  "Corporate_Discount": ${corporateDiscount == null ? 'null' : '"' + dartStr(corporateDiscount) + '"'},
  "Essential_Kit": ${essentialKit == null ? 'null' : '"' + dartStr(essentialKit) + '"'},
  "Discount_Amount": ${discountAmount == null ? 'null' : '"' + dartStr(discountAmount) + '"'},
  "Exchange_Amount": ${exchangeAmount == null ? 'null' : '"' + dartStr(exchangeAmount) + '"'},
  "Booking_Amount": ${bookingAmount == null ? 'null' : '"' + dartStr(bookingAmount) + '"'},
  "user_id": ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'},
  "user_role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "accessories_list": ${dartStr(accessoriesList)},
  "Additional_Exchange_Bonus": ${additionalExchangeBonus == null ? 'null' : '"' + dartStr(additionalExchangeBonus) + '"'},
  "MFG_Year": ${mFGYear == null ? 'null' : '"' + escapeStringForJson(mFGYear) + '"'},
  "Scrapage_RC_Discount": ${scrapageRCDiscount == null ? 'null' : '"' + dartStr(scrapageRCDiscount) + '"'},
  "Exchange_Discount": ${exchangeDiscount == null ? 'null' : '"' + dartStr(exchangeDiscount) + '"'},
  "Scrap_Age": ${scrapAge == null ? 'null' : '"' + dartStr(scrapAge) + '"'},
  "Coating_Amount": ${coatingAmount == null ? 'null' : '"' + dartStr(coatingAmount) + '"'},
  "Add_Service": ${addService == null ? 'null' : '"' + escapeStringForJson(addService) + '"'}
}`;
    return makeApiCall({
      callName: "Get On Road Copy",
      apiUrl: `${baseUrl}get-on-road`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  priceDetail: (response) => (getJsonField(response, "$.data.data", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  totalrec: (response) => castToType(getJsonField(response, "$.data.data.total_rec_amt"), 'int'),
  discountamt: (response) => castToType(getJsonField(response, "$.data.data.total_dis_amt"), 'int'),
  cashdiscount: (response) => castToType(getJsonField(response, "$.data.data.cash_discount"), 'String'),
  exchangbonus: (response) => castToType(getJsonField(response, "$.data.data.exchange_bonus"), 'int'),
  onroad: (response) => castToType(getJsonField(response, "$.data.data.net_on_road"), 'int'),
  accamt: (response) => castToType(getJsonField(response, "$.data.data.accessories_amount"), 'int'),
  exshowroom: (response) => castToType(getJsonField(response, "$.data.data.exshowroom"), 'int'),
  cowcess: (response) => castToType(getJsonField(response, "$.data.data.cowcess"), 'int'),
  loyaltybonus: (response) => castToType(getJsonField(response, "$.data.data.loyaltybonus"), 'int'),
  statuaorycharge: (response) => castToType(getJsonField(response, "$.data.data.statuorycharges"), 'int'),
  corporatedis: (response) => castToType(getJsonField(response, "$.data.data.corporate_discount"), 'int'),
  consumerdis: (response) => castToType(getJsonField(response, "$.data.data.consumer_discount"), 'int'),
  exchangedis: (response) => castToType(getJsonField(response, "$.data.data.exchange_offer"), 'int'),
  sotamt: (response) => castToType(getJsonField(response, "$.data.data.sot_amt"), 'int'),
  kitamt: (response) => castToType(getJsonField(response, "$.data.data.kit_amt"), 'int'),
  myconvienence: (response) => castToType(getJsonField(response, "$.data.data.myconveinence_amt"), 'int'),
  accessoryamt: (response) => castToType(getJsonField(response, "$.data.data.selectedPaidAccessories"), 'int'),
  rtoamt: (response) => castToType(getJsonField(response, "$.data.data.rto_amt"), 'int'),
  exchangeamt: (response) => castToType(getJsonField(response, "$.data.data.exchangeamt"), 'int'),
  insuranceamt: (response) => castToType(getJsonField(response, "$.data.data.insurance_amount"), 'int'),
  tcsamt: (response) => castToType(getJsonField(response, "$.data.data.tcs_amt"), 'int'),
  ewmt: (response) => castToType(getJsonField(response, "$.data.data.ew_amt"), 'int'),
  fastag: (response) => castToType(getJsonField(response, "$.data.data.fast_tag"), 'int'),
  balanceamt: (response) => castToType(getJsonField(response, "$.data.data.balance_amount"), 'int'),
};

/** Variant List — POST model-data (JSON) */
export const VariantListCall = {
  callName: "Variant List",
  async call({ typeOfSale = "", fuel = "", model = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "action": "variant",
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "fuel": ${fuel == null ? 'null' : '"' + escapeStringForJson(fuel) + '"'},
  "type_of_sale": ${typeOfSale == null ? 'null' : '"' + escapeStringForJson(typeOfSale) + '"'},
  "model": ${model == null ? 'null' : '"' + escapeStringForJson(model) + '"'},
  "user_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'}
}`;
    return makeApiCall({
      callName: "Variant List",
      apiUrl: `${baseUrl}model-data`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  variants: (response) => (getJsonField(response, "$.data.data", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
};

/** Color List — POST model-data (JSON) */
export const ColorListCall = {
  callName: "Color List",
  async call({ variant = "", model = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "action": "colors",
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "variant": ${variant == null ? 'null' : '"' + escapeStringForJson(variant) + '"'},
  "model": ${model == null ? 'null' : '"' + escapeStringForJson(model) + '"'},
  "user_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'}
}`;
    return makeApiCall({
      callName: "Color List",
      apiUrl: `${baseUrl}model-data`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  colors: (response) => (getJsonField(response, "$.data.data", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
};

/** Chassis List  — POST model-data (JSON) */
export const ChassisListCall = {
  callName: "Chassis List ",
  async call({ variant = "", model = "", color = "", chassisNo = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "action": "chassis",
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "variant": ${variant == null ? 'null' : '"' + escapeStringForJson(variant) + '"'},
  "model": ${model == null ? 'null' : '"' + escapeStringForJson(model) + '"'},
  "color": ${color == null ? 'null' : '"' + escapeStringForJson(color) + '"'},
  "chassis_no": ${chassisNo == null ? 'null' : '"' + escapeStringForJson(chassisNo) + '"'},
  "user_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'}
}`;
    return makeApiCall({
      callName: "Chassis List ",
      apiUrl: `${baseUrl}model-data`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  chassisNo: (response) => (getJsonField(response, "$.data.data", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
};

/** Engine No — POST model-data (JSON) */
export const EngineNoCall = {
  callName: "Engine No",
  async call({ variant = "", model = "", color = "", chassisNo = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "action": "engine",
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "variant": ${variant == null ? 'null' : '"' + escapeStringForJson(variant) + '"'},
  "model": ${model == null ? 'null' : '"' + escapeStringForJson(model) + '"'},
  "color": ${color == null ? 'null' : '"' + escapeStringForJson(color) + '"'},
  "chassis_no": ${chassisNo == null ? 'null' : '"' + escapeStringForJson(chassisNo) + '"'},
  "user_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'}
}`;
    return makeApiCall({
      callName: "Engine No",
      apiUrl: `${baseUrl}model-data`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  engineNo: (response) => castToType(getJsonField(response, "$.data.data"), 'String'),
};

/** Document Upload — POST upload-document (JSON) */
export const DocumentUploadCall = {
  callName: "Document Upload",
  async call({ bookingNo = "", file = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "booking_no":${bookingNo == null ? 'null' : '"' + escapeStringForJson(bookingNo) + '"'},
  "file": ${file == null ? 'null' : '"' + escapeStringForJson(file) + '"'},
  "user_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'}
}`;
    return makeApiCall({
      callName: "Document Upload",
      apiUrl: `${baseUrl}upload-document`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  engineNo: (response) => castToType(getJsonField(response, "$.data.data"), 'String'),
};

/** Test Drive List — POST model-data (JSON) */
export const TestDriveListCall = {
  callName: "Test Drive List",
  async call({ model = "", location = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "action": "testdrive",
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "location": ${location == null ? 'null' : '"' + escapeStringForJson(location) + '"'},
  "model": ${model == null ? 'null' : '"' + escapeStringForJson(model) + '"'},
  "user_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'}
}`;
    return makeApiCall({
      callName: "Test Drive List",
      apiUrl: `${baseUrl}model-data`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  colors: (response) => (getJsonField(response, "$.data.data", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
};

/** Master List  — POST data-masters (JSON) */
export const MasterListCall = {
  callName: "Master List ",
  async call({ brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "user_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "user_role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'}
}`;
    return makeApiCall({
      callName: "Master List ",
      apiUrl: `${baseUrl}data-masters`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadSource: (response) => getJsonField(response, "$.source", true),
  followUpStatus: (response) => getJsonField(response, "$.followup_status", true),
  paymentMode: (response) => (getJsonField(response, "$.payment_mode[:].name", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  preferredBank: (response) => (getJsonField(response, "$.preferred_bank[:].name", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  mfgYear: (response) => (getJsonField(response, "$.mfg_year[:].name", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  ownershipType: (response) => getJsonField(response, "$.ownership_type", true),
  rtoType: (response) => getJsonField(response, "$.rto_type", true),
  extendedWarranty: (response) => (getJsonField(response, "$.extended_warranty[:].name", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  insuranceType: (response) => (getJsonField(response, "$.insurance_type[:].name", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  cancellationReasons: (response) => getJsonField(response, "$.cancellation_reasons", true),
  stateList: (response) => getJsonField(response, "$.states", true),
  location: (response) => (getJsonField(response, "$.location[:].name", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  modelYear: (response) => (getJsonField(response, "$.mfg_year[:].name", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  locationlist: (response) => getJsonField(response, "$.location", true),
  owners: (response) => (getJsonField(response, "$.ownership_type[:].name", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  corporateCategory: (response) => (getJsonField(response, "$.corporate_category[:].name", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  tVSInsurance: (response) => (getJsonField(response, "$.tvs_insurance_type[:].name", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  addservice: (response) => (getJsonField(response, "$.kia_additional_service[:].name", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  hyundaiAddservice: (response) => (getJsonField(response, "$.additional_service[:].name", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  mGAddService: (response) => (getJsonField(response, "$.mg_additional_service[:].name", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  loyaltyType: (response) => (getJsonField(response, "$.loyalty_program[:].name", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
};

/** Location List — POST hyundai-location (JSON) */
export const LocationListCall = {
  callName: "Location List",
  async call({ brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "user_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "user_role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "user_id": ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'}
}`;
    return makeApiCall({
      callName: "Location List",
      apiUrl: `${baseUrl}hyundai-location`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadSource: (response) => getJsonField(response, "$.source", true),
  followUpStatus: (response) => getJsonField(response, "$.followup_status", true),
  paymentMode: (response) => getJsonField(response, "$.payment_mode", true),
  preferredBank: (response) => getJsonField(response, "$.preferred_bank", true),
  mfgYear: (response) => getJsonField(response, "$.mfg_year", true),
  ownershipType: (response) => getJsonField(response, "$.ownership_type", true),
  rtoType: (response) => getJsonField(response, "$.rto_type", true),
  extendedWarranty: (response) => getJsonField(response, "$.extended_warranty", true),
  insuranceType: (response) => getJsonField(response, "$.insurance_type", true),
  cancellationReasons: (response) => getJsonField(response, "$.cancellation_reasons", true),
  stateList: (response) => getJsonField(response, "$.states", true),
  location: (response) => (getJsonField(response, "$.location[:].name", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  modelYear: (response) => (getJsonField(response, "$.mfg_year[:].name", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  locationlist: (response) => getJsonField(response, "$.location", true),
};

/** Location Wise Details — POST hyundai-location-summary (JSON) */
export const LocationWiseDetailsCall = {
  callName: "Location Wise Details",
  async call({ type = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "user_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "user_role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "type": ${type == null ? 'null' : '"' + escapeStringForJson(type) + '"'},
  "user_id": ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'}
}`;
    return makeApiCall({
      callName: "Location Wise Details",
      apiUrl: `${baseUrl}hyundai-location-summary`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  leadSource: (response) => getJsonField(response, "$.source", true),
  followUpStatus: (response) => getJsonField(response, "$.followup_status", true),
  paymentMode: (response) => getJsonField(response, "$.payment_mode", true),
  preferredBank: (response) => getJsonField(response, "$.preferred_bank", true),
  mfgYear: (response) => getJsonField(response, "$.mfg_year", true),
  ownershipType: (response) => getJsonField(response, "$.ownership_type", true),
  rtoType: (response) => getJsonField(response, "$.rto_type", true),
  extendedWarranty: (response) => getJsonField(response, "$.extended_warranty", true),
  insuranceType: (response) => getJsonField(response, "$.insurance_type", true),
  cancellationReasons: (response) => getJsonField(response, "$.cancellation_reasons", true),
  stateList: (response) => getJsonField(response, "$.states", true),
  location: (response) => (getJsonField(response, "$.location[:].name", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  modelYear: (response) => (getJsonField(response, "$.mfg_year[:].name", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  locationlist: (response) => getJsonField(response, "$.location", true),
};

/** Accessories List — POST model-data (JSON) */
export const AccessoriesListCall = {
  callName: "Accessories List",
  async call({ variant = "", model = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "action": "accessories",
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "user_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "user_role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "variant": ${variant == null ? 'null' : '"' + escapeStringForJson(variant) + '"'},
  "model": ${model == null ? 'null' : '"' + escapeStringForJson(model) + '"'}
}`;
    return makeApiCall({
      callName: "Accessories List",
      apiUrl: `${baseUrl}model-data`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9",
        "Accept": "application/json"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  paid: (response) => getJsonField(response, "$.data.data.paid", true),
  free: (response) => getJsonField(response, "$.data.data.free", true),
  paidParts: (response) => (getJsonField(response, "$.data.data.paid[:].parts_no", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  paidAccessories: (response) => (getJsonField(response, "$.data.data.paid[:].description", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  freeParts: (response) => (getJsonField(response, "$.data.data.free[:].parts_no", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  freeAccessories: (response) => (getJsonField(response, "$.data.data.free[:].description", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
};

/** Check User Login — POST check-team-login (JSON) */
export const CheckUserLoginCall = {
  callName: "Check User Login",
  async call({ username = "", loginToken = "", version = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "login_token": ${loginToken == null ? 'null' : '"' + escapeStringForJson(loginToken) + '"'},
  "username": ${username == null ? 'null' : '"' + escapeStringForJson(username) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "user_email_id": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "user_role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "version": ${version == null ? 'null' : '"' + escapeStringForJson(version) + '"'}
}`;
    return makeApiCall({
      callName: "Check User Login",
      apiUrl: `${baseUrl}check-team-login`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  status: (response) => castToType(getJsonField(response, "$.ok"), 'bool'),
  updatestatus: (response) => castToType(getJsonField(response, "$.version_update"), 'bool'),
};

/** My Dashbaord — POST my-dashboard (JSON) */
export const MyDashbaordCall = {
  callName: "My Dashbaord",
  async call({ startDate = "", endDate = "", location = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "scemailid": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "token": "jalkdcjlho4y59fghodsnvckmnkmbs59yfhdclnklvnldcnlcncsak",
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "start_date": ${startDate == null ? 'null' : '"' + escapeStringForJson(startDate) + '"'},
  "end_date": ${endDate == null ? 'null' : '"' + escapeStringForJson(endDate) + '"'},
  "location": ${location == null ? 'null' : '"' + escapeStringForJson(location) + '"'},
"user_id" : ${userId == null ? 'null' : '"' + escapeStringForJson(userId) + '"'}

}`;
    return makeApiCall({
      callName: "My Dashbaord",
      apiUrl: `${baseUrl}my-dashboard`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  status: (response) => castToType(getJsonField(response, "$.ok"), 'bool'),
  liveleads: (response) => castToType(getJsonField(response, "$.data.data.live_leads"), 'int'),
  pendingretail: (response) => castToType(getJsonField(response, "$.data.data.pending_retail"), 'int'),
  livebookings: (response) => castToType(getJsonField(response, "$.data.data.live_bookings"), 'int'),
  pendingfollowups: (response) => castToType(getJsonField(response, "$.data.data.pending_followup"), 'int'),
  inactivebookings: (response) => castToType(getJsonField(response, "$.data.data.inactive_bookings"), 'int'),
  totalleads: (response) => castToType(getJsonField(response, "$.data.data.total_leads"), 'int'),
  autoleads: (response) => castToType(getJsonField(response, "$.data.data.auto_leads"), 'int'),
  totalretail: (response) => castToType(getJsonField(response, "$.data.data.total_retail"), 'int'),
  totalbookings: (response) => castToType(getJsonField(response, "$.data.data.total_booking"), 'int'),
  pendingbookingapproval: (response) => castToType(getJsonField(response, "$.data.data.pending_booking_approval"), 'int'),
  cancellations: (response) => castToType(getJsonField(response, "$.data.data.cancellation"), 'int'),
  lostleads: (response) => castToType(getJsonField(response, "$.data.data.lost_leads"), 'int'),
  pendingdelivery: (response) => castToType(getJsonField(response, "$.data.data.pending_delviery"), 'int'),
  finance: (response) => castToType(getJsonField(response, "$.data.data.finance"), 'int'),
  insurance: (response) => castToType(getJsonField(response, "$.data.data.insurance"), 'int'),
  accessories: (response) => castToType(getJsonField(response, "$.data.data.accessories"), 'int'),
  ew: (response) => castToType(getJsonField(response, "$.data.data.ew"), 'int'),
  target: (response) => castToType(getJsonField(response, "$.data.data.target"), 'int'),
  targetachieved: (response) => castToType(getJsonField(response, "$.data.data.target_achieved"), 'int'),
  incentiveearned: (response) => castToType(getJsonField(response, "$.data.data.incentive_earned"), 'int'),
  totaldelivery: (response) => castToType(getJsonField(response, "$.data.data.total_delviery"), 'int'),
  targetremarks: (response) => castToType(getJsonField(response, "$.data.data.target_reamrk"), 'String'),
  targetslap: (response) => getJsonField(response, "$.data.data.target_slap", true),
  slaprange: (response) => (getJsonField(response, "$.data.data.target_slap[:].range", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  slapincentive: (response) => (getJsonField(response, "$.data.data.target_slap[:].incentive", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  freestock: (response) => castToType(getJsonField(response, "$.data.data.free_stock"), 'int'),
};

/** My Dashbaord Copy — POST my-dashboard (JSON) */
export const MyDashbaordCopyCall = {
  callName: "My Dashbaord Copy",
  async call({ startDate = "", endDate = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "scemailid": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "start_date": ${startDate == null ? 'null' : '"' + escapeStringForJson(startDate) + '"'},
  "end_date": ${endDate == null ? 'null' : '"' + escapeStringForJson(endDate) + '"'}
}`;
    return makeApiCall({
      callName: "My Dashbaord Copy",
      apiUrl: `${baseUrl}my-dashboard`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  status: (response) => castToType(getJsonField(response, "$.ok"), 'bool'),
  liveleads: (response) => castToType(getJsonField(response, "$.data.data.live_leads"), 'int'),
  pendingretail: (response) => castToType(getJsonField(response, "$.data.data.pending_retail"), 'int'),
  livebookings: (response) => castToType(getJsonField(response, "$.data.data.live_bookings"), 'int'),
  pendingfollowups: (response) => castToType(getJsonField(response, "$.data.data.pending_followup"), 'int'),
  inactivebookings: (response) => castToType(getJsonField(response, "$.data.data.inactive_bookings"), 'int'),
  totalleads: (response) => castToType(getJsonField(response, "$.data.data.total_leads"), 'int'),
  autoleads: (response) => castToType(getJsonField(response, "$.data.data.auto_leads"), 'int'),
  totalretail: (response) => castToType(getJsonField(response, "$.data.data.total_retail"), 'int'),
  totalbookings: (response) => castToType(getJsonField(response, "$.data.data.total_booking"), 'int'),
  pendingbookingapproval: (response) => castToType(getJsonField(response, "$.data.data.pending_booking_approval"), 'int'),
  cancellations: (response) => castToType(getJsonField(response, "$.data.data.cancellation"), 'int'),
  lostleads: (response) => castToType(getJsonField(response, "$.data.data.lost_leads"), 'int'),
  pendingdelivery: (response) => castToType(getJsonField(response, "$.data.data.pending_delviery"), 'int'),
  finance: (response) => castToType(getJsonField(response, "$.data.data.finance"), 'int'),
  insurance: (response) => castToType(getJsonField(response, "$.data.data.insurance"), 'int'),
  accessories: (response) => castToType(getJsonField(response, "$.data.data.accessories"), 'int'),
  ew: (response) => castToType(getJsonField(response, "$.data.data.ew"), 'int'),
  target: (response) => castToType(getJsonField(response, "$.data.data.target"), 'int'),
  targetachieved: (response) => castToType(getJsonField(response, "$.data.data.target_achieved"), 'int'),
  incentiveearned: (response) => castToType(getJsonField(response, "$.data.data.incentive_earned"), 'int'),
  totaldelivery: (response) => castToType(getJsonField(response, "$.data.data.total_delviery"), 'int'),
  targetremarks: (response) => castToType(getJsonField(response, "$.data.data.target_reamrk"), 'String'),
  targetslap: (response) => getJsonField(response, "$.data.data.target_slap", true),
  slaprange: (response) => (getJsonField(response, "$.data.data.target_slap[:].range", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
  slapincentive: (response) => (getJsonField(response, "$.data.data.target_slap[:].incentive", true) || []).filter((x) => x != null).map((x) => castToType(x, 'String')).filter((x) => x != null),
};

/** Get Free Stock — POST get-free-stock (JSON) */
export const GetFreeStockCall = {
  callName: "Get Free Stock",
  async call({ model = "", variant = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "scemailid": ${userEmailId == null ? 'null' : '"' + escapeStringForJson(userEmailId) + '"'},
  "role": ${userRole == null ? 'null' : '"' + escapeStringForJson(userRole) + '"'},
  "token": "jalkdcjlho4y59fghodsnvckmnkmbs59yfhdclnklvnldcnlcncsak",
  "brand": ${brand == null ? 'null' : '"' + escapeStringForJson(brand) + '"'},
  "model": ${model == null ? 'null' : '"' + escapeStringForJson(model) + '"'},
  "variant": ${variant == null ? 'null' : '"' + escapeStringForJson(variant) + '"'}
}`;
    return makeApiCall({
      callName: "Get Free Stock",
      apiUrl: `${baseUrl}get-free-stock`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  status: (response) => castToType(getJsonField(response, "$.ok"), 'bool'),
  userName: (response) => castToType(getJsonField(response, "$.user.name"), 'String'),
  userRole: (response) => castToType(getJsonField(response, "$.user.role"), 'String'),
  userLocation: (response) => castToType(getJsonField(response, "$.user.location"), 'String'),
  userCluster: (response) => castToType(getJsonField(response, "$.user.cluster"), 'String'),
  userEmailID: (response) => castToType(getJsonField(response, "$.user.email_id"), 'String'),
  userLoginToken: (response) => castToType(getJsonField(response, "$.user.login_token"), 'String'),
  userMobileNo: (response) => castToType(getJsonField(response, "$.user.mobile_no"), 'String'),
};

/** User Login — POST team-login (JSON) */
export const UserLoginCall = {
  callName: "User Login",
  async call({ username = "", password = "", fcmToken = "", brand = "Hyundai", userEmailId = "", userRole = "", userId = "", page = "" } = {}) {
    const baseUrl = ServerGroup.getBaseUrl({ brand, userEmailId, userRole, userId, page });
    const ffApiRequestBody = `
{
  "password": ${password == null ? 'null' : '"' + escapeStringForJson(password) + '"'},
  "username": ${username == null ? 'null' : '"' + escapeStringForJson(username) + '"'},
"fcm_token" : ${fcmToken == null ? 'null' : '"' + escapeStringForJson(fcmToken) + '"'}
}`;
    return makeApiCall({
      callName: "User Login",
      apiUrl: `${baseUrl}team-login`,
      callType: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "sdkfksdhjflkhw34io4yt9rw3y4tf9w37954t79gwvhsjcnkjw3j4yr234f9chvskcjbafwkj478y9"
      },
      params: {  },
      body: ffApiRequestBody,
      bodyType: "JSON",
    });
  },
  status: (response) => castToType(getJsonField(response, "$.ok"), 'bool'),
  userName: (response) => castToType(getJsonField(response, "$.user.name"), 'String'),
  userRole: (response) => castToType(getJsonField(response, "$.user.role"), 'String'),
  userLocation: (response) => castToType(getJsonField(response, "$.user.location"), 'String'),
  userCluster: (response) => castToType(getJsonField(response, "$.user.cluster"), 'String'),
  userEmailID: (response) => castToType(getJsonField(response, "$.user.email_id"), 'String'),
  userLoginToken: (response) => castToType(getJsonField(response, "$.user.login_token"), 'String'),
  userMobileNo: (response) => castToType(getJsonField(response, "$.user.mobile_no"), 'String'),
  brand: (response) => castToType(getJsonField(response, "$.user.brand"), 'String'),
  userID: (response) => castToType(getJsonField(response, "$.user.id"), 'String'),
};

export const API = {
  HyundaiLeadsCall,
  HyundaiTestDrivesCall,
  HyundaiBookingsCall,
  HyundaiCancellationsCall,
  HyundaiRetailsCall,
  HyundaiBookingCall,
  GetBookingByLocationCall,
  GetRetailByLocationCall,
  GetLeadsByLocationCall,
  HyundaiCancellationCall,
  HyundaiRetailCall,
  HyundaiLeadCall,
  UpdateDocumentsCall,
  HyundaiTestDriveCall,
  HyundaiSaveLeadResponseCall,
  HyundaiSaveLeadCall,
  HyundaiSaveCancellationCall,
  HyundaiSaveTestDriveCall,
  HyundaiLeadBullsEyeCall,
  LostLeadApprovalCall,
  IncentiveRequestCall,
  HyundaiRetailPlanCall,
  HyundaiDiscountApprovalCall,
  HyundaiRetailApprovalCall,
  HyundaiDiscountVerifyCall,
  HyundaiSaveBookingCall,
  HyundaiSaveRetailCall,
  TVSRetailUpdateCall,
  ModelListCall,
  FuelListCall,
  PriceListCall,
  GetOnRoadCall,
  GetOnRoadCopyCall,
  VariantListCall,
  ColorListCall,
  ChassisListCall,
  EngineNoCall,
  DocumentUploadCall,
  TestDriveListCall,
  MasterListCall,
  LocationListCall,
  LocationWiseDetailsCall,
  AccessoriesListCall,
  CheckUserLoginCall,
  MyDashbaordCall,
  MyDashbaordCopyCall,
  GetFreeStockCall,
  UserLoginCall,
};
export default API;
