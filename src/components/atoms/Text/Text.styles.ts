import type { TextStyle } from 'react-native';

import type { Theme, ColorKey, TypographyVariant } from '@/theme';

export const buildTextStyle = (
  theme: Theme,
  variant: TypographyVariant,
  color: ColorKey,
  align?: TextStyle['textAlign'],
  italic?: boolean,
  underline?: boolean,
): TextStyle => ({
  ...theme.type[variant],
  color: theme.colors[color],
  ...(align ? { textAlign: align } : {}),
  ...(italic ? { fontStyle: 'italic' as const } : {}),
  ...(underline ? { textDecorationLine: 'underline' as const } : {}),
});
