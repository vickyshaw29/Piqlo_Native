import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { OTPVerify } from '@/screens/auth/OTPVerify';
import { PhoneEntry } from '@/screens/auth/PhoneEntry';
import { Splash } from '@/screens/auth/Splash';
import { Welcome } from '@/screens/auth/Welcome';
import type { AuthStackParamList } from '@/types/navigation';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export const AuthStack = () => (
  <Stack.Navigator
    initialRouteName="Splash"
    screenOptions={{ headerShown: false, animation: 'fade' }}
  >
    <Stack.Screen name="Splash" component={Splash} />
    <Stack.Screen name="Welcome" component={Welcome} />
    <Stack.Screen name="PhoneEntry" component={PhoneEntry} />
    <Stack.Screen
      name="OTPVerify"
      component={OTPVerify}
      initialParams={{ phone: '+91 98765 43210' }}
    />
  </Stack.Navigator>
);
