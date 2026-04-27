import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { Wishlist } from '@/screens/wishlist/Wishlist';
import { WishlistFilters } from '@/screens/wishlist/WishlistFilters';
import type { WishlistStackParamList } from '@/types/navigation';

const Stack = createNativeStackNavigator<WishlistStackParamList>();

export const WishlistStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
    <Stack.Screen name="Wishlist" component={Wishlist} />
    <Stack.Screen
      name="WishlistFilters"
      component={WishlistFilters}
      options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
    />
  </Stack.Navigator>
);
