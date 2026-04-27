import React, { useMemo } from 'react';
import { ScrollView, StatusBar, View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Text } from '@/components/atoms';
import { OfferBanner } from '@/components/molecules';
import {
  DropFeature,
  EditorialHeroCarousel,
  HomeTopNav,
  type EditorialHeroSlide,
} from '@/components/organisms';
import { fashionImage } from '@/lib/imagery';
import { mockProducts } from '@/mock';
import { useCartStore } from '@/store';
import { useTheme } from '@/theme';
import type { HomeStackParamList } from '@/types/navigation';
import type { Product } from '@/types/domain';

import { homeSheet } from './Home.styles';

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>;

const DROP_DURATION_MS = 1000 * 60 * 60 * 26;

const EDITORIAL_SLIDES: EditorialHeroSlide[] = [
  {
    id: 'this-week',
    index: '01 / THIS WEEK',
    title: 'The tailored tee.',
    imageUri: fashionImage('editorial', 'piqlo-this-week'),
    linkLabel: 'READ THE ISSUE  →',
  },
  {
    id: 'monsoon',
    index: '02 / IN STORE',
    title: 'The monsoon coat.',
    imageUri: fashionImage('editorial', 'piqlo-monsoon-coat'),
    linkLabel: 'READ THE ISSUE  →',
  },
  {
    id: 'cotton',
    index: '03 / SHELF',
    title: 'Heavy cotton.',
    imageUri: fashionImage('editorial', 'piqlo-heavy-cotton'),
    linkLabel: 'READ THE ISSUE  →',
  },
];

interface ProductCellProps {
  product: Product;
  onPress: () => void;
}

const ProductCell = ({ product, onPress }: ProductCellProps) => {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={homeSheet.gridCell}
      accessibilityRole="button"
      accessibilityLabel={`${product.designer.name} ${product.title}`}
      haptic="selection"
      pressedScale={theme.motion.scale.pressTight}
    >
      <View style={{ aspectRatio: 3 / 4, backgroundColor: theme.colors.placeholderBg }}>
        <FastImage
          source={{ uri: product.images[0]?.uri }}
          style={{ width: '100%', height: '100%' }}
          resizeMode={FastImage.resizeMode.cover}
        />
      </View>
      <Text variant="eyebrowXS" color="ink" style={homeSheet.productMeta}>
        {product.designer.name.toUpperCase()}
      </Text>
      <Text variant="linkS" color="ink" style={homeSheet.productTitle} numberOfLines={1}>
        {product.title}
      </Text>
      <Text variant="linkS" color="ink" style={homeSheet.productPrice}>
        {`₹${product.price.toLocaleString('en-IN')}`}
      </Text>
    </Pressable>
  );
};

export const Home = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const itemCount = useCartStore((s) => s.itemCount());

  const newArrivals = useMemo(
    () => mockProducts.filter((p) => p.isNew).slice(0, 3),
    [],
  );
  const dropEndsAt = useMemo(() => Date.now() + DROP_DURATION_MS, []);

  const openBag = () =>
    navigation.getParent()?.getParent()?.navigate('BagFlow', { screen: 'Bag' });

  return (
    <View style={[homeSheet.flex, { backgroundColor: theme.colors.canvas }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={{ paddingTop: insets.top }}>
        <HomeTopNav department="EDIT" bagCount={itemCount} onBag={openBag} />
      </View>
      <ScrollView
        style={homeSheet.flex}
        contentContainerStyle={homeSheet.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <OfferBanner message="Free delivery above ₹2,500. Use code WELCOME for 10% off your first order." />
        <EditorialHeroCarousel slides={EDITORIAL_SLIDES} />
        <View style={homeSheet.sectionGap36} />
        <View style={homeSheet.sectionEyebrowWrap}>
          <Text variant="eyebrowS" color="inkMuted">
            02 / NEW ARRIVALS
          </Text>
        </View>
        <View style={homeSheet.newArrivalsGrid}>
          {newArrivals.map((product) => (
            <ProductCell
              key={product.id}
              product={product}
              onPress={() =>
                navigation.navigate('ProductDetail', { productId: product.id })
              }
            />
          ))}
        </View>
        <View style={homeSheet.sectionGap32} />
        <View style={homeSheet.sectionEyebrowWrap}>
          <Text variant="eyebrowS" color="inkMuted">
            03 / THE DROP
          </Text>
        </View>
        <View style={homeSheet.dropWrap}>
          <DropFeature
            schedule="FRI · 10:00 IST"
            title="Cotton Atelier"
            endsAt={dropEndsAt}
            countdownLabel="OPENS IN"
          />
        </View>
      </ScrollView>
    </View>
  );
};
