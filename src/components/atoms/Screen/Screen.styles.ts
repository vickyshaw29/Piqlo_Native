import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const screenStyles = StyleSheet.create({
  flex: {
    flex: 1,
  },
});

export const buildContainer = (theme: Theme, padded: boolean): ViewStyle => ({
  paddingHorizontal: padded ? theme.layout.screenPaddingH : 0,
  paddingTop: padded ? theme.layout.screenPaddingTop : 0,
  paddingBottom: padded ? theme.layout.screenPaddingBottom : 0,
});
