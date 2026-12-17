import React, { useState, useEffect, useRef } from 'react';
import { View, Text, ScrollView, SafeAreaView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { CRTOverlay } from '@/components/CRTOverlay';
import { CyberButton } from '@/components/CyberButton';
import { GlitchText } from '@/components/GlitchText';
import { LinearGradient } from 'expo-linear-gradient';
import { workoutId, workouts } from '@/utils/history';
import { ProgressBar } from '@/components/ProgressBar';

export default function Workout() {
  const router = useRouter();
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(true);

  const started = useRef(Date.now());
  const accumulated = useRef(0);
  const plan = workoutId(useLocalSearchParams().plan);
  const workout = workouts[plan];
  function elapsed() {
    return Math.max(0, Math.floor((accumulated.current + Math.max(0, Date.now() - started.current)) / 1000));
  }
  function toggle() {
    if (isActive) {
      accumulated.current += Math.max(0, Date.now() - started.current);
      setSeconds(Math.floor(accumulated.current / 1000));
    } else {
      started.current = Date.now();
    }
    setIsActive(!isActive);
  }
  useEffect(() => {
    if (!isActive) return;
    const timer = setInterval(() => setSeconds(elapsed()), 250);
    return () => clearInterval(timer);
  }, [isActive]);

  const formatTime = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return { m: m.toString().padStart(2, '0'), s: s.toString().padStart(2, '0') };
  };

  const time = formatTime(seconds);

  const handleStop = () => {
    setIsActive(false);
    router.replace({ pathname: '/summary', params: {
      plan, seconds: Math.min(isActive ? elapsed() : seconds, 86400), id: Date.now()
    } });
  };

  return (
    <SafeAreaView className="flex-1 bg-background-dark relative overflow-hidden">
      <CRTOverlay />

      {/* Top Bar */}
      <View className="z-10 border-b border-primary/20 bg-background-dark">
        <View className="flex-row items-center p-4 justify-between">
           <View className="h-12 w-12 items-center justify-center border border-primary/20 rounded-lg">
              <MaterialIcons name="bolt" color="#59f20d" size={30} />
           </View>
           <Text className="text-white text-lg font-bold tracking-widest uppercase italic flex-1 text-center pr-12">
              {workout.title}
           </Text>
        </View>
        {/* Marquee Placeholder */}
        <View className="bg-black/50 border-y border-primary/30 py-1 overflow-hidden">
           <Text className="text-primary text-xs font-bold tracking-[0.2em] uppercase px-4" numberOfLines={1}>
              {isActive ? 'Timer running' : 'Paused'} · Stops only when you choose
           </Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 20 }}>
         {/* Timer */}
         <View className="items-center gap-2 mb-8">
            <Text className="text-primary/60 text-xs font-bold tracking-[0.5em] uppercase">Elapsed Time</Text>
            <View className="flex-row items-center gap-2">
               <View className="items-center">
                  <View className="bg-chrome-dark border-2 border-primary/40 rounded-lg p-4 w-28 h-32 items-center justify-center overflow-hidden relative shadow-lg">
                     <LinearGradient colors={['transparent', 'rgba(89,242,13,0.1)', 'transparent']} style={{ position: 'absolute', inset: 0 }} />
                     <GlitchText text={time.m} size="text-5xl" className="font-mono" />
                  </View>
                  <Text className="text-xs mt-2 text-primary uppercase font-bold">Min</Text>
               </View>
               <Text className="text-primary text-5xl font-bold pb-8">:</Text>
               <View className="items-center">
                  <View className="bg-chrome-dark border-2 border-primary/40 rounded-lg p-4 w-28 h-32 items-center justify-center overflow-hidden relative shadow-lg">
                     <LinearGradient colors={['transparent', 'rgba(89,242,13,0.1)', 'transparent']} style={{ position: 'absolute', inset: 0 }} />
                     <GlitchText text={time.s} size="text-5xl" className="font-mono" />
                  </View>
                  <Text className="text-xs mt-2 text-primary uppercase font-bold">Sec</Text>
               </View>
            </View>
         </View>

         <View className="w-full max-w-sm bg-chrome-dark/50 rounded-lg border border-white/10 p-5 mb-8 gap-4">
           <Text className="text-primary uppercase tracking-widest font-bold">{workout.minutes ? 'Target · ' + workout.minutes + ' min' : 'Open timer'}</Text>
           {workout.minutes > 0 && <ProgressBar progress={seconds / (workout.minutes * 60)} />}
           <Text className="text-white/70">Pause for breaks. Stop to review your active time before saving.</Text>
         </View>

         {/* Controls */}
         <View className="flex-row w-full max-w-sm gap-4">
            <View className="flex-1">
               <CyberButton label={isActive ? 'Pause' : 'Resume'} icon={isActive ? 'pause' : 'play-arrow'} variant="primary" onPress={toggle} />
            </View>
            <View className="flex-1">
               <CyberButton label="Stop" icon="stop" variant="danger" onPress={handleStop} />
            </View>
         </View>
      </ScrollView>
    </SafeAreaView>
  );
}
