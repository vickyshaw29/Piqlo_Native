import React from 'react';
import { View } from 'react-native';

import { Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';
import type { Address } from '@/types/domain';

import { addressSheet, buildBadge, buildContainer } from './AddressCard.styles';

export interface AddressCardProps {
  address: Address;
  selected?: boolean;
  onSelect?: () => void;
  onEdit?: () => void;
  onRemove?: () => void;
  onSetDefault?: () => void;
}

export const AddressCard = ({
  address,
  selected,
  onSelect,
  onEdit,
  onRemove,
  onSetDefault,
}: AddressCardProps) => {
  const theme = useTheme();

  const inner = (
    <>
      <View style={addressSheet.topRow}>
        <Text variant="labelM" color="ink">
          {address.name}
        </Text>
        {address.isDefault ? (
          <View style={buildBadge(theme)}>
            <Text variant="labelS" color="inkInverse">
              DEFAULT
            </Text>
          </View>
        ) : null}
      </View>
      <View style={addressSheet.body}>
        <Text variant="bodyM" color="inkMuted">
          {address.line1}
        </Text>
        {address.line2 ? (
          <Text variant="bodyM" color="inkMuted">
            {address.line2}
          </Text>
        ) : null}
        <Text variant="bodyM" color="inkMuted">
          {`${address.city}, ${address.state} ${address.pincode}`}
        </Text>
        <Text variant="bodyS" color="inkFaint">
          {address.phone}
        </Text>
      </View>
      <View style={addressSheet.actionsRow}>
        {onEdit ? (
          <Pressable onPress={onEdit} hitSlop={theme.hitSlop} haptic="selection" accessibilityRole="button" accessibilityLabel="Edit address">
            <Text variant="labelS" color="inkMuted">
              EDIT
            </Text>
          </Pressable>
        ) : null}
        {onRemove ? (
          <Pressable onPress={onRemove} hitSlop={theme.hitSlop} haptic="impactLight" accessibilityRole="button" accessibilityLabel="Remove address">
            <Text variant="labelS" color="inkMuted">
              REMOVE
            </Text>
          </Pressable>
        ) : null}
        {onSetDefault && !address.isDefault ? (
          <Pressable onPress={onSetDefault} hitSlop={theme.hitSlop} haptic="selection" accessibilityRole="button" accessibilityLabel="Set as default">
            <Text variant="labelS" color="inkMuted">
              SET DEFAULT
            </Text>
          </Pressable>
        ) : null}
      </View>
    </>
  );

  if (onSelect) {
    return (
      <Pressable
        onPress={onSelect}
        style={buildContainer(theme, Boolean(selected))}
        accessibilityRole="radio"
        accessibilityLabel={`Address ${address.name}`}
        accessibilityState={{ selected }}
        haptic="selection"
      >
        {inner}
      </Pressable>
    );
  }

  return <View style={buildContainer(theme, Boolean(selected))}>{inner}</View>;
};
