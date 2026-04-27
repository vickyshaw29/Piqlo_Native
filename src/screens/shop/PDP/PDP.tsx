import React, { useMemo, useState } from 'react';
import { ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Icon, Pressable, Text } from '@/components/atoms';
import { Button } from '@/components/molecules';
import { mockProducts } from '@/mock';
import { useCartStore, useProfileStore, useWishlistStore } from '@/store';
import { useTheme } from '@/theme';
import type { SearchStackParamList } from '@/types/navigation';

import { pdpSheet } from './PDP.styles';
import { PDPAccordion } from './PDPAccordion';
import { PDPVariantPicker } from './PDPVariantPicker';

type Props = NativeStackScreenProps<SearchStackParamList, 'PDP'>;

const ACCORDIONS = [
  {
    key: 'description',
    label: 'DESCRIPTION',
    body: 'Cut from heavyweight cotton twill, lightly relaxed through the body, finished by hand. Made in India.',
  },
  {
    key: 'details',
    label: 'DETAILS',
    body: '100% cotton. Box-cut silhouette. Pearl buttons. Tonal stitch.',
  },
  {
    key: 'care',
    label: 'CARE',
    body: 'Machine wash cold, hang dry, warm iron if needed. Reshape while damp.',
  },
  {
    key: 'returns',
    label: 'RETURNS',
    body: 'Free shipping above ₹2,500. 14-day no-question returns. Sale items are final.',
  },
  {
    key: 'find-store',
    label: 'FIND IN STORE',
    body: 'Available at Piqlo Atelier Bandra and Indiranagar. Tap to check live stock.',
  },
];

export const PDP = ({ navigation, route }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const product = useMemo(
    () =>
      mockProducts.find((p) => p.id === route.params.productId) ??
      mockProducts[0],
    [route.params.productId],
  );

  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.id);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [openAccordion, setOpenAccordion] = useState<string | null>(
    'description',
  );

  const wishlisted = useWishlistStore((s) => s.has(product.id));
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const addToCart = useCartStore((s) => s.add);
  const itemCount = useCartStore((s) => s.itemCount());
  const recommendedSize = useProfileStore((s) => s.sizes.top);

  const onSale = Boolean(product.originalPrice);
  const heroImageUri =
    product.images[activeImage]?.uri ?? product.images[0]?.uri;
  const sizes = product.sizes;

  const handleAddToBag = () => {
    if (!selectedSize) return;
    addToCart(product, selectedSize, selectedColor ?? '');
  };

  return (
    <View style={[pdpSheet.flex, { backgroundColor: theme.colors.canvas }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={{ paddingTop: insets.top }}>
        <View
          style={[
            pdpSheet.topNav,
            { borderBottomColor: theme.colors.line },
          ]}
        >
          <View style={pdpSheet.side}>
            <Pressable
              onPress={() => navigation.goBack()}
              hitSlop={theme.hitSlop}
              accessibilityRole="button"
              accessibilityLabel="Go back"
            >
              <Text variant="eyebrowM" color="ink">
                BACK
              </Text>
            </Pressable>
          </View>
          <Text variant="eyebrowM" color="ink" numberOfLines={1}>
            {product.designer.name.toUpperCase()}
          </Text>
          <View style={pdpSheet.rightSide}>
            <Pressable
              onPress={() =>
                navigation.getParent()?.getParent()?.navigate('BagFlow', { screen: 'Bag' })
              }
              hitSlop={theme.hitSlop}
              accessibilityRole="button"
              accessibilityLabel={`Bag, ${itemCount} items`}
              haptic="selection"
            >
              <Text variant="eyebrowM" color="ink">{`BAG (${itemCount})`}</Text>
            </Pressable>
          </View>
        </View>
      </View>
      <ScrollView
        contentContainerStyle={pdpSheet.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            pdpSheet.heroWrap,
            { backgroundColor: theme.colors.placeholderBg },
          ]}
        >
          <FastImage
            source={{ uri: heroImageUri }}
            style={pdpSheet.heroImage}
            resizeMode={FastImage.resizeMode.cover}
          />
          {onSale ? (
            <View style={[pdpSheet.saleBadge, { backgroundColor: theme.colors.sale }]}>
              <Text variant="eyebrowXS" color="inkInverse">
                {`SALE · ${Math.round(
                  ((product.originalPrice! - product.price) /
                    product.originalPrice!) *
                    100,
                )}% OFF`}
              </Text>
            </View>
          ) : null}
        </View>
        <View style={pdpSheet.thumbsRow}>
          {product.images.map((img, idx) => {
            const isActive = idx === activeImage;
            return (
              <Pressable
                key={img.id}
                onPress={() => setActiveImage(idx)}
                style={[
                  pdpSheet.thumb,
                  {
                    borderWidth: isActive ? 1 : StyleSheet.hairlineWidth,
                    borderColor: isActive
                      ? theme.colors.ink
                      : theme.colors.line,
                    backgroundColor: theme.colors.placeholderBg,
                  },
                ]}
                accessibilityRole="button"
                accessibilityLabel={`Image ${idx + 1}`}
              >
                <FastImage
                  source={{ uri: img.uri }}
                  style={pdpSheet.thumbImage}
                  resizeMode={FastImage.resizeMode.cover}
                />
              </Pressable>
            );
          })}
        </View>
        <View style={pdpSheet.meta}>
          <Text variant="eyebrowS" color="inkMuted" style={pdpSheet.designer}>
            {product.designer.name.toUpperCase()}
          </Text>
          <Text variant="headingL" color="ink" style={pdpSheet.title}>
            {product.title}
          </Text>
          <View style={pdpSheet.priceRow}>
            {onSale ? (
              <>
                <Text variant="priceSale" color="sale">
                  {`₹${product.price.toLocaleString('en-IN')}`}
                </Text>
                <Text variant="priceStrike" color="saleStrike">
                  {`₹${product.originalPrice?.toLocaleString('en-IN')}`}
                </Text>
                <Text variant="eyebrowS" color="sale">
                  {`-${Math.round(
                    ((product.originalPrice! - product.price) /
                      product.originalPrice!) *
                      100,
                  )}%`}
                </Text>
              </>
            ) : (
              <Text variant="priceL" color="ink">
                {`₹${product.price.toLocaleString('en-IN')}`}
              </Text>
            )}
          </View>
          {onSale ? (
            <Text variant="bodyS" color="inkMuted" style={pdpSheet.saleNote}>
              Sale prices are final. No further returns.
            </Text>
          ) : null}
        </View>
        {recommendedSize ? (
          <View
            style={[
              pdpSheet.fitHint,
              { backgroundColor: theme.colors.accentSoft },
            ]}
          >
            <View style={[pdpSheet.fitHintBar, { backgroundColor: theme.colors.accentSoftInk }]} />
            <Text variant="bodyS" color="ink">
              <Text variant="eyebrowXS" color="ink" style={pdpSheet.fitHintLabel}>
                FIT HINT ·{' '}
              </Text>
              {`Based on your fit profile, ${recommendedSize.toUpperCase()} is recommended.`}
            </Text>
          </View>
        ) : null}
        <PDPVariantPicker
          colors={product.colors}
          sizes={sizes}
          selectedColor={selectedColor}
          selectedSize={selectedSize}
          onSelectColor={setSelectedColor}
          onSelectSize={setSelectedSize}
          onOpenSizeGuide={() => navigation.navigate('SizeGuide', { productId: product.id })}
        />
        <PDPAccordion
          entries={ACCORDIONS}
          openKey={openAccordion}
          onToggle={(k) => setOpenAccordion(openAccordion === k ? null : k)}
        />
      </ScrollView>
      <View
        style={[
          pdpSheet.stickyCta,
          {
            paddingBottom: insets.bottom + 12,
            backgroundColor: theme.colors.canvas,
            borderTopColor: theme.colors.line,
          },
        ]}
      >
        <View style={pdpSheet.ctaPrimary}>
          <Button
            label={selectedSize ? 'Add to bag' : 'Select size'}
            variant="primary"
            size="md"
            disabled={!selectedSize}
            onPress={handleAddToBag}
          />
        </View>
        <Pressable
          onPress={() => toggleWishlist(product.id)}
          style={[pdpSheet.heartHit, { borderColor: theme.colors.line }]}
          accessibilityRole="button"
          accessibilityLabel={
            wishlisted ? 'Remove from wishlist' : 'Add to wishlist'
          }
          haptic="impactMedium"
          pressedScale={theme.motion.scale.pressLoud}
        >
          <Icon
            name="Heart"
            size="md"
            color="ink"
            weight={wishlisted ? 'fill' : 'regular'}
          />
        </Pressable>
      </View>
    </View>
  );
};
