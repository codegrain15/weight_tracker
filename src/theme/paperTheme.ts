import { MD3LightTheme } from 'react-native-paper';

export const paperTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#4F6BED',
    secondary: '#5A8E66',
  },
};

export type AppTheme = typeof paperTheme;
