import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';

interface NeonCardProps extends ViewProps {
  intensity?: number;
}

export function NeonCard({ children, className, intensity = 20, ...props }: NeonCardProps) {
  return (
    <View className={`relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 ${className}`} {...props}>
      <BlurView
        intensity={intensity}
        tint="dark"
        style={StyleSheet.absoluteFill}
      />
      <View className="relative z-10 p-4">
        {children}
      </View>
    </View>
  );
}
