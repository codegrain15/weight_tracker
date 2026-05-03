# Phase 1 MVP — WeightTracker (React Native / Expo + Firebase)

> Authoritative technical specification for Phase 1. Mirrors `~/.claude/plans/rippling-frolicking-tome.md`. Update this file first when the design changes; then reflect in `IMPLEMENTATION_STATUS.md`.

## Context

Greenfield React Native weight-tracking app. Phase 1 covers Google sign-in, weight entry CRUD, history, chart, basic profile, offline sync. Target: internal-testing Android build in ~4 weeks.

**User-confirmed decisions:**
- Auth: Google Sign-In only
- Units: Both kg and lbs with user toggle (canonical kg in storage)
- UI: React Native Paper
- Platforms: Android first, iOS later

## Stack

| Concern | Choice | Reasoning |
|---|---|---|
| Framework | Expo SDK 52 (managed) with **dev client** | Required by Google Sign-In native module |
| Auth | Firebase Auth + `@react-native-google-signin/google-signin` v13.x | Most reliable Google ID-token flow on Android |
| Firebase SDK | `@react-native-firebase/*` | Native persistence, FCM-ready, better offline behavior |
| UI | React Native Paper v5 (MD3) | Material Design out of the box |
| State | Zustand | Tiny, no boilerplate |
| Navigation | React Navigation v7 (native-stack + bottom-tabs) | Standard |
| Forms | React Hook Form | Minimal re-renders |
| Charts | `react-native-gifted-charts` | Better DX than chart-kit (poorly maintained) and lighter than victory-native (Skia overhead) |
| Units | Canonical kg in Firestore; conversion only in UI |  |
| Offline | RNFirebase Firestore persistence (default-on Android) |  |

## Folder Structure

```
WeightTracker/
├── App.tsx
├── app.json
├── google-services.json                 # gitignored
├── firestore.rules
├── babel.config.js
└── src/
    ├── navigation/    RootNavigator, AuthStack, AppRoot, AppTabs, types
    ├── screens/       Login, Home, AddEntry, EditEntry, History, Profile
    ├── components/    WeightChart, WeightEntryRow, UnitToggle, EmptyState, SyncBadge
    ├── services/firebase/   config, auth, weightEntries, profile
    ├── store/         authStore, preferencesStore, entriesStore
    ├── hooks/         useAuthListener, useWeightEntries, useProfile
    ├── utils/         units, date, validation
    ├── theme/         paperTheme
    └── types/         weightEntry, profile, units
```

## Firestore Schema

### `users/{uid}` (profile)
| field | type | required | notes |
|---|---|---|---|
| `displayName` | string | yes | seeded from Google |
| `email` | string | yes | seeded from Google |
| `photoURL` | string | no |  |
| `heightCm` | number | no |  |
| `targetWeightKg` | number | no | canonical kg |
| `preferredUnit` | `'kg' \| 'lbs'` | yes (default `'kg'`) |  |
| `createdAt` | server Timestamp | yes |  |
| `updatedAt` | server Timestamp | yes |  |

### `users/{uid}/weightEntries/{entryId}`
| field | type | required | notes |
|---|---|---|---|
| `weightKg` | number | yes | rounded to 2 decimals |
| `date` | Timestamp | yes | user-chosen |
| `note` | string | no | max 500 chars |
| `createdAt` | server Timestamp | yes |  |
| `updatedAt` | server Timestamp | yes |  |

`entryId`: client-side auto-id from `db.collection(...).doc().id` so optimistic offline writes have a stable id. No composite indexes needed in Phase 1.

## Firestore Security Rules

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;

      match /weightEntries/{entryId} {
        allow read: if request.auth != null && request.auth.uid == uid;
        allow create: if request.auth != null && request.auth.uid == uid
          && request.resource.data.weightKg is number
          && request.resource.data.weightKg > 0
          && request.resource.data.weightKg < 1000
          && request.resource.data.date is timestamp;
        allow update: if request.auth != null && request.auth.uid == uid
          && request.resource.data.weightKg is number
          && request.resource.data.weightKg > 0
          && request.resource.data.weightKg < 1000;
        allow delete: if request.auth != null && request.auth.uid == uid;
      }
    }
  }
}
```

## Navigation Graph

```
RootNavigator (switches on authStore.user)
├── AuthStack
│   └── Login
└── AppRoot (native-stack — hosts modals)
    ├── MainTabs (bottom-tabs)
    │   ├── Home          # latest weight + chart + Add FAB
    │   ├── History       # FlatList, long-press delete, tap edit
    │   └── Profile       # name, target, height, unit toggle, sign out
    ├── AddEntry          # modal
    └── EditEntry         # modal, params: { entryId }
```

## Unit Conversion Strategy

Single source of truth: `src/utils/units.ts`.
- **Storage:** always `weightKg`. Never store lbs.
- **Read:** components call `displayWeight(entry.weightKg, unit)`. Components do no math.
- **Write:** form input captured in current unit; on submit `parseWeightInput(text, unit)` returns kg. No round-tripping through lbs.
- **Charts:** receive `kg[]` plus current `unit`; convert at render time.
- **Precision:** kg → 2 decimals stored; lbs → 1 decimal displayed.

## Offline / Sync

RNFirebase Firestore persistence is on by default on Android.
1. **Optimistic writes:** add/update/delete resolve immediately offline; queued by RNFirebase.
2. **Snapshot metadata:** subscribe with `{ includeMetadataChanges: true }`.
   - Per-doc `metadata.hasPendingWrites` → render `SyncBadge` "pending"
   - Snapshot-level `metadata.fromCache` → show "Offline — showing cached data" banner
3. **Per-row UX:** synced (default) / pending (dot) / error (toast + revert).
4. **Connectivity indicator:** derive from `fromCache`; do not pull in NetInfo.
5. **Auth persistence:** RNFirebase persists session automatically; resolve initial auth state before rendering nav.

## Out of Scope for Phase 1

FCM push, photo uploads, dark mode, i18n, biometric lock, streaks, weekly summary emails, Analytics/Crashlytics, Jest, CI beyond EAS submit. Defer to Phase 2+.

## Verification (manual, Android dev-client APK)

| Feature | Steps | Expected |
|---|---|---|
| Google Sign-In | Cold open → tap "Sign in with Google" | New user in Firebase console; AppTabs shown |
| Sign-Out | Profile → Sign Out | LoginScreen; no auto-redirect on relaunch |
| Add Entry | Home → FAB → 72.5 kg → Save | Modal closes; row in History; Home updates |
| Add Entry (offline) | Airplane mode → add entry | Pending badge shows; clears when online |
| Edit / Delete Entry | History → tap / long-press | Reflected in Firestore |
| Unit Toggle | Profile → switch lbs | Re-renders in lbs; persists across relaunch |
| Profile Update | Save name/height/target | Firestore doc updated; chart shows target line |
| Chart | ≥3 entries | Line renders; range filter works |
| Offline boot | Kill app → airplane mode → relaunch | Auth persists; cached list + offline banner |
| Security rules | Foreign-uid write attempt in Rules Playground | Rejected |
