import React from 'react';
import { View, Text, ViewProps } from 'react-native';

interface GlitchTextProps extends ViewProps {
  text: string;
  size?: string; // Tailwind class like 'text-3xl'
  color?: string; // Tailwind class like 'text-white'
}

export function GlitchText({ text, size = 'text-xl', color = 'text-white', className, ...props }: GlitchTextProps) {
  return (
    <View className={`relative ${className}`} {...props}>
      <Text className={`${size} font-display font-bold italic absolute left-[2px] top-0 text-acid-pink opacity-70`}>
        {text}
      </Text>
      <Text className={`${size} font-display font-bold italic absolute -left-[2px] top-0 text-primary opacity-70`}>
        {text}
      </Text>
      <Text className={`${size} font-display font-bold italic ${color}`}>
        {text}
      </Text>
    </View>
  );
}
