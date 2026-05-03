import { Icon } from 'react-native-paper';

export const tabIcon =
  (name: string) =>
  ({ color, size }: { color: string; size: number }) => (
    <Icon source={name} color={color} size={size} />
  );
