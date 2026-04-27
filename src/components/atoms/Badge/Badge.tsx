import React from 'react';
import { View, type ViewStyle } from 'react-native';

import { useTheme } from '@/theme';
import type { ColorKey } from '@/theme';

import { badgeSheet, buildBadgeContainer } from './Badge.styles';
import { Text } from '../Text';

export interface BadgeProps {
  count?: number;
  dot?: boolean;
  color?: ColorKey;
  textColor?: ColorKey;
  max?: number;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

export const Badge = ({
  count,
  dot,
  color = 'ink',
  textColor = 'inkInverse',
  max = 99,
  size = 'sm',
  style,
}: BadgeProps) => {
  const theme = useTheme();
  const showCount = !dot && typeof count === 'number' && count > 0;
  const showDot = Boolean(dot);

  if (!showCount && !showDot) {
    return null;
  }

  const display = showCount && typeof count === 'number' ? (count > max ? `${max}+` : String(count)) : '';
  const { container } = buildBadgeContainer(theme, showCount, size, color, showDot);

  return (
    <View style={[container, style]}>
      {showCount ? (
        <Text variant="labelS" color={textColor} style={badgeSheet.text}>
          {display}
        </Text>
      ) : null}
    </View>
  );
};
