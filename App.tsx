import 'react-native-gesture-handler';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { configureFirebase } from './src/services/firebase/config';
import { useAuthListener } from './src/hooks/useAuthListener';
import { usePreferencesStore } from './src/store/preferencesStore';
import RootNavigator from './src/navigation/RootNavigator';
import { paperTheme } from './src/theme/paperTheme';

configureFirebase();

export default function App() {
  useAuthListener();
  const hydratePrefs = usePreferencesStore((s) => s.hydrate);
  useEffect(() => {
    hydratePrefs();
  }, [hydratePrefs]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <PaperProvider theme={paperTheme}>
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
          <StatusBar style="auto" />
        </PaperProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
