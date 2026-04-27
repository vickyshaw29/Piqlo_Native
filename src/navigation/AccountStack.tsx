import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { Account } from '@/screens/account/Account';
import { AddressEdit } from '@/screens/account/AddressEdit';
import { Addresses } from '@/screens/account/Addresses';
import { AtelierTier } from '@/screens/account/AtelierTier';
import { OrderDetail } from '@/screens/account/OrderDetail';
import { Orders } from '@/screens/account/Orders';
import { PaymentMethods } from '@/screens/account/PaymentMethods';
import { Settings } from '@/screens/account/Settings';
import { SizeProfile } from '@/screens/account/SizeProfile';
import { StyleDNAEdit } from '@/screens/account/StyleDNAEdit';
import { Support } from '@/screens/account/Support';
import type { AccountStackParamList } from '@/types/navigation';

const Stack = createNativeStackNavigator<AccountStackParamList>();

export const AccountStack = () => (
  <Stack.Navigator
    screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
  >
    <Stack.Screen name="Account" component={Account} />
    <Stack.Screen name="Orders" component={Orders} />
    <Stack.Screen name="OrderDetail" component={OrderDetail} />
    <Stack.Screen name="Addresses" component={Addresses} />
    <Stack.Screen name="AddressEdit" component={AddressEdit} />
    <Stack.Screen name="PaymentMethods" component={PaymentMethods} />
    <Stack.Screen name="AtelierTier" component={AtelierTier} />
    <Stack.Screen name="SizeProfile" component={SizeProfile} />
    <Stack.Screen name="StyleDNAEdit" component={StyleDNAEdit} />
    <Stack.Screen name="Settings" component={Settings} />
    <Stack.Screen name="Support" component={Support} />
  </Stack.Navigator>
);
