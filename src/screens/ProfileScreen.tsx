import { StyleSheet, View } from 'react-native';
import { Button, Divider, Text } from 'react-native-paper';
import UnitToggle from '../components/UnitToggle';
import { signOut } from '../services/firebase/auth';
import { useAuthStore } from '../store/authStore';

export default function ProfileScreen() {
  const user = useAuthStore((s) => s.user);
  return (
    <View style={styles.container}>
      <Text variant="titleLarge">Profile</Text>
      {user ? (
        <Text variant="bodyMedium" style={styles.email}>
          {user.email}
        </Text>
      ) : null}

      <Divider style={styles.divider} />
      <UnitToggle />
      <Divider style={styles.divider} />

      <Text variant="bodySmall" style={styles.placeholder}>
        Name / height / target weight form lands in Week 3.
      </Text>

      <Button mode="outlined" onPress={signOut} style={styles.signOut}>
        Sign out
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  email: { opacity: 0.7 },
  divider: { marginVertical: 8 },
  placeholder: { opacity: 0.6 },
  signOut: { marginTop: 24 },
});
