import React from 'react';
import { ScrollView, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Divider, Image, Screen, Text } from '@/components/atoms';
import { Button, SectionHeader } from '@/components/molecules';
import { Header, OrderSummary, StatusTracker } from '@/components/organisms';
import { mockOrders } from '@/mock';
import type { AccountStackParamList } from '@/types/navigation';

import { orderDetailSheet } from './OrderDetail.styles';

type Props = NativeStackScreenProps<AccountStackParamList, 'OrderDetail'>;

const STAGES = [
  { id: 'confirmed', label: 'CONFIRMED' },
  { id: 'packed', label: 'PACKED' },
  { id: 'shipped', label: 'SHIPPED' },
  { id: 'delivered', label: 'DELIVERED' },
];

const indexFromStatus = (status: string): number => {
  const order = ['placed', 'confirmed', 'packed', 'shipped', 'delivered'];
  const i = order.indexOf(status);
  return i === -1 ? 0 : Math.min(Math.max(0, i - 1), STAGES.length - 1);
};

const heroTitleFor = (status: string): string => {
  switch (status) {
    case 'delivered':
      return 'Delivered.';
    case 'shipped':
      return 'On its way.';
    case 'packed':
      return 'Packed and ready.';
    default:
      return 'Order confirmed.';
  }
};

export const OrderDetail = ({ route, navigation }: Props) => {
  const order = mockOrders.find((o) => o.id === route.params.orderId) ?? mockOrders[0];

  return (
    <Screen padded={false} bg="canvas">
      <Header variant="text" title="ORDER DETAIL" onBack={() => navigation.goBack()} backLabel="BACK" />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 60 }}>
        <View style={orderDetailSheet.hero}>
          <Text variant="eyebrowS" color="inkMuted">
            {`ORDER · ${order.orderNumber.toUpperCase()}`}
          </Text>
          <Text variant="editorialM" color="ink" style={orderDetailSheet.heroTitle}>
            {heroTitleFor(order.status)}
          </Text>
          <Text variant="bodyS" color="inkMuted">
            {`Expected ${
              order.estimatedDelivery
                ? new Date(order.estimatedDelivery).toLocaleDateString('en-IN', {
                    weekday: 'short',
                    day: '2-digit',
                    month: 'short',
                  })
                : 'soon'
            }`}
          </Text>
        </View>

        <View style={orderDetailSheet.trackerWrap}>
          <StatusTracker stages={STAGES} currentIndex={indexFromStatus(order.status)} />
        </View>

        <SectionHeader title="ITEMS" />
        {order.items.map((it) => (
          <View key={it.productId} style={orderDetailSheet.itemRow}>
            <View style={orderDetailSheet.itemThumb}>
              <Image source={{ uri: it.imageUri }} aspectRatio={1} width="100%" />
            </View>
            <View style={orderDetailSheet.itemMeta}>
              <Text variant="eyebrowS" color="inkMuted">{it.designerName.toUpperCase()}</Text>
              <Text variant="bodyM" numberOfLines={1}>{it.title}</Text>
              <Text variant="bodyS" color="inkMuted">
                {`${it.color} · ${it.size} · Qty ${it.quantity}`}
              </Text>
            </View>
            <Text variant="priceM">{`₹${(it.price * it.quantity).toLocaleString('en-IN')}`}</Text>
          </View>
        ))}

        <Divider marginY="4" />

        <SectionHeader title="DELIVERY" />
        <Text variant="bodyM">{order.shippingAddress.name}</Text>
        <Text variant="bodyS" color="inkMuted">
          {`${order.shippingAddress.line1}, ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.pincode}`}
        </Text>

        <Divider marginY="4" />

        <SectionHeader title="PAYMENT" />
        <View style={orderDetailSheet.detailRow}>
          <Text variant="bodyM" color="inkMuted">Method</Text>
          <Text variant="bodyM">{`${order.payment.method}${order.payment.last4 ? ` - ${order.payment.last4}` : ''}`}</Text>
        </View>

        <Divider marginY="4" />

        <SectionHeader title="SUMMARY" />
        <OrderSummary
          subtotal={order.subtotal}
          shipping={order.shipping}
          tax={order.tax}
          discount={order.discount}
          total={order.total}
        />

        <View style={orderDetailSheet.ctaWrap}>
          <Button label="Track shipment" onPress={() => undefined} variant="secondary" />
          <Button label="Need help" onPress={() => undefined} variant="tertiary" />
        </View>
      </ScrollView>
    </Screen>
  );
};
