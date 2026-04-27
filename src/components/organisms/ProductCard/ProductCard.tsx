import React, { memo } from 'react';
import { View } from 'react-native';

import { Image, PriceTag, Pressable, Text } from '@/components/atoms';
import { WishlistHeart } from '@/components/molecules';
import { useTheme } from '@/theme';
import type { Product } from '@/types/domain';

import { buildBadge, buildContainer, buildMetaWrap, productCardSheet } from './ProductCard.styles';

export interface ProductCardProps {
  product: Product;
  onPress?: () => void;
  wishlisted?: boolean;
  onWishlist?: () => void;
  showWishlist?: boolean;
}

const ProductCardBase = ({
  product,
  onPress,
  wishlisted,
  onWishlist,
  showWishlist = true,
}: ProductCardProps) => {
  const theme = useTheme();
  const hero = product.images[0];

  return (
    <Pressable
      onPress={onPress}
      style={buildContainer(theme)}
      accessibilityRole="button"
      accessibilityLabel={`${product.designer.name} ${product.title}`}
      haptic="selection"
      pressedScale={theme.motion.scale.pressTight}
    >
      <View style={productCardSheet.imageWrap}>
        <Image source={{ uri: hero?.uri }} aspectRatio="product" />
        {product.isNew ? (
          <View style={buildBadge(theme)}>
            <Text variant="labelS" color="inkInverse">
              NEW
            </Text>
          </View>
        ) : null}
        {showWishlist && onWishlist ? (
          <View style={productCardSheet.heart}>
            <WishlistHeart active={Boolean(wishlisted)} onToggle={onWishlist} size="sm" />
          </View>
        ) : null}
      </View>
      <View style={buildMetaWrap(theme)}>
        <Text variant="eyebrowXS" color="inkMuted" numberOfLines={1}>
          {product.designer.name.toUpperCase()}
        </Text>
        <Text variant="bodyM" color="ink" numberOfLines={2} style={productCardSheet.titleLine}>
          {product.title}
        </Text>
        <View style={productCardSheet.priceLine}>
          <PriceTag
            amount={product.price}
            original={product.originalPrice}
            currency={product.currency}
            size="sm"
          />
        </View>
      </View>
    </Pressable>
  );
};

export const ProductCard = memo(ProductCardBase);
