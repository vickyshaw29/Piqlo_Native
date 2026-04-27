import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AddressEdit } from '@/screens/account/AddressEdit';
import { AddressPicker } from '@/screens/bag/AddressPicker';
import { Bag } from '@/screens/bag/Bag';
import { Checkout } from '@/screens/bag/Checkout';
import { OrderConfirmation } from '@/screens/bag/OrderConfirmation';
import { PaymentLoading } from '@/screens/bag/PaymentLoading';
import { PaymentSheet } from '@/screens/bag/PaymentSheet';
import type { BagStackParamList } from '@/types/navigation';

const Stack = createNativeStackNavigator<BagStackParamList>();

export const BagStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
    <Stack.Screen name="Bag" component={Bag} />
    <Stack.Screen name="Checkout" component={Checkout} />
    <Stack.Screen
      name="AddressPicker"
      component={AddressPicker}
      options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
    />
    <Stack.Screen
      name="AddressEdit"
      component={AddressEdit}
      options={{ animation: 'slide_from_right' }}
    />
    <Stack.Screen
      name="PaymentSheet"
      component={PaymentSheet}
      options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
    />
    <Stack.Screen
      name="PaymentLoading"
      component={PaymentLoading}
      options={{ animation: 'fade', gestureEnabled: false }}
    />
    <Stack.Screen name="OrderConfirmation" component={OrderConfirmation} options={{ animation: 'fade' }} />
  </Stack.Navigator>
);
