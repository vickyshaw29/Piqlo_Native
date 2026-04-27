import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme, ColorKey, SpacingKey } from '@/theme';

export const buildDivider = (
  theme: Theme,
  direction: 'horizontal' | 'vertical',
  color: ColorKey,
  insetLeft?: SpacingKey,
  insetRight?: SpacingKey,
  marginY?: SpacingKey,
): ViewStyle =>
  direction === 'horizontal'
    ? {
        height: StyleSheet.hairlineWidth,
        backgroundColor: theme.colors[color],
        marginLeft: insetLeft ? theme.spacing[insetLeft] : 0,
        marginRight: insetRight ? theme.spacing[insetRight] : 0,
        marginVertical: marginY ? theme.spacing[marginY] : 0,
      }
    : {
        width: StyleSheet.hairlineWidth,
        alignSelf: 'stretch',
        backgroundColor: theme.colors[color],
      };
