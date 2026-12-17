import React from 'react';
import { View } from 'react-native';

interface ProgressBarProps {
  progress: number; // 0 to 1
  color?: string; // tailwind color class e.g. 'bg-primary'
  height?: string; // tailwind height class
}

export function ProgressBar({ progress, color = 'bg-primary', height = 'h-3' }: ProgressBarProps) {
  const widthPercent: `${number}%` = `${Math.min(Math.max(progress, 0), 1) * 100}%`;

  return (
    <View className={`${height} w-full bg-chrome-dark rounded-full overflow-hidden p-[2px] border border-white/5`}>
      <View
        className={`h-full rounded-full ${color} shadow-lg shadow-primary/50`}
        style={{ width: widthPercent }}
      />
    </View>
  );
}
