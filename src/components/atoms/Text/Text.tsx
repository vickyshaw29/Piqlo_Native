import React from 'react';
import { Text as RNText, type TextProps as RNTextProps, type TextStyle } from 'react-native';

import { useTheme } from '@/theme';
import type { ColorKey, TypographyVariant } from '@/theme';

import { buildTextStyle } from './Text.styles';

export interface TextProps extends Omit<RNTextProps, 'style'> {
  variant?: TypographyVariant;
  color?: ColorKey;
  align?: TextStyle['textAlign'];
  italic?: boolean;
  underline?: boolean;
  style?: TextStyle | TextStyle[];
  children?: React.ReactNode;
}

export const Text = ({
  variant = 'bodyM',
  color = 'ink',
  align,
  italic,
  underline,
  style,
  children,
  ...rest
}: TextProps) => {
  const theme = useTheme();
  const composed = buildTextStyle(theme, variant, color, align, italic, underline);

  return (
    <RNText {...rest} style={[composed, style]}>
      {children}
    </RNText>
  );
};
