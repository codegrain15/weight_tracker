import Constants from 'expo-constants';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

const webClientId =
  (Constants.expoConfig?.extra?.googleWebClientId as string | undefined) ??
  '';

if (!webClientId || webClientId.startsWith('REPLACE_')) {
  console.warn(
    '[firebase/config] googleWebClientId is not set. Update app.json -> expo.extra.googleWebClientId with the Web client ID from Firebase Auth -> Sign-in method -> Google.',
  );
}

let configured = false;
export function configureFirebase() {
  if (configured) return;
  GoogleSignin.configure({
    webClientId,
    offlineAccess: false,
  });
  configured = true;
}

export { auth, firestore, storage };
