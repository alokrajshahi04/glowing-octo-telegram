import React, { useEffect } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { useRouter, useSegments } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import { CRTOverlay } from '@/components/CRTOverlay';

export const AuthGate = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!user && !inAuthGroup) {
      router.replace('/(auth)/sign-in');
    } else if (user && inAuthGroup) {
      router.replace('/(tabs)');
    }
  }, [segments, user, loading, router]);

  if (loading) {
    return (
      <View className="flex-1 bg-background-dark items-center justify-center">
        <CRTOverlay />
        <ActivityIndicator size="large" color="#59f20d" />
        <Text className="text-primary text-xs font-mono mt-3">SYNCING AUTH SESSION...</Text>
      </View>
    );
  }

  return <>{children}</>;
};
