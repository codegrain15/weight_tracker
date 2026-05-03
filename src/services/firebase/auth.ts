import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import { auth } from './config';
import type { FirebaseAuthTypes } from '@react-native-firebase/auth';

export async function signInWithGoogle(): Promise<FirebaseAuthTypes.UserCredential> {
  await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
  const result = await GoogleSignin.signIn();
  // RN Google Signin v13+ wraps the response in { type, data }
  // Older v12 returned the user payload directly. Normalize both.
  const idToken =
    // @ts-ignore - v13 shape
    result?.data?.idToken ?? (result as { idToken?: string }).idToken ?? null;

  if (!idToken) {
    throw new Error('Google Sign-In returned no idToken. Verify SHA-1 + Web Client ID.');
  }

  const credential = auth.GoogleAuthProvider.credential(idToken);
  return auth().signInWithCredential(credential);
}

export async function signOut(): Promise<void> {
  try {
    await GoogleSignin.signOut();
  } catch {
    // ignore — sign out from Google is best effort
  }
  await auth().signOut();
}

export function onAuthStateChanged(
  cb: (user: FirebaseAuthTypes.User | null) => void,
): () => void {
  return auth().onAuthStateChanged(cb);
}

export { statusCodes as googleStatusCodes };
