import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { FlashList, type ListRenderItem } from '@shopify/flash-list';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Chip, Screen } from '@/components/atoms';
import { Header, ProductCard, StickyCTA } from '@/components/organisms';
import { mockProducts } from '@/mock';
import type { HomeStackParamList } from '@/types/navigation';
import type { Product } from '@/types/domain';

import { categorySheet } from './Category.styles';

type Props = NativeStackScreenProps<HomeStackParamList, 'Category'>;

const SORTS = ['NEW IN', 'PRICE: LOW', 'PRICE: HIGH', 'POPULAR'];

export const Category = ({ route, navigation }: Props) => {
  const [sort, setSort] = useState(SORTS[0]);
  const products = useMemo(() => mockProducts, []);

  const renderItem: ListRenderItem<Product> = ({ item, index }) => (
    <View style={[categorySheet.cell, { paddingRight: index % 2 === 0 ? 2 : 0, paddingLeft: index % 2 === 1 ? 2 : 0 }]}>
      <ProductCard
        product={item}
        onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
        onWishlist={() => undefined}
      />
    </View>
  );

  return (
    <Screen padded={false} bg="canvas">
      <Header
        variant="text"
        title={route.params.category.toUpperCase()}
        onBack={() => navigation.goBack()}
        backLabel="BACK"
        actions={[
          { iconName: 'MagnifyingGlass', accessibilityLabel: 'Search' },
          { iconName: 'ShoppingBag', accessibilityLabel: 'Bag', badgeCount: 2 },
        ]}
      />
      <View style={categorySheet.filterRow}>
        {SORTS.map((s) => (
          <Chip key={s} label={s} selected={sort === s} onPress={() => setSort(s)} size="sm" />
        ))}
      </View>
      <FlashList
        data={products}
        renderItem={renderItem}
        keyExtractor={(p) => p.id}
        numColumns={2}
        ItemSeparatorComponent={() => <View style={categorySheet.gridSeparator} />}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 120 }}
      />
      <StickyCTA primaryLabel="FILTER & SORT" onPrimary={() => undefined} />
    </Screen>
  );
};
