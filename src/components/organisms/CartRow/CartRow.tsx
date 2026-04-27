import React from 'react';
import { View } from 'react-native';

import { Image, PriceTag, Pressable, Text } from '@/components/atoms';
import { QuantityStepper } from '@/components/molecules';
import { useTheme } from '@/theme';
import type { CartLineItem } from '@/types/domain';

import { buildContainer, cartRowSheet } from './CartRow.styles';

export interface CartRowProps {
  item: CartLineItem;
  onUpdateQty: (quantity: number) => void;
  onMoveToWishlist?: () => void;
  onRemove: () => void;
}

export const CartRow = ({ item, onUpdateQty, onMoveToWishlist, onRemove }: CartRowProps) => {
  const theme = useTheme();
  const color = item.product.colors.find((c) => c.id === item.colorId);
  const size = item.product.sizes.find((s) => s.id === item.sizeId);

  return (
    <View style={buildContainer(theme)}>
      <View style={cartRowSheet.imageWrap}>
        <Image
          source={{ uri: item.product.images[0]?.uri }}
          aspectRatio="product"
          width="100%"
        />
      </View>
      <View style={cartRowSheet.meta}>
        <View style={cartRowSheet.topMeta}>
          <View style={cartRowSheet.metaCol}>
            <Text variant="eyebrowS" color="inkMuted">
              {item.product.designer.name.toUpperCase()}
            </Text>
            <Text variant="bodyM" color="ink" numberOfLines={2}>
              {item.product.title}
            </Text>
            <Text variant="bodyS" color="inkMuted">
              {`${color?.name ?? ''} · ${size?.label ?? ''} · Qty ${item.quantity}`}
            </Text>
          </View>
          <PriceTag amount={item.product.price * item.quantity} currency={item.product.currency} size="sm" />
        </View>
        <View style={cartRowSheet.bottomRow}>
          <QuantityStepper value={item.quantity} onChange={onUpdateQty} min={1} max={9} />
          <View style={cartRowSheet.actionsRow}>
            {onMoveToWishlist ? (
              <Pressable
                onPress={onMoveToWishlist}
                accessibilityRole="button"
                accessibilityLabel="Move to wishlist"
                haptic="selection"
              >
                <Text variant="labelS" color="inkMuted">
                  WISHLIST
                </Text>
              </Pressable>
            ) : null}
            <Pressable
              onPress={onRemove}
              accessibilityRole="button"
              accessibilityLabel="Remove item"
              haptic="impactLight"
            >
              <Text variant="labelS" color="inkMuted">
                REMOVE
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
};
