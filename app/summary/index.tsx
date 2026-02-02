import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { CRTOverlay } from '@/components/CRTOverlay';
import { GlitchText } from '@/components/GlitchText';
import Svg, { Circle, Path, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';

export default function Summary() {
  const router = useRouter();
  const [mode, setMode] = useState<'visual' | 'terminal'>('visual');

  return (
    <SafeAreaView className="flex-1 bg-background-dark relative">
      <CRTOverlay />

      {/* Header */}
      <View className="flex-row items-center justify-between p-6 pb-2 z-10 bg-background-dark/80">
         <Pressable onPress={() => router.back()} className="h-12 w-12 rounded-full bg-white/5 border border-white/10 items-center justify-center">
            <MaterialIcons name="arrow-back" color="white" size={24} />
         </Pressable>
         <View className="items-center">
            <Text className="text-primary/60 text-[10px] tracking-widest uppercase">RECAP_01.EXE</Text>
            <GlitchText text={mode === 'visual' ? "VISUAL_ANALYSIS" : "TERMINAL_LOG"} size="text-lg" />
         </View>
         <Pressable onPress={() => setMode(m => m === 'visual' ? 'terminal' : 'visual')} className="h-12 w-12 rounded-full bg-white/5 border border-white/10 items-center justify-center">
            <MaterialIcons name={mode === 'visual' ? "terminal" : "visibility"} color="#59f20d" size={24} />
         </Pressable>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
         {mode === 'visual' ? <VisualMode /> : <TerminalMode />}
      </ScrollView>

      {/* Action Button */}
      <View className="px-6 py-6 pb-12">
         <Pressable className="w-full h-16 rounded-full overflow-hidden flex-row items-center justify-center gap-3 border border-white/50" onPress={() => router.replace('/(tabs)')}>
            <LinearGradient colors={['#e0e0e0', '#ffffff', '#7a7a7a']} style={{ position: 'absolute', inset: 0 }} />
            <Text className="text-black font-bold text-lg tracking-tighter italic uppercase z-10">Save_Session.ZIP</Text>
            <MaterialIcons name="download-done" color="black" size={24} style={{ zIndex: 10 }} />
         </Pressable>
      </View>
    </SafeAreaView>
  );
}

function VisualMode() {
   return (
      <View>
         {/* Main Progress Ring */}
         <View className="items-center justify-center py-12">
            <View className="relative h-72 w-72 items-center justify-center">
               <Svg height="100%" width="100%" viewBox="0 0 100 100">
                  <Circle cx="50" cy="50" r="45" stroke="rgba(255,255,255,0.1)" strokeWidth="6" fill="none" />
                  <Circle cx="50" cy="50" r="45" stroke="#59f20d" strokeWidth="6" fill="none" strokeDasharray="283" strokeDashoffset="42" strokeLinecap="round" />
               </Svg>
               <View className="absolute items-center">
                  <Text className="font-mono text-xs uppercase tracking-widest text-primary mb-1">Status</Text>
                  <Text className="text-6xl font-bold tracking-tighter text-white italic shadow-neon">85<Text className="text-2xl font-normal">%</Text></Text>
                  <Text className="font-mono text-[10px] text-white/50 mt-2 uppercase">Core_Target_Lock</Text>
               </View>
            </View>
         </View>

         {/* Stats Cards */}
         <View className="flex-row gap-4 px-6 flex-wrap">
            <View className="flex-1 min-w-[150px] bg-white/5 border border-white/10 p-6 rounded-xl relative overflow-hidden">
               <View className="absolute top-0 right-0 h-16 w-16 bg-primary/20 blur-2xl" />
               <Text className="text-white/60 text-xs font-mono font-medium uppercase mb-2">CAL_BURNED</Text>
               <View className="flex-row items-baseline gap-1">
                  <Text className="text-white text-3xl font-bold italic">842</Text>
                  <Text className="text-primary text-xs font-bold font-mono">KCAL</Text>
               </View>
               <Text className="text-primary text-sm font-bold font-mono mt-1">+12.4% <Text className="text-white/20">/ OPTIMAL</Text></Text>
            </View>
            <View className="flex-1 min-w-[150px] bg-white/5 border border-white/10 p-6 rounded-xl relative overflow-hidden">
               <View className="absolute top-0 right-0 h-16 w-16 bg-acid-pink/20 blur-2xl" />
               <Text className="text-white/60 text-xs font-mono font-medium uppercase mb-2">TIME_ELAPSED</Text>
               <View className="flex-row items-baseline gap-1">
                  <Text className="text-white text-3xl font-bold italic">01:14:22</Text>
               </View>
               <Text className="text-acid-pink text-sm font-bold font-mono mt-1">Pace_Stable</Text>
            </View>
         </View>

         {/* Waveform */}
         <View className="px-6 py-4 mt-4">
            <View className="flex-row justify-between items-end mb-4">
               <View>
                  <Text className="text-primary text-xs font-mono font-bold tracking-[0.2em] uppercase">Biometric_Feed</Text>
                  <Text className="text-white text-lg font-bold italic tracking-tighter">HEART_RATE_WAVEFORM</Text>
               </View>
               <View className="items-end">
                  <Text className="text-acid-pink font-mono text-2xl font-bold italic">145</Text>
                  <Text className="text-white/40 text-[10px] font-mono uppercase">Avg_BPM</Text>
               </View>
            </View>
            <View className="w-full bg-white/5 border border-white/10 rounded-xl p-6 h-48 overflow-hidden relative">
               <Svg height="100%" width="100%" viewBox="0 0 400 100" preserveAspectRatio="none">
                  <Path d="M0 80 C 50 80, 50 20, 100 50 S 150 90, 200 60 S 250 20, 300 50 S 350 80, 400 30" stroke="#ff00e5" strokeWidth="2" fill="none" />
                  <Path d="M0 85 C 50 85, 50 25, 100 55 S 150 95, 200 65 S 250 25, 300 55 S 350 85, 400 35" stroke="#59f20d" strokeWidth="1" strokeOpacity="0.5" fill="none" />
               </Svg>
            </View>
         </View>
      </View>
   )
}

function TerminalMode() {
   return (
      <View className="px-4 gap-4 mt-4">
         <View className="flex-row gap-3">
            <View className="flex-1 bg-white/5 border border-primary/40 p-3 h-24 justify-between relative">
               <View className="absolute top-[-2px] left-[-2px] h-2 w-2 border-t-2 border-l-2 border-primary" />
               <View className="flex-row justify-between items-start">
                  <Text className="text-[9px] text-primary/70 uppercase">Total_Energy</Text>
                  <MaterialIcons name="bolt" color="#59f20d" size={12} />
               </View>
               <View>
                  <Text className="text-2xl font-bold tracking-tight text-white">842 <Text className="text-[10px] text-primary">KCAL</Text></Text>
               </View>
               <View className="w-full h-[2px] bg-white/10 mt-1">
                  <View className="h-full bg-primary" style={{ width: '85%' }} />
               </View>
            </View>
            <View className="flex-1 bg-white/5 border border-primary/40 p-3 h-24 justify-between relative">
               <View className="absolute top-[-2px] left-[-2px] h-2 w-2 border-t-2 border-l-2 border-primary" />
               <View className="flex-row justify-between items-start">
                  <Text className="text-[9px] text-acid-pink/70 uppercase">Session_Time</Text>
                  <MaterialIcons name="schedule" color="#ff00e5" size={12} />
               </View>
               <View>
                  <Text className="text-2xl font-bold tracking-tight text-white">01:14:22</Text>
               </View>
               <View className="w-full h-[2px] bg-white/10 mt-1">
                  <View className="h-full bg-acid-pink" style={{ width: '72%' }} />
               </View>
            </View>
         </View>

         <View className="bg-white/5 border border-primary/40 p-4 relative">
            <View className="absolute top-[-2px] left-[-2px] h-2 w-2 border-t-2 border-l-2 border-primary" />
            <View className="flex-row justify-between items-center mb-4 border-b border-white/10 pb-2">
               <Text className="text-[10px] font-bold tracking-widest text-primary uppercase">Heart_Rate_Distribution</Text>
               <Text className="text-[9px] text-white/40">ZONAL_ARRAY_v2</Text>
            </View>
            <View className="flex-row gap-2 h-32 items-end mb-4">
               {/* Zones */}
               {[40, 75, 100, 60, 20].map((h, i) => (
                  <View key={i} className="flex-1 items-center gap-1">
                     <View className="w-full bg-white/10 flex-1 relative overflow-hidden">
                        <View className={`absolute bottom-0 w-full ${i===2 ? 'bg-primary' : (i===3||i===4 ? 'bg-acid-pink' : 'bg-primary/40')}`} style={{ height: `${h}%` }} />
                     </View>
                     <Text className="text-[8px] text-white/40">Z{i+1}</Text>
                  </View>
               ))}
            </View>
         </View>

         <View className="bg-black p-3 border border-primary/20">
            <View className="flex-row justify-between items-center mb-2">
               <Text className="text-[8px] font-bold text-primary">LIVE_SYSTEM_FEED [OK]</Text>
               <View className="flex-row gap-1">
                  <View className="h-1 w-1 bg-primary" />
                  <View className="h-1 w-1 bg-white/20" />
               </View>
            </View>
            <View className="gap-1">
               <Text className="text-[9px] font-mono leading-tight text-white/40"><Text className="text-primary">[08:42:01]</Text> CALCULATING_VO2_PEAK... DONE</Text>
               <Text className="text-[9px] font-mono leading-tight text-white/40"><Text className="text-primary">[08:42:05]</Text> STABILITY_INDEX: 0.89 (HIGH)</Text>
               <Text className="text-[9px] font-mono leading-tight text-acid-pink"><Text className="text-acid-pink/40">[08:42:12]</Text> WARNING: ZONE_4_EXCURSION_DETECTED</Text>
               <Text className="text-[9px] font-mono leading-tight text-white/40"><Text className="text-primary">[08:42:15]</Text> LOGGING_TO_USER_DATABASE...</Text>
            </View>
         </View>
      </View>
   )
}
