# Implementation Status — WeightTracker Phase 1

Tracks task-level progress against [PHASE1_DESIGN.md](PHASE1_DESIGN.md).

## Tasks

| # | Task | Status | Notes |
|---|------|--------|-------|
| **1.0** | **Project Setup (Week 1)** | | |
| 1.1 | Create Expo TS app | Done | Expo SDK 54 (newer than the SDK 52 originally planned); React 19.1, RN 0.81 |
| 1.2 | Add expo-dev-client | Done | `expo-dev-client` ~6.0 installed |
| 1.3 | Install runtime dependencies | Done | RN Paper, navigation, RNFirebase v24, Google Signin v16, Zustand 5, RHF, gifted-charts, date-fns, AsyncStorage, expo-build-properties, expo-constants, datetimepicker |
| 1.4 | Install dev dependencies | Done | prettier, eslint, eslint-config-expo |
| 1.5 | Create Firebase project + Android app + SHA-1 + google-services.json | Done | Firebase project `weighttracker-21d53`; both debug + EAS-build SHA-1s registered; Web Client ID `202544187617-nqk7s5vf1...` plugged into [app.json](app.json) `expo.extra.googleWebClientId`; google-services.json uploaded as EAS secret env var `GOOGLE_SERVICES_JSON` |
| 1.6 | Enable Google Auth provider; create Firestore + Storage | Done | User confirmed |
| 1.7 | Configure `app.json` (package, googleServicesFile, plugins, minSdk 24) | Done | [app.json](app.json) uses `$GOOGLE_SERVICES_JSON` env var so the file isn't committed to git |
| 1.8 | First dev-client EAS build + install on device | In Progress | Build queued: https://expo.dev/accounts/pramoth62/projects/WeightTracker/builds/904e2c38-4590-42f3-bd47-48b230e6d7c9. EAS keystore SHA-1 `c0:84:c6:a9:1d:4c:98:b5:1f:fa:93:ec:50:0b:8e:d2:03:ca:d7:79` registered with Firebase. [eas.json](eas.json) defines development/preview/production profiles. |
| 1.9 | `services/firebase/config.ts` + theme + provider tree in `App.tsx` | Done | [src/services/firebase/config.ts](src/services/firebase/config.ts), [src/theme/paperTheme.ts](src/theme/paperTheme.ts), [App.tsx](App.tsx) |
| 1.10 | `auth.ts`, `authStore`, `useAuthListener`, `LoginScreen` | Done | [src/services/firebase/auth.ts](src/services/firebase/auth.ts), [src/store/authStore.ts](src/store/authStore.ts), [src/hooks/useAuthListener.ts](src/hooks/useAuthListener.ts), [src/screens/LoginScreen.tsx](src/screens/LoginScreen.tsx) |
| 1.11 | AppTabs scaffolding (3 placeholder screens) + nav types | Done | [src/navigation/](src/navigation/), placeholder Home/History/Profile screens |
| 1.12 | `preferencesStore` (AsyncStorage), `units.ts`, `UnitToggle` on Profile | Done | [src/store/preferencesStore.ts](src/store/preferencesStore.ts), [src/utils/units.ts](src/utils/units.ts), [src/components/UnitToggle.tsx](src/components/UnitToggle.tsx) |
| **2.0** | **Data CRUD (Week 2)** | | |
| 2.1 | `types/weightEntry.ts`, `weightEntries.ts` service | Done (early) | [src/types/weightEntry.ts](src/types/weightEntry.ts), [src/services/firebase/weightEntries.ts](src/services/firebase/weightEntries.ts) — addEntry/updateEntry/deleteEntry/subscribeEntries |
| 2.2 | Deploy Firestore rules | Not Started | [firestore.rules](firestore.rules) authored; deploy via `firebase deploy --only firestore:rules` once Firebase CLI is set up |
| 2.3 | `entriesStore` + `useWeightEntries`; `HistoryScreen` FlatList | Partial | Store + hook done ([src/store/entriesStore.ts](src/store/entriesStore.ts), [src/hooks/useWeightEntries.ts](src/hooks/useWeightEntries.ts)); FlatList still pending |
| 2.4 | `AddEntryScreen` modal with RHF; wire `addEntry` | Not Started | Placeholder screen exists |
| 2.5 | `EditEntryScreen` (reuse form); delete with Paper Dialog confirm | Not Started | Placeholder screen exists |
| 2.6 | `validation.ts` integrated; error handling; empty states | Partial | [src/utils/validation.ts](src/utils/validation.ts) authored; not wired into forms yet |
| **3.0** | **Home, Chart, Profile, Offline (Week 3)** | | |
| 3.1 | `HomeScreen` latest-weight card + 7-day delta | Not Started | Placeholder |
| 3.2 | `WeightChart` with gifted-charts + 30/90/All filter | Not Started |  |
| 3.3 | `profile.ts`, `useProfile`, `ProfileScreen` form + Sign Out | Partial | Service + hook done ([src/services/firebase/profile.ts](src/services/firebase/profile.ts), [src/hooks/useProfile.ts](src/hooks/useProfile.ts)); ProfileScreen has Sign Out + UnitToggle, form pending |
| 3.4 | Target-weight reference line in `WeightChart` | Not Started |  |
| 3.5 | Offline UX: `SyncBadge`, cache banner, airplane-mode pass | Not Started |  |
| **4.0** | **Hardening + Release (Week 4)** | | |
| 4.1 | Edge cases (future date blocked, range checks, error snackbars) | Not Started |  |
| 4.2 | E2E pass on freshly installed APK | Not Started |  |
| 4.3 | Release SHA-1 registered with Firebase; production AAB | Not Started |  |
| 4.4 | Upload to Play Console internal testing | Not Started |  |
| 4.5 | README with run instructions | Not Started |  |

## Summary

| Area | Done | Partial | Not Started | Total |
|------|------|---------|-------------|-------|
| Week 1 — Setup | 11 | 1 (build in progress) | 0 | 12 |
| Week 2 — CRUD | 1 | 2 | 3 | 6 |
| Week 3 — UX | 0 | 1 | 4 | 5 |
| Week 4 — Release | 0 | 0 | 5 | 5 |
| **Total** | **12** | **4** | **12** | **28** |

## In Progress

- **EAS dev-client build #1** queued at https://expo.dev/accounts/pramoth62/projects/WeightTracker/builds/904e2c38-4590-42f3-bd47-48b230e6d7c9. After it finishes, install the APK on an Android device and verify Google Sign-In works end-to-end before starting Week 2.
