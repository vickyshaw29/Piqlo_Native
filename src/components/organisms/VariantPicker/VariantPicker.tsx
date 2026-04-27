import React from 'react';
import { View } from 'react-native';

import { Pressable, Swatch, Text } from '@/components/atoms';
import { SizeChip } from '@/components/molecules';
import { useTheme } from '@/theme';
import type { ProductColor, ProductSize } from '@/types/domain';

import { buildBlockSpacing, variantSheet } from './VariantPicker.styles';

export interface VariantPickerProps {
  colors: ProductColor[];
  sizes: ProductSize[];
  selectedColorId?: string;
  selectedSizeId?: string;
  onColorChange: (colorId: string) => void;
  onSizeChange: (sizeId: string) => void;
  onSizeGuide?: () => void;
}

export const VariantPicker = ({
  colors,
  sizes,
  selectedColorId,
  selectedSizeId,
  onColorChange,
  onSizeChange,
  onSizeGuide,
}: VariantPickerProps) => {
  const theme = useTheme();
  const selectedColor = colors.find((c) => c.id === selectedColorId);

  return (
    <View>
      <View style={variantSheet.block}>
        <View style={variantSheet.rowHeader}>
          <Text variant="eyebrowM" color="inkMuted">
            COLOUR{selectedColor ? `: ${selectedColor.name.toUpperCase()}` : ''}
          </Text>
        </View>
        <View style={[variantSheet.swatchRow, { marginTop: theme.spacing['2'] }]}>
          {colors.map((color) => (
            <Swatch
              key={color.id}
              color={color.hex}
              selected={color.id === selectedColorId}
              onPress={() => onColorChange(color.id)}
              accessibilityLabel={color.name}
            />
          ))}
        </View>
      </View>

      <View style={[variantSheet.block, buildBlockSpacing(theme)]}>
        <View style={variantSheet.rowHeader}>
          <Text variant="eyebrowM" color="inkMuted">
            SIZE
          </Text>
          {onSizeGuide ? (
            <Pressable
              onPress={onSizeGuide}
              hitSlop={theme.hitSlop}
              accessibilityRole="link"
              accessibilityLabel="Open size guide"
              haptic="selection"
            >
              <Text variant="labelS" color="inkMuted" underline>
                SIZE GUIDE
              </Text>
            </Pressable>
          ) : null}
        </View>
        <View style={[variantSheet.sizeRow, { marginTop: theme.spacing['2'] }]}>
          {sizes.map((size) => (
            <SizeChip
              key={size.id}
              label={size.label}
              selected={size.id === selectedSizeId}
              available={size.available}
              onPress={() => onSizeChange(size.id)}
            />
          ))}
        </View>
      </View>
    </View>
  );
};
