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