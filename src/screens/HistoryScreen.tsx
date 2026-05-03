import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

export default function HistoryScreen() {
  return (
    <View style={styles.container}>
      <Text variant="titleLarge">History</Text>
      <Text variant="bodyMedium" style={styles.placeholder}>
        Entry list with edit/delete (Week 2).
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  placeholder: { marginTop: 8, opacity: 0.7 },
});
