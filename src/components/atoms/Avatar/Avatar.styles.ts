import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const avatarSheet = StyleSheet.create({
  fill: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
});

export const buildAvatarContainer = (theme: Theme, size: number, ring: boolean): ViewStyle => ({
  width: size,
  height: size,
  borderRadius: size / 2,
  backgroundColor: theme.colors.chipFill,
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden',
  borderWidth: ring ? StyleSheet.hairlineWidth : 0,
  borderColor: theme.colors.lineStrong,
});
