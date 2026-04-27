import type { ViewStyle } from 'react-native';

import { palette } from './palette';

export const focusRing = {
  width: 2,
  color: palette.black,
  offset: 2,
} as const;

export const getFocusStyle = (color: string = focusRing.color): ViewStyle => ({
  borderWidth: focusRing.width,
  borderColor: color,
});
