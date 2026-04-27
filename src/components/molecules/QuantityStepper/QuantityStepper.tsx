import React from 'react';
import { View } from 'react-native';

import { Icon, Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import { buildContainer, stepperSheet } from './QuantityStepper.styles';

export interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  loading?: boolean;
}

export const QuantityStepper = ({
  value,
  min = 1,
  max = 10,
  onChange,
  loading,
}: QuantityStepperProps) => {
  const theme = useTheme();
  const canDecrement = value > min && !loading;
  const canIncrement = value < max && !loading;

  return (
    <View style={buildContainer(theme)}>
      <Pressable
        onPress={() => onChange(value - 1)}
        disabled={!canDecrement}
        style={stepperSheet.btn}
        hitSlop={theme.hitSlop}
        accessibilityRole="button"
        accessibilityLabel="Decrease quantity"
        haptic="impactLight"
      >
        <Icon name="Minus" size="sm" color={canDecrement ? 'ink' : 'inkFaint'} weight="bold" />
      </Pressable>
      <View style={stepperSheet.valueWrap}>
        <Text variant="labelM" color="ink">
          {value}
        </Text>
      </View>
      <Pressable
        onPress={() => onChange(value + 1)}
        disabled={!canIncrement}
        style={stepperSheet.btn}
        hitSlop={theme.hitSlop}
        accessibilityRole="button"
        accessibilityLabel="Increase quantity"
        haptic="impactLight"
      >
        <Icon name="Plus" size="sm" color={canIncrement ? 'ink' : 'inkFaint'} weight="bold" />
      </Pressable>
    </View>
  );
};
