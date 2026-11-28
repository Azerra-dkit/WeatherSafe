# Alert Delivery Feasibility Spike — Results
**Backlog Item:** #72204  
**Date:** 2026-11-28  
**Branch:** `feature/alert-delivery-spike`

---

## 1. Setup & Prerequisites Discovered

### Expo Push Notifications (Android)
- **Physical device required:** Push tokens cannot be generated on simulators.
- **Expo Go limitation:** Since Expo SDK 53+, remote push notifications are **not supported in Expo Go** on Android. A **custom EAS Development Build** (`expo-dev-client`) is required.
- **Firebase Client Config:** Android requires a Firebase project, `google-services.json`, and `googleServicesFile` in `app.json` (plus rebuilding the dev client).
- **Firebase Server Config:** Expo's push servers also require a **Firebase Service Account Key (FCM V1)** uploaded via `npx eas credentials -p android` (`InvalidCredentials` error otherwise).
- **iOS (not tested):** Will require an Apple Developer account and APNs credentials in EAS.

### Twilio SMS (Fallback)
- **Twilio Account:** Free trial works for controlled testing.
- **Trial constraints:**
  - Can only send to **verified phone numbers** (Verified Caller IDs).
  - Custom alert text is **blocked** on trial (`Invalid template name`); only predefined templates (e.g. `sms_appointment_reminders`) are allowed until upgraded.
  - Status polling via `client.messages(sid).fetch()` returned **`403 Forbidden`** on the trial account.

---

## 2. Test Results & Logs

### Channel 1: Expo Push Notifications (Android Physical Device)
Token tested: `ExponentPushToken[U1-L2LCP_AX4uzTksp4VrG]`

| Scenario | Accepted (Ticket) | Expo Receipt (15s) | Arrived on Device? | Notes |
|---|---|---|---|---|
| App in foreground / background | ✅ `status: ok` (`01a22314-...`) | ✅ `status: ok` (15.9s) | ✅ Yes | Notification popped up on device |
| App killed (swiped from recents) | ✅ `status: ok` | ✅ `status: ok` | ✅ Yes | Works even when app is terminated |
| Airplane mode (offline) | ✅ `status: ok` (`01a22316-...`) | ✅ `status: ok` (15.5s) | ❌ No | **Critical finding:** receipt `ok` only means handed off to FCM, not delivered to device |

### Channel 2: Twilio SMS (Fallback)
From: `+4915888620339`

| Test | Request Accepted | Status Polling | Arrived on Device? | Notes |
|---|---|---|---|---|
| Custom alert body | ❌ Rejected | N/A | ❌ No | Trial accounts require predefined templates |
| Predefined template (`sms_appointment_reminders`) | ✅ `SID: SMd4b113b798b1a1da9e4f0d8ad152ae21`, `status: queued` | ❌ `403 Forbidden` | ✅ Yes | Text received on phone |

---

## 3. Delivery State Distinction & What Cannot Be Confirmed

| State | Expo Push | Twilio SMS | Can we confirm programmatically? |
|---|---|---|---|
| **Request accepted** | Expo returns ticket `status: ok` + `id` | Twilio returns `SID` + `status: queued` | ✅ Yes |
| **Handed to carrier / FCM** | Receipt `status: ok` | Webhook / status `sent` or `delivered` | ✅ Push yes / ⚠️ SMS blocked (`403`) on trial |
| **Arrived on device** | Cannot confirm via Expo receipt alone (see Airplane mode test) | Carrier `delivered` (requires paid/webhook) | ❌ **Cannot confirm** for Push without app-side ack |
| **Acknowledged by contact** | User taps notification / opens app | Contact replies to SMS | ⚠️ Requires explicit contact action (in-app ack button or SMS reply) |

---

## 4. Go / No-Go Recommendation for Sprint 2

**Recommendation: CONDITIONAL GO ✅⚠️**

### Reasoning
- **Push notifications work reliably** on Android—including when the **app is completely killed**—once Firebase (`google-services.json` + FCM V1 service account) and an EAS development build are configured.
- **SMS works as a fallback** when internet/push isn't available on the contact's side, reaching the phone directly.
- **Conditions for Sprint 2:**
  1. Do **not** rely on Expo Push receipts alone to assume a contact received an alert—implement an **explicit in-app acknowledgment** (or fallback timer to SMS if unacknowledged).
  2. Budget/upgrade a **Twilio paid account** (or alternative SMS provider) so custom safety alert text and unverified trusted-contact numbers work.
  3. Test **iOS push delivery** once an Apple Developer account is available.