import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const stepperSheet = StyleSheet.create({
  btn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  valueWrap: {
    minWidth: 32,
    alignItems: 'center',
  },
});

export const buildContainer = (theme: Theme): ViewStyle => ({
  flexDirection: 'row',
  alignItems: 'center',
  borderWidth: 1,
  borderColor: theme.colors.line,
  alignSelf: 'flex-start',
});
