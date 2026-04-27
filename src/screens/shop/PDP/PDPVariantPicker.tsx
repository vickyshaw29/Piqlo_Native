import React from 'react';
import { View } from 'react-native';

import { Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';
import type { ProductColor, ProductSize } from '@/types/domain';

import { pdpSheet } from './PDP.styles';

interface PDPVariantPickerProps {
  colors: ProductColor[];
  sizes: ProductSize[];
  selectedColor?: string;
  selectedSize: string | null;
  onSelectColor: (id: string) => void;
  onSelectSize: (id: string) => void;
  onOpenSizeGuide: () => void;
}

export const PDPVariantPicker = ({
  colors,
  sizes,
  selectedColor,
  selectedSize,
  onSelectColor,
  onSelectSize,
  onOpenSizeGuide,
}: PDPVariantPickerProps) => {
  const theme = useTheme();
  const activeColor = colors.find((c) => c.id === selectedColor) ?? colors[0];

  return (
    <>
      <View style={pdpSheet.optionRow}>
        <Text variant="bodyM" color="ink">
          {`Colour: ${activeColor?.name ?? '-'}`}
        </Text>
        <View style={pdpSheet.swatchRow}>
          {colors.map((c) => {
            const isSelected = c.id === selectedColor;
            return (
              <Pressable
                key={c.id}
                onPress={() => onSelectColor(c.id)}
                style={[
                  isSelected ? pdpSheet.swatchSelected : pdpSheet.swatch,
                  {
                    backgroundColor: c.hex,
                    borderColor: isSelected ? theme.colors.ink : theme.colors.line,
                  },
                ]}
                accessibilityRole="radio"
                accessibilityLabel={c.name}
                accessibilityState={{ selected: isSelected }}
                haptic="selection"
              />
            );
          })}
        </View>
      </View>
      <View style={pdpSheet.optionRow}>
        <Text variant="bodyM" color="ink">
          Size
        </Text>
        <Pressable
          onPress={onOpenSizeGuide}
          hitSlop={theme.hitSlop}
          accessibilityRole="link"
          accessibilityLabel="Size guide"
          haptic="selection"
        >
          <Text variant="linkS" color="inkMuted" underline>
            Size guide
          </Text>
        </Pressable>
      </View>
      <View style={pdpSheet.sizeGrid}>
        {sizes.map((s) => {
          const isSelected = s.id === selectedSize;
          const disabled = !s.available;
          return (
            <Pressable
              key={s.id}
              onPress={() => (disabled ? undefined : onSelectSize(s.id))}
              disabled={disabled}
              style={[
                pdpSheet.sizeChip,
                disabled ? pdpSheet.sizeChipDisabled : null,
                {
                  backgroundColor: isSelected ? theme.colors.chipFillStrong : theme.colors.chipFill,
                },
              ]}
              accessibilityRole="radio"
              accessibilityLabel={`Size ${s.label}`}
              accessibilityState={{ selected: isSelected, disabled }}
              haptic="selection"
              pressedScale={theme.motion.scale.pressTight}
            >
              <Text variant="labelM" color={isSelected ? 'inkInverse' : 'ink'}>
                {s.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </>
  );
};
