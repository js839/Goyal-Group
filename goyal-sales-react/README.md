# Goyal Group — Sales App (React)

React (Vite) rebuild of the FlutterFlow app with a new premium design. Same APIs, same request bodies, same screens/conditions/navigation — plus fixes for bugs found in the original.

## Run

```
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Demo mode vs live API

By default the app runs in **demo mode** (dummy data, yellow banner on top). Every request is still built exactly like the live app and logged in the browser console as `[API] <name> → POST <url> {body}`.

To use the real server `https://mis.gitanshmotors.com/api/`, create `.env`:

```
VITE_USE_MOCK=false
```

Note: the browser will call the API directly, so the server must allow CORS from the web app's domain (the Flutter mobile app never needed this).

In demo mode any email/password logs in; the role comes from the email prefix (`md@`, `gm@`, `sm@`, `tl@`, `ceo@`, anything else = SC).

## Structure

| Path | What |
|---|---|
| `src/api/apiCalls.js` | All 48 APIs, generated 1:1 from `api_calls.dart` (URLs, headers, body templates, response getters). Regenerate rather than hand-edit. |
| `src/api/apiManager.js` | Port of FlutterFlow `ApiManager` (`succeeded` = 2xx, multipart uploads, `getJsonField`). |
| `src/api/mock.js` | Dummy data for demo mode only. |
| `src/lib/functions.js` | Port of `custom_functions.dart` (on-road price, EMI, filters, …). |
| `src/state/appState.jsx` | Port of `FFAppState` (same `ff_*` storage keys). |
| `src/components/ui.jsx`, `src/index.css` | Design system. |
| `src/pages/{leads,bookings,retail,core}` | Screens, same route paths as the Flutter app (`/leadDetail`, `/bookingAdd`, …). |

## Bugs fixed vs the original app

- Registration No / Receipt No now send the typed text (original sent "true"/"false").
- Selected colour, Add Service and the selected accessories list are now sent on save.
- Entry date uses day-month-year (original printed minutes in place of month); Edit keeps the original entry date.
- Edit screens prefill the correct fields (Exchange KM, Reg No, nominee name/age, bonus); empty values no longer show "null".
- Filters are actually sent; the `filter` field is now valid JSON; booking-status filter sends its own value; Lead Number filter is passed.
- Dashboard `end_date` sends the end date (original sent the start date); Day Book date filter changes the query.
- Master list sends the real brand; dashboard no longer logs the user out on every revisit.
- Silent validation failures now show a message; message spelling corrected.
- WhatsApp buttons open a proper WhatsApp link; TVS screens link to TVS detail pages; TVS Finance Bank shows banks (not states).
- EMI accepts decimal interest; principal % shows correctly. Today's Test Drive opens the right record.
- Removed: all "Novelty"-only features (Quotation, Retail Plan, Test Drive marker, Bull's Eye rows).

## Not possible on web (stubbed)

Firebase sign-in, push notifications (FCM token sent as `null`), reading the app version (fixed constant), and the Google Drive upload. The Flutter code has a Google service-account private key hard-coded in `upload_to_drive.dart` — that key should be rotated and the upload moved server-side.

## Android app (Capacitor)

The `android/` folder is a Capacitor project (app id `com.goyal.group.sales`, name "Goyal Group"). API calls go through native HTTP (CapacitorHttp), so the app has no CORS problem even in live mode.

```
npm run build
npx cap sync android
cd android
gradlew assembleDebug          # APK: android/app/build/outputs/apk/debug/app-debug.apk
adb install -r app/build/outputs/apk/debug/app-debug.apk
```

Needs JDK 21+ (Android Studio's bundled JBR works) and Gradle 9.x (set in the wrapper). Or open the `android/` folder in Android Studio and press Run.
