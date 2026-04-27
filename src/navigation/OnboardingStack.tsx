import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { BodyType } from '@/screens/onboarding/BodyType';
import { Notifications } from '@/screens/onboarding/Notifications';
import { OnboardingComplete } from '@/screens/onboarding/OnboardingComplete';
import { OnboardingHero } from '@/screens/onboarding/OnboardingHero';
import { Sizes } from '@/screens/onboarding/Sizes';
import { StyleDNA } from '@/screens/onboarding/StyleDNA';
import type { OnboardingStackParamList } from '@/types/navigation';

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

export const OnboardingStack = () => (
  <Stack.Navigator
    initialRouteName="OnboardingHero"
    screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
  >
    <Stack.Screen name="OnboardingHero" component={OnboardingHero} />
    <Stack.Screen name="StyleDNA" component={StyleDNA} />
    <Stack.Screen name="BodyType" component={BodyType} />
    <Stack.Screen name="Sizes" component={Sizes} />
    <Stack.Screen name="Notifications" component={Notifications} />
    <Stack.Screen name="OnboardingComplete" component={OnboardingComplete} />
  </Stack.Navigator>
);
