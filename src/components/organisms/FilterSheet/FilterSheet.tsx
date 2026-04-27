import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import { buildFilterSheetStyles } from './FilterSheet.styles';
import {
  ChipGroup,
  SortList,
  SwatchGroup,
} from './FilterSheetSections';

export type StatusKey = 'all' | 'sale' | 'back-in-stock' | 'in-my-size';
export type SortKey = 'newest' | 'price-asc' | 'price-desc' | 'on-sale-first';
export type PriceRange = 'under-2k' | '2k-5k' | '5k-15k' | '15k-50k' | 'over-50k';

export interface FilterValues {
  status: StatusKey;
  categoryIds: string[];
  sizeIds: string[];
  colorIds: string[];
  priceRange: PriceRange | undefined;
  sort: SortKey;
}

export interface FilterColorOption {
  id: string;
  name: string;
  hex: string;
}

export interface FilterSheetProps {
  title: string;
  values: FilterValues;
  previewCount: number;
  sizes: { id: string; label: string }[];
  colors: FilterColorOption[];
  categories: { id: string; label: string }[];
  onChange: (next: FilterValues) => void;
  onApply: () => void;
  onReset: () => void;
  onClose: () => void;
}

const STATUS_OPTIONS: { id: StatusKey; label: string }[] = [
  { id: 'all', label: 'ALL' },
  { id: 'sale', label: 'ON SALE' },
  { id: 'back-in-stock', label: 'BACK IN STOCK' },
  { id: 'in-my-size', label: 'IN MY SIZE' },
];

const SORT_OPTIONS: { id: SortKey; label: string }[] = [
  { id: 'newest', label: 'Date added — newest' },
  { id: 'price-asc', label: 'Price — low to high' },
  { id: 'price-desc', label: 'Price — high to low' },
  { id: 'on-sale-first', label: 'On sale first' },
];

const PRICE_OPTIONS: { id: PriceRange; label: string }[] = [
  { id: 'under-2k', label: 'UNDER 2K' },
  { id: '2k-5k', label: '2K - 5K' },
  { id: '5k-15k', label: '5K - 15K' },
  { id: '15k-50k', label: '15K - 50K' },
  { id: 'over-50k', label: '50K+' },
];

const toggleId = (list: string[], id: string): string[] =>
  list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

export const FilterSheet = ({
  title,
  values,
  previewCount,
  sizes,
  colors,
  categories,
  onChange,
  onApply,
  onReset,
  onClose,
}: FilterSheetProps) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => buildFilterSheetStyles(theme), [theme]);
  const [draft, setDraft] = useState<FilterValues>(values);

  const ctaWrapStyle = useMemo(
    () => [styles.ctaWrap, { paddingBottom: insets.bottom + theme.spacing['4'] }],
    [styles.ctaWrap, insets.bottom, theme.spacing],
  );

  useEffect(() => {
    setDraft(values);
  }, [values]);

  const update = (next: Partial<FilterValues>) => {
    const merged = { ...draft, ...next };
    setDraft(merged);
    onChange(merged);
  };

  return (
    <View style={styles.flex}>
      <Pressable
        onPress={onClose}
        accessibilityRole="button"
        accessibilityLabel="Close filters"
        haptic="impactLight"
        style={styles.handleHit}
        hitSlop={theme.hitSlop}
        pressedScale={theme.motion.scale.press}
      >
        <View style={styles.grabHandle} />
      </Pressable>
      <View style={styles.headerRow}>
        <Text variant="eyebrowM" color="ink">
          {title}
        </Text>
        <Pressable
          onPress={onReset}
          hitSlop={theme.hitSlop}
          accessibilityRole="button"
          accessibilityLabel="Reset filters"
          haptic="impactLight"
          pressedScale={theme.motion.scale.press}
        >
          <Text variant="eyebrowM" color="inkMuted">
            RESET
          </Text>
        </Pressable>
      </View>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text variant="eyebrowS" color="inkMuted" style={styles.sectionEyebrow}>
          STATUS
        </Text>
        <ChipGroup
          options={STATUS_OPTIONS}
          selectedIds={[draft.status]}
          uppercase
          onToggle={(id) => update({ status: id as StatusKey })}
        />
        {categories.length > 0 ? (
          <>
            <View style={styles.sectionGap} />
            <Text variant="eyebrowS" color="inkMuted" style={styles.sectionEyebrow}>
              CATEGORY
            </Text>
            <ChipGroup
              options={categories}
              selectedIds={draft.categoryIds}
              uppercase={false}
              onToggle={(id) =>
                update({ categoryIds: toggleId(draft.categoryIds, id) })
              }
            />
          </>
        ) : null}
        {sizes.length > 0 ? (
          <>
            <View style={styles.sectionGap} />
            <Text variant="eyebrowS" color="inkMuted" style={styles.sectionEyebrow}>
              SIZES
            </Text>
            <ChipGroup
              options={sizes.map((s) => ({ id: s.id, label: s.label }))}
              selectedIds={draft.sizeIds}
              uppercase
              onToggle={(id) => update({ sizeIds: toggleId(draft.sizeIds, id) })}
            />
          </>
        ) : null}
        {colors.length > 0 ? (
          <>
            <View style={styles.sectionGap} />
            <Text variant="eyebrowS" color="inkMuted" style={styles.sectionEyebrow}>
              COLOR
            </Text>
            <SwatchGroup
              options={colors}
              selectedIds={draft.colorIds}
              onToggle={(id) =>
                update({ colorIds: toggleId(draft.colorIds, id) })
              }
            />
          </>
        ) : null}
        <View style={styles.sectionGap} />
        <Text variant="eyebrowS" color="inkMuted" style={styles.sectionEyebrow}>
          PRICE
        </Text>
        <ChipGroup
          options={PRICE_OPTIONS}
          selectedIds={draft.priceRange ? [draft.priceRange] : []}
          uppercase
          onToggle={(id) =>
            update({
              priceRange:
                draft.priceRange === id ? undefined : (id as PriceRange),
            })
          }
        />
        <View style={styles.sectionGap} />
        <Text variant="eyebrowS" color="inkMuted" style={styles.sectionEyebrow}>
          SORT BY
        </Text>
        <SortList
          options={SORT_OPTIONS}
          selectedId={draft.sort}
          onSelect={(id) => update({ sort: id as SortKey })}
        />
      </ScrollView>
      <View style={ctaWrapStyle}>
        <Pressable
          onPress={onApply}
          style={styles.ctaButton}
          accessibilityRole="button"
          accessibilityLabel={`Show ${previewCount} items`}
          haptic="impactLight"
          pressedScale={theme.motion.scale.pressLoud}
        >
          <Text variant="labelM" color="brandInverse">
            {`SHOW ${previewCount} ${previewCount === 1 ? 'ITEM' : 'ITEMS'}`}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};
