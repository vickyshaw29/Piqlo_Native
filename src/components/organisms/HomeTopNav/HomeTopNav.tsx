import React from 'react';
import { View } from 'react-native';

import { Icon, Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import { homeTopNavSheet } from './HomeTopNav.styles';

export interface HomeTopNavProps {
  department?: string;
  bagCount?: number;
  onDepartment?: () => void;
  onBag?: () => void;
}

export const HomeTopNav = ({
  department = 'EDIT',
  bagCount = 0,
  onDepartment,
  onBag,
}: HomeTopNavProps) => {
  const theme = useTheme();
  const bagLabel = `BAG (${bagCount})`;

  return (
    <View
      style={[
        homeTopNavSheet.wrap,
        { borderBottomColor: theme.colors.line },
      ]}
    >
      <Pressable
        onPress={onDepartment}
        hitSlop={theme.hitSlop}
        accessibilityRole="button"
        accessibilityLabel={`Department: ${department}`}
        haptic="selection"
        style={homeTopNavSheet.side}
      >
        <Text variant="eyebrowM" color="ink">
          {department}
        </Text>
        <View style={homeTopNavSheet.caret}>
          <Icon name="CaretDown" size="xs" color="ink" weight="bold" />
        </View>
      </Pressable>
      <Text style={[homeTopNavSheet.wordmark, { color: theme.colors.ink }]}>
        PIQLO
      </Text>
      <Pressable
        onPress={onBag}
        hitSlop={theme.hitSlop}
        accessibilityRole="button"
        accessibilityLabel={`Bag, ${bagCount} items`}
        haptic="selection"
        style={homeTopNavSheet.rightSide}
      >
        <Text variant="eyebrowM" color="ink">
          {bagLabel}
        </Text>
      </Pressable>
    </View>
  );
};
