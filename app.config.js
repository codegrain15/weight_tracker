const PACKAGE_ID = 'com.spk.weighttracker';
const WEB_CLIENT_ID =
  '202544187617-nqk7s5vf1dadl729f7khigbqb67pk1sh.apps.googleusercontent.com';
const EAS_PROJECT_ID = '49e97643-dc25-451b-9fb3-ae32560f4a43';

// On EAS Build the file env var is materialized to a path; locally we fall
// back to the project-root file if present.
const googleServicesFile =
  process.env.GOOGLE_SERVICES_JSON ?? './google-services.json';

module.exports = () => ({
  expo: {
    name: 'WeightTracker',
    slug: 'WeightTracker',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'light',
    newArchEnabled: true,
    splash: {
      image: './assets/splash-icon.png',
      resizeMode: 'contain',
      backgroundColor: '#ffffff',
    },
    ios: {
      supportsTablet: true,
      bundleIdentifier: PACKAGE_ID,
    },
    android: {
      package: PACKAGE_ID,
      googleServicesFile,
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#ffffff',
      },
      edgeToEdgeEnabled: true,
      predictiveBackGestureEnabled: false,
    },
    web: { favicon: './assets/favicon.png' },
    plugins: [
      '@react-native-firebase/app',
      '@react-native-firebase/auth',
      [
        'expo-build-properties',
        {
          android: { minSdkVersion: 24 },
          ios: { useFrameworks: 'static' },
        },
      ],
      '@react-native-google-signin/google-signin',
      '@react-native-community/datetimepicker',
    ],
    extra: {
      googleWebClientId: WEB_CLIENT_ID,
      eas: { projectId: EAS_PROJECT_ID },
    },
    owner: 'pramoth62',
  },
});
