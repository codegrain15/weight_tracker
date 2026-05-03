import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { useTheme } from 'react-native-paper';
import { useAuthStore } from '../store/authStore';
import AuthStack from './AuthStack';
import AppRoot from './AppRoot';

export default function RootNavigator() {
  const status = useAuthStore((s) => s.status);
  const theme = useTheme();

  if (status === 'loading') {
    return (
      <View style={[styles.loading, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return status === 'signedIn' ? <AppRoot /> : <AuthStack />;
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
