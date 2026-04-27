import React, { useState } from 'react';
import { ScrollView, StatusBar, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Text } from '@/components/atoms';
import { Button, CouponField } from '@/components/molecules';
import { CartRow } from '@/components/organisms';
import { freeShipThreshold, useCartStore } from '@/store';
import { useTheme } from '@/theme';
import type { BagStackParamList } from '@/types/navigation';
import type { CartLineItem } from '@/types/domain';

import { bagSheet } from './Bag.styles';

type Props = NativeStackScreenProps<BagStackParamList, 'Bag'>;

const formatINR = (value: number): string =>
  `₹${value.toLocaleString('en-IN')}`;

export const Bag = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const remove = useCartStore((s) => s.remove);
  const subtotalRaw = useCartStore((s) => s.subtotal());
  const promoCode = useCartStore((s) => s.promoCode);
  const applyPromo = useCartStore((s) => s.applyPromo);
  const clearPromo = useCartStore((s) => s.clearPromo);

  const [coupon, setCoupon] = useState('');

  const threshold = freeShipThreshold();
  const remainingForFreeShip = Math.max(0, threshold - subtotalRaw);
  const freeShipPercent = Math.min(1, subtotalRaw / threshold);
  const subtotal = subtotalRaw;
  const shipping = subtotalRaw >= threshold ? 0 : 199;
  const tierDiscount = Math.round(subtotal * 0.05);
  const couponDiscount = promoCode ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal + shipping - tierDiscount - couponDiscount;

  const cartLine = (lineItem: CartLineItem) => lineItem;

  if (items.length === 0) {
    return (
      <View
        style={[bagSheet.flex, { backgroundColor: theme.colors.canvas }]}
      >
        <StatusBar barStyle="dark-content" />
        <View style={{ paddingTop: insets.top }}>
          <View
            style={[
              bagSheet.topNav,
              { borderBottomColor: theme.colors.line },
            ]}
          >
            <View style={bagSheet.side}>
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
            <Text variant="eyebrowL" color="ink">
              BAG
            </Text>
            <View style={bagSheet.rightSide} />
          </View>
        </View>
        <View style={bagSheet.emptyWrap}>
          <Text variant="editorial" color="ink" style={bagSheet.emptyTitle}>
            Your bag is empty.
          </Text>
          <Text variant="bodyM" color="inkMuted" style={bagSheet.emptyBody}>
            Once you find pieces you love, they will show up here.
          </Text>
          <View style={bagSheet.emptyCtas}>
            <View style={bagSheet.emptyCtaCol}>
              <Button
                label="Wishlist"
                variant="secondary"
                size="md"
                onPress={() => navigation.goBack()}
              />
            </View>
            <View style={bagSheet.emptyCtaCol}>
              <Button
                label="Shop new"
                variant="primary"
                size="md"
                onPress={() => navigation.goBack()}
              />
            </View>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={[bagSheet.flex, { backgroundColor: theme.colors.canvas }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={{ paddingTop: insets.top }}>
        <View
          style={[
            bagSheet.topNav,
            { borderBottomColor: theme.colors.line },
          ]}
        >
          <View style={bagSheet.side}>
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
          <Text variant="eyebrowL" color="ink">
            BAG
          </Text>
          <View style={bagSheet.rightSide}>
            <Text variant="eyebrowM" color="inkMuted">
              {`${items.length} ${items.length === 1 ? 'ITEM' : 'ITEMS'}`}
            </Text>
          </View>
        </View>
      </View>
      <View
        style={[
          bagSheet.freeshipWrap,
          { borderBottomColor: theme.colors.line },
        ]}
      >
        {remainingForFreeShip > 0 ? (
          <Text
            variant="bodyS"
            color="inkMuted"
            style={bagSheet.freeshipBody}
          >
            {`Spend ${formatINR(remainingForFreeShip)} more for free delivery.`}
          </Text>
        ) : (
          <Text
            variant="bodyS"
            color="success"
            style={bagSheet.freeshipBody}
          >
            You unlocked free delivery.
          </Text>
        )}
        <View
          style={[
            bagSheet.trackWrap,
            { backgroundColor: theme.colors.progressTrack },
          ]}
        >
          <View
            style={[
              bagSheet.trackFill,
              {
                width: `${freeShipPercent * 100}%`,
                backgroundColor: theme.colors.success,
              },
            ]}
          />
        </View>
      </View>
      <ScrollView
        contentContainerStyle={bagSheet.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {items.map((item, idx) => (
          <View key={item.id}>
            <CartRow
              item={cartLine({
                id: item.id,
                product: item.product,
                colorId: item.color,
                sizeId: item.size,
                quantity: item.quantity,
              })}
              onUpdateQty={(q) => updateQuantity(item.id, q)}
              onMoveToWishlist={() => undefined}
              onRemove={() => remove(item.id)}
            />
            {idx < items.length - 1 ? (
              <View
                style={[
                  bagSheet.itemDivider,
                  { backgroundColor: theme.colors.line },
                ]}
              />
            ) : null}
          </View>
        ))}
        <View style={bagSheet.promoWrap}>
          <CouponField
            value={coupon}
            onChange={setCoupon}
            onApply={() => coupon && applyPromo(coupon)}
            appliedCode={promoCode ?? undefined}
            onRemove={() => {
              clearPromo();
              setCoupon('');
            }}
          />
        </View>
        <View
          style={[
            bagSheet.summaryWrap,
            { borderTopColor: theme.colors.line },
          ]}
        >
          <View style={bagSheet.summaryRow}>
            <Text variant="bodyM" color="inkMuted">
              Subtotal
            </Text>
            <Text variant="bodyM" color="ink">
              {formatINR(subtotal)}
            </Text>
          </View>
          <View style={bagSheet.summaryRow}>
            <Text variant="bodyM" color="inkMuted">
              Shipping
            </Text>
            <Text variant="bodyM" color="ink">
              {shipping === 0 ? 'Free' : formatINR(shipping)}
            </Text>
          </View>
          <View style={bagSheet.summaryRow}>
            <Text variant="bodyM" color="inkMuted">
              Atelier Silver discount
            </Text>
            <Text variant="bodyM" color="success">
              {`- ${formatINR(tierDiscount)}`}
            </Text>
          </View>
          {couponDiscount > 0 ? (
            <View style={bagSheet.summaryRow}>
              <Text variant="bodyM" color="inkMuted">
                {`Coupon ${promoCode}`}
              </Text>
              <Text variant="bodyM" color="success">
                {`- ${formatINR(couponDiscount)}`}
              </Text>
            </View>
          ) : null}
          <View
            style={[
              bagSheet.totalRow,
              { borderTopColor: theme.colors.line },
            ]}
          >
            <Text variant="eyebrowM" color="ink">
              TOTAL
            </Text>
            <Text variant="priceL" color="ink">
              {formatINR(total)}
            </Text>
          </View>
        </View>
      </ScrollView>
      <View
        style={[
          bagSheet.ctaBar,
          {
            paddingBottom: insets.bottom + 12,
            backgroundColor: theme.colors.canvas,
            borderTopColor: theme.colors.line,
          },
        ]}
      >
        <Button
          label="Secure checkout"
          variant="primary"
          size="md"
          leadingIcon="Lock"
          onPress={() => navigation.navigate('Checkout')}
        />
      </View>
    </View>
  );
};
