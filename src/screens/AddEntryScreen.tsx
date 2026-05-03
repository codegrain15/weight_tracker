import { StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

export default function AddEntryScreen() {
  const nav = useNavigation();
  return (
    <View style={styles.container}>
      <Text variant="titleLarge">Add Entry</Text>
      <Text variant="bodyMedium" style={styles.placeholder}>
        RHF form (weight + date + note) lands in Week 2.
      </Text>
      <Button onPress={() => nav.goBack()}>Close</Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  placeholder: { marginTop: 8, marginBottom: 24, opacity: 0.7 },
});
