# WeightTracker — Project Instructions

## Documents

- **Design**: [PHASE1_DESIGN.md](PHASE1_DESIGN.md) — authoritative spec for Phase 1
- **Status**: [IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md) — task-level progress

Sync rules per the global Document-Driven Development workflow:
1. Read `IMPLEMENTATION_STATUS.md` at session start.
2. After completing work, update the status row (`Done` / `Partial`) with file paths in Notes.
3. If the design changes, edit `PHASE1_DESIGN.md` first, then reconcile `IMPLEMENTATION_STATUS.md`.

## Stack snapshot

Expo SDK 52 (managed, dev-client) · React Native Paper v5 · React Navigation v7 · Zustand · RHF · `@react-native-firebase/*` · `@react-native-google-signin/google-signin` · `react-native-gifted-charts` · Android-first, iOS later.

## Conventions

- Canonical weight unit in storage is **kg**. All conversion lives in `src/utils/units.ts`. Components never do unit math.
- Firestore docs use server timestamps for `createdAt`/`updatedAt`; the user-chosen `date` is a regular Timestamp.
- Use client-side auto-ids (`db.collection(...).doc().id`) for new entries so offline optimistic writes have stable ids.
- Subscribe with `{ includeMetadataChanges: true }` so we can render pending/cached states.
- Expo Go is **not** usable past Google Sign-In wiring; build via `eas build --profile development --platform android` and run with `npx expo start --dev-client`.
