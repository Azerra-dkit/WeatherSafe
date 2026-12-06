# Trusted Contacts – How They Are Stored

This explains where trusted contacts are saved, what is saved, and what still needs the backend.

## Where contacts are saved

| Where the app runs | Where contacts go | Is it secure? |
|---|---|---|
| Phone (iOS / Android) | Expo SecureStore | Yes, encrypted by the phone (Keychain on iOS, Keystore on Android) |
| Web browser | `localStorage` | No, only used for testing in the browser |

Contacts are saved on the device only. Nothing is sent to a server yet.

## What is saved

All contacts are saved together as one list, under the key `trusted_contacts`.

| Field | Example | What it means |
|---|---|---|
| `id` | `m1x2abc` | A unique ID made by the app |
| `name` | `Sarah Jenkins` | The contact's name (max 50 characters) |
| `phone` | `0871234567` | Irish mobile number, saved without spaces. `+353` is changed to `0` |
| `status` | `pending` | `pending` = added on this phone, `verified` = accepted the invite |
| `createdAt` | `2026-12-06T06:30:00Z` | When the contact was added |

## How it works

- **`storage.ts`** loads the list when the app needs it and saves it after every change.
- **`contactsStore.ts`** keeps one shared copy of the list, so the list screen and the add/edit screen always match.
- Contacts are loaded once, the first time the contacts screen opens.
- Adding, editing or removing a contact saves straight away.
- If loading fails, the app shows an empty list instead of crashing.

## Validation

Before a contact is saved, the app checks:
- the name is not empty and is 50 characters or less
- the number is a valid Irish mobile (083, 085, 086, 087 or 089)
- the number is not already in the list

## Privacy

- Numbers are partly hidden on the list (`087 ••• 567`). The full number only shows on the edit screen.
- The contacts screen is not linked from the home page, so it does not break the weather disguise.
- Only the user can see their contact list.

## What still needs the backend

- **Verification:** all contacts start as `pending`. They can only become `verified` once the backend can send an invite and the contact accepts it. Pending contacts can't receive alerts.
- **Server checks:** the server will need to confirm a person is allowed to receive an alert before sending it.
- **Backup:** contacts only live on the phone, so they are lost if the app is deleted or the phone is changed.


## Test cases

Manual tests run in the browser at `localhost:8081/contacts` (or on a phone through Expo Go).

**Before testing:** pull `feature/trusted-contacts`, run `npm ci`, then `npx expo start`.

| # | Test | Steps | Expected result | Developer (6 Dec) | Reviewer – David |
|---|---|---|---|---|---|
| 1 | Empty state | Open contacts with no contacts saved | "You haven't added anyone yet" shows | Pass | |
| 2 | Add contact | Tap "+ Add contact", enter a name and valid number, save | Contact shows as **Pending**, number masked | Pass | |
| 3 | Empty fields | Save with both boxes empty | "Please enter a name." and "Please enter a mobile number." show | Pass | |
| 4 | Invalid number | Enter `12345` | "Enter a valid Irish mobile number, e.g. 087 123 4567." shows | Pass | |
| 5 | Duplicate number | Enter a number already in the list | "This number is already in your contacts." shows | Pass | |
| 6 | Edit contact | Tap edit, change the name, save | New name shows on the list | Pass | |
| 7 | Edit without changes | Tap edit, change nothing, save | Saves with no duplicate error | Pass | |
| 8 | Cancel remove | Tap trash, then Cancel | Pop-up closes, contact still there | Pass | |
| 9 | Remove contact | Tap trash, then Remove | Contact disappears | Pass | |
| 10 | Remove last contact | Remove every contact | Empty state shows again | Pass | |
| 11 | Saved after refresh | Add or edit a contact, refresh | Changes are still there | Pass | |
| 12 | Removal saved | Remove all contacts, refresh | List is still empty | Pass | |

### Reviewer sign-off

- **Tested by:** David
- **Date:**
- **Device / browser:**
- **Issues found:**

**Not tested yet:** verification (needs the backend). If David tests on a phone, that also checks SecureStore.