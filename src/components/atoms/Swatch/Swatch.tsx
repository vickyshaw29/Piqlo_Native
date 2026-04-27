import React from 'react';
import { View, type ViewStyle } from 'react-native';

import { useTheme } from '@/theme';

import { Pressable } from '../Pressable';
import { buildDisabledStripe, buildSwatchInner, buildSwatchRing } from './Swatch.styles';

export interface SwatchProps {
  color: string;
  selected?: boolean;
  disabled?: boolean;
  size?: number;
  onPress?: () => void;
  accessibilityLabel?: string;
  style?: ViewStyle;
}

export const Swatch = ({
  color,
  selected,
  disabled,
  size = 24,
  onPress,
  accessibilityLabel,
  style,
}: SwatchProps) => {
  const theme = useTheme();
  const ringStyle = buildSwatchRing(theme, size, Boolean(selected));
  const innerStyle = buildSwatchInner(theme, color, size);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[ringStyle, style]}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? 'color swatch'}
      accessibilityState={{ selected, disabled }}
      hitSlop={theme.hitSlop}
    >
      <View style={innerStyle}>{disabled ? <View style={buildDisabledStripe(theme, size)} /> : null}</View>
    </Pressable>
  );
};
