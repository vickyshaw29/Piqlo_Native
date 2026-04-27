import React, { useMemo, useState } from 'react';
import { ScrollView, StatusBar, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Text } from '@/components/atoms';
import { ProductCard } from '@/components/organisms';
import { mockProducts } from '@/mock';
import { useWishlistStore } from '@/store';
import { useTheme } from '@/theme';
import type { WishlistStackParamList } from '@/types/navigation';

import { wishlistSheet } from './Wishlist.styles';

type Props = NativeStackScreenProps<WishlistStackParamList, 'Wishlist'>;

export const Wishlist = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const ids = useWishlistStore((s) => s.ids);
  const toggle = useWishlistStore((s) => s.toggle);
  const [editMode, setEditMode] = useState(false);

  const items = useMemo(
    () => mockProducts.filter((p) => ids.has(p.id)),
    [ids],
  );
  const onSaleCount = useMemo(
    () => items.filter((p) => Boolean(p.originalPrice)).length,
    [items],
  );

  if (items.length === 0) {
    return (
      <View style={[wishlistSheet.flex, { backgroundColor: theme.colors.canvas }]}>
        <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
        <View style={{ paddingTop: insets.top }}>
          <View
            style={[
              wishlistSheet.topNavCenter,
              { borderBottomColor: theme.colors.line },
            ]}
          >
            <Text variant="eyebrowL" color="ink">
              WISHLIST
            </Text>
          </View>
        </View>
        <View style={wishlistSheet.emptyWrap}>
          <Text variant="editorial" color="ink" style={wishlistSheet.emptyTitle}>
            Save what you love.
          </Text>
          <Text variant="bodyM" color="inkMuted" style={wishlistSheet.emptyBody}>
            Tap the heart on any product to save it here. We will let you know about restocks and price drops.
          </Text>
          <View
            style={[
              wishlistSheet.emptyCta,
              { backgroundColor: theme.colors.ink },
            ]}
          >
            <Pressable
              onPress={() => undefined}
              accessibilityRole="button"
              accessibilityLabel="Browse new arrivals"
              haptic="selection"
              style={wishlistSheet.emptyCtaInner}
            >
              <Text variant="eyebrowL" color="inkInverse">
                BROWSE NEW ARRIVALS
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={[wishlistSheet.flex, { backgroundColor: theme.colors.canvas }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={{ paddingTop: insets.top }}>
        <View
          style={[
            wishlistSheet.topNav,
            { borderBottomColor: theme.colors.line },
          ]}
        >
          <View style={wishlistSheet.navSlot}>
            <Pressable
              onPress={() => setEditMode((v) => !v)}
              accessibilityRole="button"
              accessibilityLabel={editMode ? 'Done editing' : 'Edit wishlist'}
              haptic="selection"
              hitSlop={theme.hitSlop}
            >
              <Text variant="eyebrowM" color="ink">
                {editMode ? 'DONE' : 'EDIT'}
              </Text>
            </Pressable>
          </View>
          <Text variant="eyebrowL" color="ink">
            WISHLIST
          </Text>
          <View style={wishlistSheet.navSlotEnd}>
            <Pressable
              onPress={() => navigation.navigate('WishlistFilters')}
              accessibilityRole="button"
              accessibilityLabel="Filter wishlist"
              haptic="selection"
              hitSlop={theme.hitSlop}
            >
              <Text variant="eyebrowM" color="ink">
                FILTER
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
      <ScrollView
        contentContainerStyle={wishlistSheet.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={wishlistSheet.countRow}>
          <Text variant="eyebrowS" color="inkMuted">
            {`${items.length} ITEM${items.length === 1 ? '' : 'S'}${onSaleCount > 0 ? ` · ${onSaleCount} ON SALE` : ''}`}
          </Text>
        </View>
        <View style={wishlistSheet.grid}>
          {items.map((item) => (
            <View key={item.id} style={wishlistSheet.cell}>
              <ProductCard
                product={item}
                wishlisted
                onPress={() => undefined}
                onWishlist={() => toggle(item.id)}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};
