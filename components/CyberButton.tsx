import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { cssInterop } from 'nativewind';

interface CyberButtonProps {
  onPress?: () => void;
  label: string;
  icon?: keyof typeof MaterialIcons.glyphMap;
  variant?: 'primary' | 'secondary' | 'danger' | 'liquid';
}

export function CyberButton({ onPress, label, icon, variant = 'primary' }: CyberButtonProps) {
  let bgClass = "bg-chrome-dark";
  let borderClass = "border-white/20";
  let textClass = "text-white";
  let iconColor = "white";

  if (variant === 'primary') {
    bgClass = "bg-primary";
    borderClass = "border-black";
    textClass = "text-black";
    iconColor = "black";
  } else if (variant === 'danger') {
    bgClass = "bg-red-900/20";
    borderClass = "border-red-500";
    textClass = "text-white";
    iconColor = "#ef4444"; // red-500
  } else if (variant === 'liquid') {
    bgClass = "bg-gray-300"; // Fallback for liquid chrome
    textClass = "text-black";
    iconColor = "black";
  }

  return (
    <Pressable
      onPress={onPress}
      className={`flex-row items-center justify-center py-4 px-6 rounded-xl border-2 ${bgClass} ${borderClass} active:scale-95 transition-transform`}
      style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
    >
      {icon && (
        <MaterialIcons name={icon} size={24} color={iconColor} style={{ marginRight: 8 }} />
      )}
      <Text className={`font-display font-bold uppercase tracking-widest ${textClass}`}>
        {label}
      </Text>
    </Pressable>
  );
}
