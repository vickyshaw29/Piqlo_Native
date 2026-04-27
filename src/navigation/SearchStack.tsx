import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { Gallery } from '@/screens/home/Gallery';
import { SizeGuide } from '@/screens/home/SizeGuide';
import { Search } from '@/screens/search/Search';
import { SearchResults } from '@/screens/search/SearchResults';
import { PDP } from '@/screens/shop/PDP';
import { PLP } from '@/screens/shop/PLP';
import { Reviews } from '@/screens/shop/Reviews';
import { ShopRoot } from '@/screens/shop/ShopRoot';
import type { SearchStackParamList } from '@/types/navigation';

const Stack = createNativeStackNavigator<SearchStackParamList>();

export const SearchStack = () => (
  <Stack.Navigator
    screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
  >
    <Stack.Screen name="ShopRoot" component={ShopRoot} />
    <Stack.Screen name="PLP" component={PLP} />
    <Stack.Screen name="PDP" component={PDP} />
    <Stack.Screen name="Reviews" component={Reviews} />
    <Stack.Screen name="Search" component={Search} />
    <Stack.Screen name="SearchResults" component={SearchResults} />
    <Stack.Screen
      name="SizeGuide"
      component={SizeGuide as never}
      options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
    />
    <Stack.Screen
      name="Gallery"
      component={Gallery as never}
      options={{ presentation: 'modal', animation: 'fade' }}
    />
  </Stack.Navigator>
);
