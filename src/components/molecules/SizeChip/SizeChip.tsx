import React from 'react';

import { Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import { buildContainer, buildLabel } from './SizeChip.styles';

export interface SizeChipProps {
  label: string;
  selected?: boolean;
  available?: boolean;
  onPress?: () => void;
}

export const SizeChip = ({ label, selected, available = true, onPress }: SizeChipProps) => {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      disabled={!available}
      style={buildContainer(theme, Boolean(selected), available)}
      accessibilityRole="button"
      accessibilityLabel={`Size ${label}${available ? '' : ' (sold out)'}`}
      accessibilityState={{ selected, disabled: !available }}
      haptic="selection"
    >
      <Text variant="labelM" style={buildLabel(theme, Boolean(selected), available)}>
        {label}
      </Text>
    </Pressable>
  );
};
