import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, SafeAreaView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { CRTOverlay } from '@/components/CRTOverlay';
import { GlitchText } from '@/components/GlitchText';
import Svg, { Circle } from 'react-native-svg';
import { workouts, workoutId, clock, saveLog } from '@/utils/history';

export default function Summary() {
  const router = useRouter();
  const { seconds, id, plan } = useLocalSearchParams();
  const log = { seconds: Number(seconds), id: Number(id), workout: workoutId(plan) };
  const valid = Number.isSafeInteger(log.id) && log.id > 0 && log.id <= Date.now() &&
    Number.isSafeInteger(log.seconds) && log.seconds >= 0 && log.seconds <= 86400;
  const workout = workouts[log.workout];
  const progress = valid && workout.minutes ? Math.min(log.seconds / (60 * workout.minutes), 1) : 0;
  const [state, setState] = useState<'ready' | 'saving' | 'failed'>('ready');
  async function save() {
    if (state === 'saving' || !valid) return;
    setState('saving');
    try {
      await saveLog(log);
      router.replace('/');
    } catch {
      setState('failed');
    }
  }

  return <SafeAreaView className="flex-1 bg-background-dark">
    <CRTOverlay />
    <ScrollView contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 22 }}>
      <Text className="mb-2 text-xs text-primary font-mono tracking-widest">SESSION_LOG</Text>
      <GlitchText text={valid ? workout.title : 'No active session'} size="text-3xl" />
      {valid && <>
        <View className="items-center justify-center my-8 h-64 w-64">
          <Svg height="100%" width="100%" viewBox="0 0 100 100">
            <Circle cx="50" cy="50" r="45" stroke="#254512" strokeWidth="4" fill="none" />
            <Circle cx="50" cy="50" r="45" stroke="#59f20d" strokeWidth="4" fill="none"
              strokeDasharray="283" strokeDashoffset={workout.minutes ? 283 * (1 - progress) : 0}
              rotation="-90" origin="50,50" strokeLinecap="round" />
          </Svg>
          <View className="absolute items-center">
            <Text className="text-primary mb-2 text-sm font-mono">ACTIVE TIME</Text>
            <Text className="text-3xl text-white font-mono">{clock(log.seconds)}</Text>
            <Text className="text-white/60 mt-3 text-xs">{workout.minutes ? Math.round(progress*100) + '% of ' + workout.minutes + ' min' : 'No target selected'}</Text>
          </View>
        </View>
        <Text className="text-white/70 mb-4 text-center">Only active time is logged. The last 30 sessions stay on this device.</Text>
        {state === 'failed' && <Text accessibilityRole="alert" className="text-acid-pink mb-4">Save failed. Try again or discard.</Text>}
        <Pressable accessibilityRole="button" disabled={state === 'saving'} onPress={save} className="w-full bg-primary rounded-full items-center py-4">
          <Text className="text-black text-lg font-bold">{state === 'saving' ? 'Saving…' : 'Save session'}</Text>
        </Pressable>
      </>}
      <Pressable accessibilityRole="button" disabled={state === 'saving'} onPress={() => router.replace('/')} className="p-4">
        <Text className="text-white">{valid ? 'Discard session' : 'Return home'}</Text>
      </Pressable>
    </ScrollView>
  </SafeAreaView>;
}
