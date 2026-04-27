import React from 'react';
import { View, type ViewStyle } from 'react-native';

import { useTheme } from '@/theme';

import { buildChipContainer, chipSheet } from './Chip.styles';
import { Icon, type IconName } from '../Icon';
import { Pressable } from '../Pressable';
import { Text } from '../Text';

export interface ChipProps {
  label: string;
  selected?: boolean;
  disabled?: boolean;
  onPress?: () => void;
  onRemove?: () => void;
  leadingIcon?: IconName;
  size?: 'sm' | 'md';
  accessibilityLabel?: string;
  style?: ViewStyle;
}

export const Chip = ({
  label,
  selected,
  disabled,
  onPress,
  onRemove,
  leadingIcon,
  size = 'md',
  accessibilityLabel,
  style,
}: ChipProps) => {
  const theme = useTheme();
  const container = buildChipContainer(theme, Boolean(selected), size);
  const labelColor = selected ? 'inkInverse' : 'ink';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[container, style]}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ selected, disabled }}
      hitSlop={theme.hitSlop}
    >
      {leadingIcon ? (
        <View style={chipSheet.iconLeading}>
          <Icon name={leadingIcon} size="xs" color={labelColor} />
        </View>
      ) : null}
      <Text variant={size === 'md' ? 'labelM' : 'labelS'} color={labelColor}>
        {label}
      </Text>
      {onRemove ? (
        <Pressable
          onPress={onRemove}
          haptic="impactLight"
          style={chipSheet.removeWrap}
          hitSlop={theme.hitSlop}
          accessibilityRole="button"
          accessibilityLabel={`Remove ${label}`}
        >
          <Icon name="X" size="xs" color={labelColor} weight="bold" />
        </Pressable>
      ) : null}
    </Pressable>
  );
};
