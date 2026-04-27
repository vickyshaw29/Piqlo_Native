import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { BottomTabBar } from '@/components/organisms';

import { AccountStack } from './AccountStack';
import { HomeStack } from './HomeStack';
import { SearchStack } from './SearchStack';
import { WishlistStack } from './WishlistStack';
import type { MainTabsParamList } from '@/types/navigation';

const Tab = createBottomTabNavigator<MainTabsParamList>();

export const MainTabs = () => (
  <Tab.Navigator
    screenOptions={{ headerShown: false }}
    tabBar={(props) => <BottomTabBar {...props} />}
  >
    <Tab.Screen name="HomeTab" component={HomeStack} options={{ title: 'Home' }} />
    <Tab.Screen
      name="WishlistTab"
      component={WishlistStack}
      options={{ title: 'Wishlist' }}
    />
    <Tab.Screen
      name="ShopTab"
      component={SearchStack}
      options={{ title: 'Shop' }}
    />
    <Tab.Screen
      name="ProfileTab"
      component={AccountStack}
      options={{ title: 'Profile' }}
    />
  </Tab.Navigator>
);
