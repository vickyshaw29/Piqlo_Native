import { StyleSheet, type ViewStyle } from 'react-native';

import { palette } from './palette';

const transparent: ViewStyle = {
  shadowColor: 'transparent',
  shadowOpacity: 0,
  elevation: 0,
};

const hairline: ViewStyle = {
  borderTopWidth: StyleSheet.hairlineWidth,
  borderTopColor: palette.gray200,
};

const sticky: ViewStyle = {
  shadowColor: palette.trueBlack,
  shadowOffset: { width: 0, height: -2 },
  shadowOpacity: 0.06,
  shadowRadius: 8,
  elevation: 4,
};

const sheet: ViewStyle = {
  shadowColor: palette.trueBlack,
  shadowOffset: { width: 0, height: -4 },
  shadowOpacity: 0.12,
  shadowRadius: 16,
  elevation: 12,
};

const toast: ViewStyle = {
  shadowColor: palette.trueBlack,
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.16,
  shadowRadius: 12,
  elevation: 8,
};

export const shadows = {
  none: transparent,
  hairline,
  sticky,
  sheet,
  toast,
} as const;

export type Shadow = typeof shadows;
export type ShadowKey = keyof Shadow;

export const elevation = {
  base: 0,
  raised: 2,
  sticky: 4,
  toast: 8,
  sheet: 12,
  modal: 16,
} as const;

export type Elevation = typeof elevation;
