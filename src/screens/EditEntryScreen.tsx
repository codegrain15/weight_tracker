import { StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { AppStackParamList } from '../navigation/types';

export default function EditEntryScreen() {
  const nav = useNavigation();
  const route = useRoute<RouteProp<AppStackParamList, 'EditEntry'>>();
  return (
    <View style={styles.container}>
      <Text variant="titleLarge">Edit Entry</Text>
      <Text variant="bodyMedium" style={styles.placeholder}>
        Entry id: {route.params.entryId}
      </Text>
      <Button onPress={() => nav.goBack()}>Close</Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  placeholder: { marginTop: 8, marginBottom: 24, opacity: 0.7 },
});
