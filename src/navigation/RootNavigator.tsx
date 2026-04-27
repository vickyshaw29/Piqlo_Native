import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAuthStore } from '@/store';
import { useTheme } from '@/theme';
import type { RootStackParamList } from '@/types/navigation';

import { AuthStack } from './AuthStack';
import { BagStack } from './BagStack';
import { MainTabs } from './MainTabs';
import { OnboardingStack } from './OnboardingStack';
import { buildNavTheme } from './navigationTheme';
import { linking } from './linking';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
  const theme = useTheme();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isOnboarded = useAuthStore((s) => s.isOnboarded);

  return (
    <NavigationContainer theme={buildNavTheme(theme)} linking={linking}>
      <Stack.Navigator
        screenOptions={{ headerShown: false, animation: 'fade' }}
      >
        {!isAuthenticated ? (
          <Stack.Group>
            <Stack.Screen name="Auth" component={AuthStack} />
          </Stack.Group>
        ) : !isOnboarded ? (
          <Stack.Group>
            <Stack.Screen name="Onboarding" component={OnboardingStack} />
          </Stack.Group>
        ) : (
          <Stack.Group>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen
              name="BagFlow"
              component={BagStack}
              options={{
                presentation: 'modal',
                animation: 'slide_from_bottom',
              }}
            />
          </Stack.Group>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
