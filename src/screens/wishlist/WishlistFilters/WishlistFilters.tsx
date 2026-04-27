import React, { useState } from 'react';
import { ScrollView, StatusBar, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Chip, Pressable, Text } from '@/components/atoms';
import { useWishlistStore } from '@/store';
import { useTheme } from '@/theme';
import type { WishlistStackParamList } from '@/types/navigation';

import { wishlistFiltersSheet } from './WishlistFilters.styles';

type Props = NativeStackScreenProps<WishlistStackParamList, 'WishlistFilters'>;

const STATUS = ['ALL', 'ON SALE', 'BACK IN STOCK', 'IN MY SIZE'];
const CATEGORIES = ['Outerwear', 'Shirts', 'Trousers', 'Tees', 'Knits', 'Shoes', 'Bags'];
const SORTS = [
  'Date added — newest',
  'Price — low to high',
  'Price — high to low',
  'On sale first',
];

export const WishlistFilters = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const itemCount = useWishlistStore((s) => s.count());

  const [status, setStatus] = useState<string>('ALL');
  const [categories, setCategories] = useState<string[]>([]);
  const [sort, setSort] = useState<string>(SORTS[0]);

  const toggleCategory = (c: string) =>
    setCategories((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c],
    );

  const reset = () => {
    setStatus('ALL');
    setCategories([]);
    setSort(SORTS[0]);
  };

  return (
    <View style={[wishlistFiltersSheet.flex, { backgroundColor: theme.colors.canvas }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={[wishlistFiltersSheet.grabber, { backgroundColor: theme.colors.line }]} />
      <View style={wishlistFiltersSheet.headerRow}>
        <Text variant="eyebrowM" color="ink">
          FILTER WISHLIST
        </Text>
        <Pressable
          onPress={reset}
          hitSlop={theme.hitSlop}
          accessibilityRole="button"
          accessibilityLabel="Reset filters"
          haptic="impactLight"
        >
          <Text variant="eyebrowM" color="inkMuted">
            RESET
          </Text>
        </Pressable>
      </View>
      <ScrollView
        contentContainerStyle={wishlistFiltersSheet.body}
        showsVerticalScrollIndicator={false}
      >
        <View style={wishlistFiltersSheet.section}>
          <Text variant="eyebrowS" color="inkMuted" style={wishlistFiltersSheet.sectionLabel}>
            STATUS
          </Text>
          <View style={wishlistFiltersSheet.segmentRow}>
            {STATUS.map((s) => (
              <Chip
                key={s}
                label={s}
                selected={status === s}
                onPress={() => setStatus(s)}
                size="sm"
              />
            ))}
          </View>
        </View>

        <View style={[wishlistFiltersSheet.divider, { backgroundColor: theme.colors.line }]} />

        <View style={wishlistFiltersSheet.section}>
          <Text variant="eyebrowS" color="inkMuted" style={wishlistFiltersSheet.sectionLabel}>
            CATEGORY
          </Text>
          <View style={wishlistFiltersSheet.segmentRow}>
            {CATEGORIES.map((c) => (
              <Chip
                key={c}
                label={c}
                selected={categories.includes(c)}
                onPress={() => toggleCategory(c)}
                size="sm"
              />
            ))}
          </View>
        </View>

        <View style={[wishlistFiltersSheet.divider, { backgroundColor: theme.colors.line }]} />

        <View style={wishlistFiltersSheet.section}>
          <Text variant="eyebrowS" color="inkMuted" style={wishlistFiltersSheet.sectionLabel}>
            SORT BY
          </Text>
          {SORTS.map((s) => {
            const active = sort === s;
            return (
              <Pressable
                key={s}
                onPress={() => setSort(s)}
                style={[
                  wishlistFiltersSheet.sortRow,
                  { borderBottomColor: theme.colors.line },
                ]}
                accessibilityRole="radio"
                accessibilityLabel={s}
                accessibilityState={{ selected: active }}
                haptic="selection"
              >
                <Text variant="bodyM" color="ink">
                  {s}
                </Text>
                <View
                  style={[
                    wishlistFiltersSheet.radio,
                    {
                      borderColor: active ? theme.colors.ink : theme.colors.line,
                      backgroundColor: active ? theme.colors.ink : 'transparent',
                    },
                  ]}
                />
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
      <View
        style={[
          wishlistFiltersSheet.ctaBar,
          {
            paddingBottom: insets.bottom + 12,
            backgroundColor: theme.colors.canvas,
            borderTopColor: theme.colors.line,
          },
        ]}
      >
        <Pressable
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel={`Show ${itemCount} items`}
          haptic="selection"
          style={[wishlistFiltersSheet.applyBar, { backgroundColor: theme.colors.ink }]}
        >
          <Text variant="eyebrowL" color="inkInverse">
            {`SHOW ${itemCount} ITEM${itemCount === 1 ? '' : 'S'}`}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};
