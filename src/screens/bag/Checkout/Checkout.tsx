import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Divider, Image, Pressable, Screen, Text } from '@/components/atoms';
import { SectionHeader } from '@/components/molecules';
import { AddressCard, Header, OrderSummary, StickyCTA } from '@/components/organisms';
import { mockAddresses, mockProducts } from '@/mock';
import { useTheme } from '@/theme';
import type { BagStackParamList } from '@/types/navigation';

import { checkoutSheet } from './Checkout.styles';

type Props = NativeStackScreenProps<BagStackParamList, 'Checkout'>;

const PAYMENTS = [
  { id: 'razorpay', label: 'PAY VIA RAZORPAY', helper: 'UPI, Cards, Wallets, Net Banking' },
  { id: 'cod', label: 'CASH ON DELIVERY', helper: 'Pay when you receive' },
];

export const Checkout = ({ navigation }: Props) => {
  const theme = useTheme();
  const [addressId, setAddressId] = useState(mockAddresses[0].id);
  const [paymentId, setPaymentId] = useState(PAYMENTS[0].id);

  const lineItems = [
    { product: mockProducts[0], qty: 1, color: 'Black', size: 'M' },
    { product: mockProducts[2], qty: 1, color: 'Ivory', size: 'L' },
  ];

  const subtotal = lineItems.reduce((acc, it) => acc + it.product.price * it.qty, 0);
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <Screen padded={false} bg="canvas">
      <Header variant="text" title="CHECKOUT" onBack={() => navigation.goBack()} backLabel="BACK" />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 140 }}>
        <View style={checkoutSheet.section}>
          <SectionHeader title="DELIVER TO" actionLabel="CHANGE" onAction={() => undefined} />
          {mockAddresses.map((a) => (
            <View key={a.id} style={{ marginBottom: 12 }}>
              <AddressCard address={a} selected={a.id === addressId} onSelect={() => setAddressId(a.id)} />
            </View>
          ))}
        </View>

        <View style={checkoutSheet.section}>
          <SectionHeader title="PAYMENT METHOD" />
          {PAYMENTS.map((p, idx) => (
            <View key={p.id}>
              <Pressable
                onPress={() => setPaymentId(p.id)}
                style={[
                  checkoutSheet.paymentRow,
                  { borderColor: paymentId === p.id ? theme.colors.ink : theme.colors.line },
                ]}
                accessibilityRole="radio"
                accessibilityLabel={p.label}
                accessibilityState={{ selected: paymentId === p.id }}
                haptic="selection"
              >
                <View>
                  <Text variant="labelM">{p.label}</Text>
                  <Text variant="bodyS" color="inkMuted">{p.helper}</Text>
                </View>
                <Text variant="labelS" color={paymentId === p.id ? 'ink' : 'inkFaint'}>
                  {paymentId === p.id ? 'SELECTED' : 'SELECT'}
                </Text>
              </Pressable>
              {idx < PAYMENTS.length - 1 ? <Divider /> : null}
            </View>
          ))}
        </View>

        <View style={checkoutSheet.section}>
          <SectionHeader title="ORDER ITEMS" />
          {lineItems.map((it) => (
            <View key={it.product.id} style={checkoutSheet.itemRow}>
              <View style={checkoutSheet.itemThumb}>
                <Image source={{ uri: it.product.images[0]?.uri }} aspectRatio={1} width="100%" />
              </View>
              <View style={checkoutSheet.itemMeta}>
                <Text variant="eyebrowS" color="inkMuted">{it.product.designer.name.toUpperCase()}</Text>
                <Text variant="bodyM" numberOfLines={1}>{it.product.title}</Text>
                <Text variant="bodyS" color="inkMuted">{`${it.color} - ${it.size} - Qty ${it.qty}`}</Text>
              </View>
              <Text variant="priceM">{`₹${(it.product.price * it.qty).toLocaleString('en-IN')}`}</Text>
            </View>
          ))}
        </View>

        <View style={checkoutSheet.section}>
          <SectionHeader title="ORDER SUMMARY" />
          <OrderSummary subtotal={subtotal} shipping={shipping} total={total} />
        </View>
      </ScrollView>
      <StickyCTA
        primaryLabel="PLACE ORDER"
        onPrimary={() => navigation.replace('OrderConfirmation', { orderId: 'PQ-NEW-001' })}
        leftLabel="TOTAL"
        leftValue={`₹${total.toLocaleString('en-IN')}`}
      />
    </Screen>
  );
};
