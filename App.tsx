import 'react-native-gesture-handler';
import React, { useEffect, useRef } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { ErrorBoundary } from '@/components/organisms';
import { RootNavigator } from '@/navigation/RootNavigator';
import { useAuthStore } from '@/store';
import { ThemeProvider } from '@/theme';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const DEV_USER = {
  id: 'dev-user',
  name: 'Vicky Prasad',
  phone: '+91 90000 00000',
  email: 'vicky@piqlo.in',
  tier: 'silver' as const,
  joinedAt: Date.now(),
};

const AuthBootstrap = () => {
  const hydrate = useAuthStore((s) => s.hydrate);
  const completeOnboarding = useAuthStore((s) => s.completeOnboarding);
  const didBootstrap = useRef(false);

  useEffect(() => {
    if (didBootstrap.current) return;
    didBootstrap.current = true;
    hydrate(DEV_USER);
    completeOnboarding();
  }, [hydrate, completeOnboarding]);

  return null;
};

const App = () => (
  <GestureHandlerRootView style={{ flex: 1 }}>
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <ErrorBoundary>
            <AuthBootstrap />
            <RootNavigator />
          </ErrorBoundary>
        </ThemeProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  </GestureHandlerRootView>
);

export default App;
