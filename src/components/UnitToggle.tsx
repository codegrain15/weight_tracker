import { StyleSheet, View } from 'react-native';
import { SegmentedButtons, Text } from 'react-native-paper';
import { usePreferencesStore } from '../store/preferencesStore';
import type { WeightUnit } from '../types/units';

export default function UnitToggle() {
  const unit = usePreferencesStore((s) => s.unit);
  const setUnit = usePreferencesStore((s) => s.setUnit);

  return (
    <View style={styles.row}>
      <Text variant="labelLarge" style={styles.label}>
        Units
      </Text>
      <SegmentedButtons
        value={unit}
        onValueChange={(v) => setUnit(v as WeightUnit)}
        buttons={[
          { value: 'kg', label: 'kg' },
          { value: 'lbs', label: 'lbs' },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { gap: 8 },
  label: { opacity: 0.7 },
});
