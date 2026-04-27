import React from 'react';
import { View } from 'react-native';
import { FlashList, type ListRenderItem } from '@shopify/flash-list';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Divider, Screen } from '@/components/atoms';
import { EmptyState } from '@/components/molecules';
import { Header, OrderRow } from '@/components/organisms';
import { mockOrders } from '@/mock';
import type { AccountStackParamList } from '@/types/navigation';
import type { Order } from '@/types/domain';

import { ordersSheet } from './Orders.styles';

type Props = NativeStackScreenProps<AccountStackParamList, 'Orders'>;

export const Orders = ({ navigation }: Props) => {
  const renderItem: ListRenderItem<Order> = ({ item }) => (
    <OrderRow order={item} onPress={() => navigation.navigate('OrderDetail', { orderId: item.id })} />
  );

  if (mockOrders.length === 0) {
    return (
      <Screen padded={false} bg="canvas">
        <Header variant="text" title="ORDERS" onBack={() => navigation.goBack()} backLabel="BACK" />
        <EmptyState icon="Package" title="No orders yet" body="Your orders will appear here." />
      </Screen>
    );
  }

  return (
    <Screen padded={false} bg="canvas">
      <Header variant="text" title="ORDERS" onBack={() => navigation.goBack()} backLabel="BACK" />
      <FlashList
        data={mockOrders}
        renderItem={renderItem}
        keyExtractor={(o) => o.id}
        ItemSeparatorComponent={() => <Divider />}
        contentContainerStyle={{ paddingHorizontal: 20 }}
      />
      <View style={ordersSheet.separator} />
    </Screen>
  );
};
