import React, { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppProvider } from '../src/context/AppContext';
import { useApp } from '../src/context/AppContext';
import { colors } from '../src/theme/colors';

function AppNavigator() {
  const router = useRouter();
  const segments = useSegments();
  const { isHydrated, profile } = useApp();
  const onboardingIsActive = segments[0] === 'onboarding';

  useEffect(() => {
    if (!isHydrated) return;
    if (!profile.isOnboarded && !onboardingIsActive) {
      router.replace('/onboarding');
    } else if (profile.isOnboarded && onboardingIsActive) {
      router.replace('/(tabs)');
    }
  }, [isHydrated, onboardingIsActive, profile.isOnboarded, router]);

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: 'fade',
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen
          name="(modals)/companion"
          options={{ presentation: 'fullScreenModal', animation: 'slide_from_bottom' }}
        />
        <Stack.Screen
          name="(modals)/wakeup"
          options={{ presentation: 'fullScreenModal', animation: 'fade' }}
        />
        <Stack.Screen
          name="(modals)/memories"
          options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
        />
        <Stack.Screen
          name="(modals)/routine"
          options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
        />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <AppProvider>
      <AppNavigator />
    </AppProvider>
  );
}
