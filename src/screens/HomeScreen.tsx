import { StyleSheet, View } from 'react-native';
import { FAB, Text } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AppStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<AppStackParamList>;

export default function HomeScreen() {
  const nav = useNavigation<Nav>();
  return (
    <View style={styles.container}>
      <Text variant="titleLarge">Home</Text>
      <Text variant="bodyMedium" style={styles.placeholder}>
        Latest weight + chart will live here (Week 3).
      </Text>
      <FAB
        icon="plus"
        label="Add weight"
        style={styles.fab}
        onPress={() => nav.navigate('AddEntry')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  placeholder: { marginTop: 8, opacity: 0.7 },
  fab: { position: 'absolute', right: 16, bottom: 16 },
});
