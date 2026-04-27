import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Divider, PriceTag, Screen, Text } from '@/components/atoms';
import { RatingStars } from '@/components/molecules';
import {
  Header,
  HorizontalRail,
  ProductCard,
  ProductHero,
  StickyCTA,
  VariantPicker,
} from '@/components/organisms';
import { mockProducts } from '@/mock';
import type { HomeStackParamList } from '@/types/navigation';
import type { Product } from '@/types/domain';

import { pdpSheet } from './ProductDetail.styles';

type Props = NativeStackScreenProps<HomeStackParamList, 'ProductDetail'>;

export const ProductDetail = ({ route, navigation }: Props) => {
  const product = mockProducts.find((p) => p.id === route.params.productId) ?? mockProducts[0];
  const [colorId, setColorId] = useState(product.colors[0]?.id);
  const [sizeId, setSizeId] = useState<string | undefined>();
  const recommendations = mockProducts.filter((p) => p.id !== product.id).slice(0, 6);

  const renderRec = ({ item }: { item: Product }) => (
    <View style={{ width: 200 }}>
      <ProductCard product={item} onPress={() => navigation.push('ProductDetail', { productId: item.id })} onWishlist={() => undefined} />
    </View>
  );

  return (
    <Screen padded={false} bg="canvas">
      <Header
        variant="icon"
        onBack={() => navigation.goBack()}
        actions={[{ iconName: 'ShoppingBag', accessibilityLabel: 'Bag', badgeCount: 2 }]}
      />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        <ProductHero images={product.images} />
        <View style={pdpSheet.meta}>
          <Text variant="eyebrowM" color="inkMuted" style={pdpSheet.designer}>
            {product.designer.name.toUpperCase()}
          </Text>
          <Text variant="headingM" style={pdpSheet.title}>
            {product.title}
          </Text>
          <View style={pdpSheet.priceRow}>
            <PriceTag amount={product.price} original={product.originalPrice} currency={product.currency} size="lg" />
          </View>
        </View>
        <View style={pdpSheet.variantWrap}>
          <VariantPicker
            colors={product.colors}
            sizes={product.sizes}
            selectedColorId={colorId}
            selectedSizeId={sizeId}
            onColorChange={setColorId}
            onSizeChange={setSizeId}
            onSizeGuide={() => navigation.navigate('SizeGuide', { productId: product.id })}
          />
        </View>
        <Divider />
        <View style={pdpSheet.descBlock}>
          <Text variant="eyebrowM" color="inkMuted">
            DESCRIPTION
          </Text>
          <Text variant="bodyM" color="ink" style={pdpSheet.descText}>
            {product.description}
          </Text>
        </View>
        {product.rating ? (
          <View style={pdpSheet.ratingRow}>
            <RatingStars value={product.rating} count={product.reviewCount} />
          </View>
        ) : null}
        <Divider />
        <View style={pdpSheet.recsWrap}>
          <HorizontalRail
            title="YOU MAY ALSO LIKE"
            items={recommendations}
            renderItem={renderRec}
            estimatedItemSize={200}
            keyExtractor={(p) => p.id}
          />
        </View>
      </ScrollView>
      <StickyCTA
        primaryLabel="ADD TO BAG"
        onPrimary={() => undefined}
        secondaryLabel="WISHLIST"
        onSecondary={() => undefined}
        layout="split"
        primaryDisabled={!sizeId}
      />
    </Screen>
  );
};
