import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { CRTOverlay } from '@/components/CRTOverlay';
import { CyberButton } from '@/components/CyberButton';
import { GlitchText } from '@/components/GlitchText';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';

export default function Workout() {
  const router = useRouter();
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds(s => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const formatTime = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return { m: m.toString().padStart(2, '0'), s: s.toString().padStart(2, '0') };
  };

  const time = formatTime(seconds);

  const handleStop = () => {
    setIsActive(false);
    // Navigate to summary
    router.replace('/summary');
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
              Work-Out In Progress
           </Text>
        </View>
        {/* Marquee Placeholder */}
        <View className="bg-black/50 border-y border-primary/30 py-1 overflow-hidden">
           <Text className="text-primary text-xs font-bold tracking-[0.2em] uppercase px-4" numberOfLines={1}>
              NEXT: CYBER-SPRINT — INTENSITY: OVERDRIVE — BURN: OPTIMIZED — NEXT: CYBER-SPRINT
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
                     <GlitchText text={time.m} size="text-7xl" className="font-mono" />
                  </View>
                  <Text className="text-xs mt-2 text-primary uppercase font-bold">Min</Text>
               </View>
               <Text className="text-primary text-5xl font-bold pb-8">:</Text>
               <View className="items-center">
                  <View className="bg-chrome-dark border-2 border-primary/40 rounded-lg p-4 w-28 h-32 items-center justify-center overflow-hidden relative shadow-lg">
                     <LinearGradient colors={['transparent', 'rgba(89,242,13,0.1)', 'transparent']} style={{ position: 'absolute', inset: 0 }} />
                     <GlitchText text={time.s} size="text-7xl" className="font-mono" />
                  </View>
                  <Text className="text-xs mt-2 text-primary uppercase font-bold">Sec</Text>
               </View>
            </View>
         </View>

         {/* HR Visualizer */}
         <View className="w-full max-w-sm flex-col gap-3 p-6 bg-chrome-dark/50 rounded-xl border border-white/10 mb-8 overflow-hidden relative">
            <View className="flex-row justify-between items-end">
               <View>
                  <Text className="text-primary text-[10px] font-bold tracking-widest uppercase">Biometric Feed</Text>
                  <Text className="text-white text-lg font-bold leading-none">LIQUID CHROME HR</Text>
               </View>
               <Text className="text-white text-2xl font-bold leading-none tracking-tighter">
                  145 <Text className="text-xs text-primary">BPM</Text>
               </Text>
            </View>

            <View className="h-20 w-full relative overflow-hidden rounded-md bg-black/40 border border-white/5">
               <Svg width="100%" height="100%" viewBox="0 0 400 100" preserveAspectRatio="none">
                  <Path d="M0,50 C50,20 100,80 150,50 C200,20 250,80 300,50 C350,20 400,80 400,50 L400,100 L0,100 Z" fill="url(#chromeGradient)" />
                  <Defs>
                     <SvgLinearGradient id="chromeGradient" x1="0" y1="0" x2="0" y2="1">
                        <Stop offset="0" stopColor="#ffffff" stopOpacity="0.8" />
                        <Stop offset="1" stopColor="#59f20d" stopOpacity="0.2" />
                     </SvgLinearGradient>
                  </Defs>
               </Svg>
            </View>

            <View className="flex-row justify-between items-center">
               <Text className="text-primary/80 text-[10px] font-bold uppercase">Glitch Intensity: High</Text>
               <View className="flex-row gap-1">
                  <View className="w-1 h-3 bg-primary" />
                  <View className="w-1 h-3 bg-primary" />
                  <View className="w-1 h-3 bg-primary" />
                  <View className="w-1 h-3 bg-primary/30" />
               </View>
            </View>
         </View>

         {/* Stats */}
         <View className="flex-row w-full max-w-sm gap-4 mb-12">
            <View className="flex-1 bg-chrome-dark border border-white/5 p-4 rounded-lg">
               <Text className="text-primary text-[10px] font-bold tracking-widest uppercase">Energy Output</Text>
               <View className="flex-row items-baseline gap-1">
                  <Text className="text-white text-3xl font-bold italic">320</Text>
                  <Text className="text-white/60 text-xs font-bold">KCAL</Text>
               </View>
            </View>
            <View className="flex-1 bg-chrome-dark border border-white/5 p-4 rounded-lg">
               <Text className="text-primary text-[10px] font-bold tracking-widest uppercase">Cycle Progress</Text>
               <View className="flex-row items-baseline gap-1">
                  <Text className="text-white text-3xl font-bold italic">18<Text className="text-primary/50">/</Text>25</Text>
                  <Text className="text-white/60 text-xs font-bold">REPS</Text>
               </View>
            </View>
         </View>

         {/* Controls */}
         <View className="flex-row w-full max-w-sm gap-4">
            <View className="flex-1">
               <CyberButton label="Pause" icon="pause" variant="primary" onPress={() => setIsActive(!isActive)} />
            </View>
            <View className="flex-1">
               <CyberButton label="Stop" icon="stop" variant="danger" onPress={handleStop} />
            </View>
         </View>
      </ScrollView>
    </SafeAreaView>
  );
}
