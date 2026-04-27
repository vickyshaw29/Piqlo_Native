import React from 'react';
import { ScrollView } from 'react-native';

import { Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import { categoryRailSheet } from './CategoryRail.styles';

export interface CategoryRailItem {
  id: string;
  label: string;
  highlight?: boolean;
}

export interface CategoryRailProps {
  items: CategoryRailItem[];
  selectedId?: string;
  onSelect?: (id: string) => void;
}

export const CategoryRail = ({
  items,
  selectedId,
  onSelect,
}: CategoryRailProps) => {
  const theme = useTheme();
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={categoryRailSheet.scroll}
    >
      {items.map((item) => {
        const isSelected = selectedId === item.id;
        const bg = isSelected
          ? theme.colors.chipFillStrong
          : item.highlight
            ? 'transparent'
            : theme.colors.chipFill;
        const labelColor = isSelected
          ? 'inkInverse'
          : item.highlight
            ? 'sale'
            : 'ink';
        return (
          <Pressable
            key={item.id}
            onPress={() => onSelect?.(item.id)}
            style={[categoryRailSheet.chip, { backgroundColor: bg }]}
            accessibilityRole="button"
            accessibilityLabel={item.label}
            accessibilityState={{ selected: isSelected }}
            haptic="selection"
            pressedScale={theme.motion.scale.pressTight}
          >
            <Text variant="labelM" color={labelColor}>
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
};
