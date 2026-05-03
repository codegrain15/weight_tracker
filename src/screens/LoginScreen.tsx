import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Text, useTheme } from 'react-native-paper';
import { signInWithGoogle } from '../services/firebase/auth';

export default function LoginScreen() {
  const theme = useTheme();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSignIn = async () => {
    setError(null);
    setBusy(true);
    try {
      await signInWithGoogle();
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Sign in failed';
      setError(msg);
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text variant="displaySmall" style={styles.title}>
        WeightTracker
      </Text>
      <Text variant="bodyMedium" style={styles.subtitle}>
        Track your weight, hit your goals.
      </Text>
      <Button
        mode="contained"
        onPress={onSignIn}
        loading={busy}
        disabled={busy}
        icon="google"
        style={styles.button}
      >
        Sign in with Google
      </Button>
      {error ? (
        <Text style={[styles.error, { color: theme.colors.error }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: { marginBottom: 8, fontWeight: '600' },
  subtitle: { marginBottom: 32, opacity: 0.7 },
  button: { width: '100%' },
  error: { marginTop: 16, textAlign: 'center' },
});
