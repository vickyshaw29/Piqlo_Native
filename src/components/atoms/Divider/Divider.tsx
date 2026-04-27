import React from 'react';
import { View, type ViewStyle } from 'react-native';

import { useTheme } from '@/theme';
import type { ColorKey, SpacingKey } from '@/theme';

import { buildDivider } from './Divider.styles';

export interface DividerProps {
  direction?: 'horizontal' | 'vertical';
  color?: ColorKey;
  insetLeft?: SpacingKey;
  insetRight?: SpacingKey;
  marginY?: SpacingKey;
  style?: ViewStyle;
}

export const Divider = ({
  direction = 'horizontal',
  color = 'line',
  insetLeft,
  insetRight,
  marginY,
  style,
}: DividerProps) => {
  const theme = useTheme();
  const composed = buildDivider(theme, direction, color, insetLeft, insetRight, marginY);
  return <View style={[composed, style]} />;
};
