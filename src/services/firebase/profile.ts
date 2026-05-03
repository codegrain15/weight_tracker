import { auth, firestore } from './config';
import type { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';
import type {
  Profile,
  ProfileDoc,
  ProfileInput,
} from '../../types/profile';

const userRef = (uid: string) => firestore().collection('users').doc(uid);

function docToProfile(uid: string, data: ProfileDoc): Profile {
  return {
    uid,
    displayName: data.displayName,
    email: data.email,
    photoURL: data.photoURL,
    heightCm: data.heightCm,
    targetWeightKg: data.targetWeightKg,
    preferredUnit: data.preferredUnit ?? 'kg',
    createdAt: data.createdAt?.toDate() ?? new Date(),
    updatedAt: data.updatedAt?.toDate() ?? new Date(),
  };
}

export async function ensureProfile(uid: string): Promise<Profile> {
  const ref = userRef(uid);
  const snap = await ref.get();
  if (snap.exists()) {
    return docToProfile(uid, snap.data() as ProfileDoc);
  }
  const user = auth().currentUser;
  const now = firestore.FieldValue.serverTimestamp();
  const seed: Record<string, unknown> = {
    displayName: user?.displayName ?? '',
    email: user?.email ?? '',
    preferredUnit: 'kg',
    createdAt: now,
    updatedAt: now,
  };
  if (user?.photoURL) seed.photoURL = user.photoURL;
  await ref.set(seed);
  const fresh = await ref.get();
  return docToProfile(uid, fresh.data() as ProfileDoc);
}

export async function updateProfile(
  uid: string,
  input: ProfileInput,
): Promise<void> {
  const payload: Record<string, unknown> = {
    updatedAt: firestore.FieldValue.serverTimestamp(),
  };
  if (input.displayName !== undefined) payload.displayName = input.displayName;
  if (input.preferredUnit !== undefined)
    payload.preferredUnit = input.preferredUnit;
  payload.heightCm =
    input.heightCm === undefined
      ? firestore.FieldValue.delete()
      : input.heightCm;
  payload.targetWeightKg =
    input.targetWeightKg === undefined
      ? firestore.FieldValue.delete()
      : input.targetWeightKg;
  await userRef(uid).set(payload, { merge: true });
}

export function subscribeProfile(
  uid: string,
  cb: (profile: Profile | null) => void,
  onError?: (err: Error) => void,
): () => void {
  return userRef(uid).onSnapshot(
    (snap: FirebaseFirestoreTypes.DocumentSnapshot) => {
      if (!snap.exists()) {
        cb(null);
        return;
      }
      cb(docToProfile(uid, snap.data() as ProfileDoc));
    },
    onError,
  );
}
