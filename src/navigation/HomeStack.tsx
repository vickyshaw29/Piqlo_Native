import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { Category } from '@/screens/home/Category';
import { DropCalendar } from '@/screens/home/DropCalendar';
import { DropDetail } from '@/screens/home/DropDetail';
import { EditorialDetail } from '@/screens/home/EditorialDetail';
import { Gallery } from '@/screens/home/Gallery';
import { Home } from '@/screens/home/Home';
import { ProductDetail } from '@/screens/home/ProductDetail';
import { SizeGuide } from '@/screens/home/SizeGuide';
import type { HomeStackParamList } from '@/types/navigation';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export const HomeStack = () => (
  <Stack.Navigator
    screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
  >
    <Stack.Screen name="Home" component={Home} />
    <Stack.Screen name="Category" component={Category} />
    <Stack.Screen name="ProductDetail" component={ProductDetail} />
    <Stack.Screen name="DropCalendar" component={DropCalendar} />
    <Stack.Screen name="DropDetail" component={DropDetail} />
    <Stack.Screen name="EditorialDetail" component={EditorialDetail} />
    <Stack.Screen
      name="Gallery"
      component={Gallery}
      options={{ presentation: 'modal', animation: 'fade' }}
    />
    <Stack.Screen
      name="SizeGuide"
      component={SizeGuide}
      options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
    />
  </Stack.Navigator>
);
