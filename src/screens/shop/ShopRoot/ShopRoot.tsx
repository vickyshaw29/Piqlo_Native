import React from 'react';
import { ScrollView, StatusBar, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Icon, Pressable, Text } from '@/components/atoms';
import { useCartStore } from '@/store';
import { useTheme } from '@/theme';
import type { SearchStackParamList } from '@/types/navigation';

import { shopRootSheet } from './ShopRoot.styles';

type Props = NativeStackScreenProps<SearchStackParamList, 'ShopRoot'>;

interface Category {
  key: string;
  label: string;
  count?: number;
  highlight?: 'sale' | 'editorial';
  hasDetail?: boolean;
  promoLabel?: string;
  badgeLabel?: string;
}

const CATEGORIES: Category[] = [
  { key: 'new', label: 'NEW ARRIVALS', count: undefined, hasDetail: true },
  { key: 'clothing', label: 'CLOTHING', count: 342, hasDetail: true },
  { key: 'shoes', label: 'SHOES', count: 128, hasDetail: true },
  { key: 'bags', label: 'BAGS', count: 64, hasDetail: true },
  { key: 'accessories', label: 'ACCESSORIES', count: 212, hasDetail: true },
  { key: 'underwear', label: 'UNDERWEAR & LOUNGE', count: 38, hasDetail: true },
  { key: 'sale', label: 'SALE', highlight: 'sale', promoLabel: 'UP TO 60% OFF' },
  { key: 'private', label: 'PRIVATE SALE', highlight: 'sale', badgeLabel: 'ATELIER ONLY' },
  { key: 'gifts', label: 'GIFT CARDS' },
];

export const ShopRoot = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const itemCount = useCartStore((s) => s.itemCount());

  return (
    <View
      style={[shopRootSheet.flex, { backgroundColor: theme.colors.canvas }]}
    >
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={{ paddingTop: insets.top }}>
        <View
          style={[
            shopRootSheet.topNav,
            { borderBottomColor: theme.colors.line },
          ]}
        >
          <View style={shopRootSheet.side}>
            <Pressable
              onPress={() => undefined}
              hitSlop={theme.hitSlop}
              accessibilityRole="button"
              accessibilityLabel="Department"
            >
              <Text variant="eyebrowM" color="ink">
                EDIT
              </Text>
            </Pressable>
          </View>
          <Text variant="eyebrowL" color="ink">
            SHOP
          </Text>
          <View style={shopRootSheet.rightSide}>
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
        style={shopRootSheet.flex}
        contentContainerStyle={shopRootSheet.scroll}
        showsVerticalScrollIndicator={false}
      >
        {CATEGORIES.map((cat) => (
          <Pressable
            key={cat.key}
            onPress={() => navigation.navigate('PLP', { category: cat.key })}
            style={[
              shopRootSheet.row,
              { borderBottomColor: theme.colors.line },
            ]}
            accessibilityRole="button"
            accessibilityLabel={cat.label}
            haptic="selection"
            pressedScale={theme.motion.scale.pressTight}
          >
            <Text
              variant="eyebrowM"
              color={cat.highlight === 'sale' ? 'sale' : 'ink'}
            >
              {cat.label}
            </Text>
            <View style={shopRootSheet.rowRight}>
              {cat.promoLabel ? (
                <Text variant="eyebrowS" color="sale" style={shopRootSheet.salePromo}>
                  {cat.promoLabel}
                </Text>
              ) : null}
              {cat.badgeLabel ? (
                <View
                  style={[
                    shopRootSheet.atelierBadge,
                    { borderColor: theme.colors.sale },
                  ]}
                >
                  <Text variant="eyebrowXS" color="sale">
                    {cat.badgeLabel}
                  </Text>
                </View>
              ) : null}
              {cat.count !== undefined ? (
                <Text variant="eyebrowS" color="inkMuted" style={shopRootSheet.count}>
                  {cat.count.toString()}
                </Text>
              ) : null}
              {!cat.promoLabel && !cat.badgeLabel ? (
                <View style={shopRootSheet.caretWrap}>
                  {cat.hasDetail ? (
                    <Icon name="Plus" size="xs" color="inkMuted" weight="regular" />
                  ) : (
                    <Icon name="ArrowRight" size="xs" color="inkMuted" weight="regular" />
                  )}
                </View>
              ) : null}
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};
