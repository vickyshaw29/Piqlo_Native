import React from 'react';
import { View } from 'react-native';

import { Badge, Icon, type IconName, Pressable } from '@/components/atoms';
import { useTheme } from '@/theme';
import type { ColorKey, IconSizeKey, IconWeightKey } from '@/theme';

import { buildContainer, buildSizeMap, iconButtonSheet } from './IconButton.styles';

export interface IconButtonProps {
  iconName: IconName;
  onPress?: () => void;
  size?: 'sm' | 'md' | 'lg';
  iconSize?: IconSizeKey;
  weight?: IconWeightKey;
  color?: ColorKey;
  badgeCount?: number;
  badgeDot?: boolean;
  accessibilityLabel: string;
  disabled?: boolean;
}

export const IconButton = ({
  iconName,
  onPress,
  size = 'md',
  iconSize = 'md',
  weight = 'regular',
  color = 'ink',
  badgeCount,
  badgeDot,
  accessibilityLabel,
  disabled,
}: IconButtonProps) => {
  const theme = useTheme();
  const dim = buildSizeMap()[size];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={buildContainer(theme, dim)}
      hitSlop={theme.hitSlop}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      haptic="selection"
    >
      <Icon name={iconName} size={iconSize} weight={weight} color={color} />
      {badgeCount || badgeDot ? (
        <View style={iconButtonSheet.badgeWrap}>
          <Badge count={badgeCount} dot={badgeDot} />
        </View>
      ) : null}
    </Pressable>
  );
};
