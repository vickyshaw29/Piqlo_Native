import React from 'react';
import { TextInput, View } from 'react-native';

import { Icon, Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import { buildAppliedContainer, buildContainer, buildInput, couponSheet } from './CouponField.styles';

export interface CouponFieldProps {
  value: string;
  onChange: (value: string) => void;
  onApply: () => void;
  appliedCode?: string;
  onRemove?: () => void;
  loading?: boolean;
}

export const CouponField = ({
  value,
  onChange,
  onApply,
  appliedCode,
  onRemove,
  loading,
}: CouponFieldProps) => {
  const theme = useTheme();

  if (appliedCode && onRemove) {
    return (
      <View style={buildAppliedContainer(theme)}>
        <View style={couponSheet.row}>
          <Icon name="CheckCircle" size="sm" color="success" weight="fill" />
          <View style={{ width: 8 }} />
          <Text variant="labelM" color="ink">
            {appliedCode}
          </Text>
        </View>
        <Pressable
          onPress={onRemove}
          accessibilityRole="button"
          accessibilityLabel="Remove coupon"
          haptic="selection"
          hitSlop={theme.hitSlop}
        >
          <Text variant="labelS" color="inkMuted">
            REMOVE
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={buildContainer(theme)}>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder="Enter coupon code"
        placeholderTextColor={theme.colors.inkFaint}
        cursorColor={theme.colors.ink}
        selectionColor={theme.colors.ink}
        autoCapitalize="characters"
        autoCorrect={false}
        style={buildInput(theme)}
      />
      <Pressable
        onPress={onApply}
        disabled={!value.trim() || loading}
        accessibilityRole="button"
        accessibilityLabel="Apply coupon"
        haptic="impactLight"
        hitSlop={theme.hitSlop}
      >
        <Text variant="labelM" color={value.trim() ? 'ink' : 'inkFaint'}>
          {loading ? 'APPLYING' : 'APPLY'}
        </Text>
      </Pressable>
    </View>
  );
};
