import React, { useMemo } from 'react';
import { View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';

import { Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';
import type { Product } from '@/types/domain';

import { buildPLPStyles } from './PLP.styles';

export interface PLPCellProps {
  product: Product;
  width: number;
  onPress: () => void;
}

export const PLPCell = ({ product, width, onPress }: PLPCellProps) => {
  const theme = useTheme();
  const styles = useMemo(() => buildPLPStyles(theme), [theme]);
  const onSale = Boolean(product.originalPrice);
  const cellStyle = useMemo(() => ({ width }), [width]);

  return (
    <Pressable
      onPress={onPress}
      style={cellStyle}
      accessibilityRole="button"
      accessibilityLabel={`${product.designer.name} ${product.title}`}
      haptic="impactLight"
      pressedScale={theme.motion.scale.press}
    >
      <View style={styles.cellImage}>
        <FastImage
          source={{ uri: product.images[0]?.uri }}
          style={styles.cellImageInner}
          resizeMode={FastImage.resizeMode.cover}
        />
      </View>
      <Text variant="eyebrowXS" color="inkMuted" style={styles.cellMeta} numberOfLines={1}>
        {product.designer.name}
      </Text>
      <Text variant="headingS" color="ink" style={styles.cellTitle} numberOfLines={2}>
        {product.title}
      </Text>
      <View style={styles.cellPriceRow}>
        {onSale ? (
          <>
            <Text variant="priceSale" color="sale">
              {`₹${product.price.toLocaleString('en-IN')}`}
            </Text>
            <Text variant="priceStrike" color="saleStrike">
              {`₹${product.originalPrice?.toLocaleString('en-IN')}`}
            </Text>
          </>
        ) : (
          <Text variant="priceM" color="ink">
            {`₹${product.price.toLocaleString('en-IN')}`}
          </Text>
        )}
      </View>
    </Pressable>
  );
};
