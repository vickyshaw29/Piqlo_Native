import React, { useEffect, useMemo, useState } from 'react';
import {
  ScrollView,
  StatusBar,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Icon, Pressable, Text } from '@/components/atoms';
import {
  STICKY_DUAL_BAR_HEIGHT,
  StickyDualBar,
} from '@/components/organisms';
import { mockProducts } from '@/mock';
import { useCartStore } from '@/store';
import { useTheme } from '@/theme';
import type { SearchStackParamList } from '@/types/navigation';

import { buildPLPStyles } from './PLP.styles';
import { PLPCell } from './PLPCell';
import { PLPFilterModal } from './PLPFilterModal';
import { EMPTY_FILTERS, usePLPState } from './usePLPState';

const FILTER_CHIPS = ['STATUS', 'CATEGORY', 'SIZE', 'COLOR', 'PRICE'];
const GRID_COLUMNS = 3;

type Props = NativeStackScreenProps<SearchStackParamList, 'PLP'>;

const CATEGORY_LABEL: Record<string, string> = {
  new: 'NEW ARRIVALS',
  clothing: 'CLOTHING',
  shoes: 'SHOES',
  bags: 'BAGS',
  accessories: 'ACCESSORIES',
  underwear: 'UNDERWEAR & LOUNGE',
  sale: 'SALE',
  gifts: 'GIFT CARDS',
};

const CATEGORY_TAXONOMY: Record<string, string[]> = {
  new: [],
  clothing: ['jackets', 'trousers', 'shirts', 'knitwear', 'tshirts'],
  shoes: ['shoes'],
  bags: ['bags'],
  accessories: ['accessories'],
  underwear: ['underwear'],
  sale: [],
  gifts: [],
};

export const PLP = ({ navigation, route }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => buildPLPStyles(theme), [theme]);
  const { width: screenWidth } = useWindowDimensions();
  const itemCount = useCartStore((s) => s.itemCount());
  const { category, filter } = route.params;

  const sourceProducts = useMemo(() => {
    if (category === 'sale') {
      return mockProducts.filter((p) => Boolean(p.originalPrice));
    }
    if (category === 'new') {
      return mockProducts.filter((p) => p.isNew);
    }
    const allowed = CATEGORY_TAXONOMY[category] ?? [];
    if (allowed.length === 0) return mockProducts;
    return mockProducts.filter((p) => allowed.includes(p.category));
  }, [category]);

  const {
    products,
    filters,
    appliedChips,
    sizeOptions,
    colorOptions,
    categoryOptions,
    setFilters,
    clearFilters,
    countMatches,
  } = usePLPState(sourceProducts);

  const [filterOpen, setFilterOpen] = useState(false);

  useEffect(() => {
    if (!filter) return;
    const match = categoryOptions.find(
      (c) => c.label.toLowerCase() === filter.toLowerCase(),
    );
    if (match && !filters.categoryIds.includes(match.id)) {
      setFilters({ ...filters, categoryIds: [...filters.categoryIds, match.id] });
    }
  }, [filter, categoryOptions, filters, setFilters]);

  const cellWidth = useMemo(() => {
    const available =
      screenWidth -
      theme.layout.screenPaddingH * 2 -
      theme.layout.gridGap * (GRID_COLUMNS - 1);
    return Math.floor(available / GRID_COLUMNS);
  }, [screenWidth, theme.layout.screenPaddingH, theme.layout.gridGap]);

  const isEmpty = products.length === 0;

  const openBag = () =>
    navigation
      .getParent()
      ?.getParent()
      ?.navigate('BagFlow', { screen: 'Bag' });

  const filterTitle = `FILTER ${(CATEGORY_LABEL[category] ?? category).toUpperCase()}`;

  const headerWrapStyle = useMemo(
    () => ({ paddingTop: insets.top }),
    [insets.top],
  );

  const scrollContentStyle = useMemo(
    () => [
      styles.scrollContent,
      { paddingBottom: STICKY_DUAL_BAR_HEIGHT + theme.spacing['8'] },
    ],
    [styles.scrollContent, theme.spacing],
  );

  return (
    <View style={styles.flex}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={headerWrapStyle}>
        <View style={styles.topNav}>
          <View style={styles.side}>
            <Pressable
              onPress={() => navigation.goBack()}
              hitSlop={theme.hitSlop}
              accessibilityRole="button"
              accessibilityLabel="Go back"
              haptic="impactLight"
              pressedScale={theme.motion.scale.press}
            >
              <Text variant="eyebrowM" color="ink">BACK</Text>
            </Pressable>
          </View>
          <Text variant="eyebrowM" color="ink" numberOfLines={1}>
            {`${CATEGORY_LABEL[category] ?? category.toUpperCase()} · ${products.length}`}
          </Text>
          <View style={styles.rightSide}>
            <Pressable
              onPress={openBag}
              hitSlop={theme.hitSlop}
              accessibilityRole="button"
              accessibilityLabel={`Bag, ${itemCount} items`}
              haptic="impactLight"
              pressedScale={theme.motion.scale.press}
            >
              <Text variant="eyebrowM" color="ink">{`BAG (${itemCount})`}</Text>
            </Pressable>
          </View>
        </View>
      </View>
      <View style={styles.filterRailWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRail}
        >
          {appliedChips.map((chip) => (
            <Pressable
              key={chip.id}
              onPress={chip.remove}
              style={[styles.filterChip, styles.filterChipApplied]}
              accessibilityRole="button"
              accessibilityLabel={`Remove filter ${chip.label}`}
              haptic="impactLight"
              pressedScale={theme.motion.scale.press}
            >
              <Text variant="eyebrowS" color="inkInverse">
                {chip.label}
              </Text>
              <Icon name="X" size="xs" color="inkInverse" weight="regular" />
            </Pressable>
          ))}
          {FILTER_CHIPS.map((c) => (
            <Pressable
              key={c}
              onPress={() => setFilterOpen(true)}
              style={styles.filterChip}
              accessibilityRole="button"
              accessibilityLabel={`${c} filter`}
              haptic="impactLight"
              pressedScale={theme.motion.scale.press}
            >
              <Text variant="eyebrowS" color="ink">
                {c}
              </Text>
              <Icon name="CaretDown" size="xs" color="ink" weight="regular" />
            </Pressable>
          ))}
        </ScrollView>
      </View>
      {isEmpty ? (
        <View style={styles.emptyWrap}>
          <Text variant="editorialM" color="ink" style={styles.emptyTitle}>
            Nothing matches.
          </Text>
          <Text variant="bodyM" color="inkMuted" style={styles.emptyBody}>
            Try widening price, removing a filter, or browsing similar designers.
          </Text>
          <Pressable
            onPress={clearFilters}
            hitSlop={theme.hitSlop}
            accessibilityRole="button"
            accessibilityLabel="Clear all filters"
            haptic="impactLight"
            pressedScale={theme.motion.scale.press}
          >
            <Text variant="eyebrowM" color="ink" underline>
              CLEAR ALL FILTERS
            </Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={scrollContentStyle}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.grid}>
            {products.map((product) => (
              <PLPCell
                key={product.id}
                product={product}
                width={cellWidth}
                onPress={() =>
                  navigation.navigate('PDP', { productId: product.id })
                }
              />
            ))}
          </View>
        </ScrollView>
      )}
      <StickyDualBar
        leftLabel="SORT BY"
        rightLabel="FILTERS"
        onLeft={() => setFilterOpen(true)}
        onRight={() => setFilterOpen(true)}
      />
      <PLPFilterModal
        visible={filterOpen}
        title={filterTitle}
        initial={filters}
        sizes={sizeOptions}
        colors={colorOptions}
        categories={categoryOptions}
        countMatches={countMatches}
        emptyValues={EMPTY_FILTERS}
        onApply={setFilters}
        onClose={() => setFilterOpen(false)}
      />
    </View>
  );
};
