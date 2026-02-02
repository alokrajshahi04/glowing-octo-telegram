import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { CRTOverlay } from '@/components/CRTOverlay';
import { GlitchText } from '@/components/GlitchText';
import { ProgressBar } from '@/components/ProgressBar';
import { NeonCard } from '@/components/NeonCard';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function Dashboard() {
  return (
    <View className="flex-1 bg-background-dark">
      <CRTOverlay />

      {/* Top Bar */}
      <View className="pt-12 px-6 pb-4 flex-row justify-between items-center bg-background-dark/80 z-20 border-b border-white/5">
         <View className="flex-row items-center gap-3">
            <View className="h-10 w-10 rounded-full border border-primary/40 bg-primary/20 p-1 items-center justify-center">
               <View className="h-8 w-8 rounded-full bg-gray-500 overflow-hidden">
                  <LinearGradient colors={['#eee', '#555']} style={{ flex: 1 }} />
               </View>
            </View>
            <View>
              <Text className="text-[10px] text-primary font-bold tracking-widest uppercase opacity-70">Status: Optimized</Text>
              <GlitchText text="WELCOME_BACK_V.04" size="text-lg" />
            </View>
         </View>
         <Pressable className="h-10 w-10 rounded-full bg-white/5 border border-white/10 items-center justify-center active:bg-white/10">
            <MaterialIcons name="notifications" color="#59f20d" size={20} />
         </Pressable>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Hero Section: Liquid Portal */}
        <View className="items-center justify-center py-10 relative">
           {/* Decorative elements */}
           <View className="absolute top-10 left-10 h-12 w-12 border-2 border-primary rounded-full opacity-20" />
           <View className="absolute bottom-20 right-5 h-16 w-16 border border-acid-pink rounded-lg rotate-45 opacity-20" />

           <Link href="/workout" asChild>
              <Pressable className="active:scale-105 transition-transform">
                <View className="h-72 w-72 rounded-full border-[6px] border-white/20 items-center justify-center bg-white/10 overflow-hidden relative shadow-[0_0_40px_rgba(89,242,13,0.3)]">
                   <LinearGradient
                      colors={['#e0e0e0', '#ffffff', '#7a7a7a', '#ffffff', '#4a4a4a']}
                      start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                      style={{ position: 'absolute', inset: 0 }}
                   />
                   <View className="h-64 w-64 rounded-full bg-black/90 items-center justify-center border border-white/10 z-10">
                      <MaterialIcons name="bolt" size={64} color="#59f20d" style={{ textShadowColor: '#59f20d', textShadowRadius: 10 }} />
                      <GlitchText text="START" size="text-3xl" className="mt-2 text-center" />
                      <Text className="text-white text-3xl font-black italic tracking-tighter text-center leading-none">WORKOUT</Text>
                   </View>
                </View>
              </Pressable>
           </Link>
        </View>

        {/* Goals */}
        <View className="px-6 gap-6">
           <View className="flex-row justify-between items-end border-b border-white/10 pb-2">
              <Text className="text-primary text-sm font-black tracking-[0.2em] uppercase">SYSTEM_GOALS_V0.1</Text>
              <Text className="text-[10px] text-white/40 font-mono">ENCRYPTED_88%</Text>
           </View>

           <NeonCard>
              <View className="flex-row justify-between items-baseline mb-3">
                 <Text className="text-acid-pink text-xs font-black tracking-widest uppercase">CALORIE_BURN</Text>
                 <Text className="text-white text-sm font-mono">750 <Text className="text-white/40">/ 1000</Text></Text>
              </View>
              <ProgressBar progress={0.75} color="bg-acid-pink" />
              <View className="flex-row justify-between items-center mt-3">
                 <Text className="text-acid-pink/60 text-[10px] uppercase italic font-bold">Phase: Hyper-Drive</Text>
                 <MaterialIcons name="trending-up" color="#ff00e5" size={14} />
              </View>
           </NeonCard>

           <NeonCard>
              <View className="flex-row justify-between items-baseline mb-3">
                 <Text className="text-primary text-xs font-black tracking-widest uppercase">MOVE_LIMIT</Text>
                 <Text className="text-white text-sm font-mono">12,400 <Text className="text-white/40">/ 15k</Text></Text>
              </View>
              <ProgressBar progress={0.82} color="bg-primary" />
              <View className="flex-row justify-between items-center mt-3">
                 <Text className="text-primary/60 text-[10px] uppercase italic font-bold">Status: Optimal_Flow</Text>
                 <MaterialIcons name="check-circle" color="#59f20d" size={14} />
              </View>
           </NeonCard>
        </View>

        {/* Recent Logs */}
        <View className="px-6 mt-8">
           <Text className="text-white text-lg font-bold tracking-tighter pb-4 uppercase italic">RECENT_LOGS</Text>
           <View className="flex-row gap-4">
              <View className="flex-1 bg-white/5 border border-white/10 p-4 rounded-xl">
                 <View className="h-10 w-10 bg-primary/20 rounded-lg items-center justify-center mb-3">
                    <MaterialIcons name="fitness-center" color="#59f20d" size={24} />
                 </View>
                 <Text className="text-xs text-white/60 mb-1 font-bold">STRENGTH</Text>
                 <Text className="text-lg font-bold text-white">45:00 <Text className="text-[10px] opacity-50 font-normal">MIN</Text></Text>
              </View>
              <View className="flex-1 bg-white/5 border border-white/10 p-4 rounded-xl">
                 <View className="h-10 w-10 bg-acid-pink/20 rounded-lg items-center justify-center mb-3">
                    <MaterialIcons name="speed" color="#ff00e5" size={24} />
                 </View>
                 <Text className="text-xs text-white/60 mb-1 font-bold">ENDURANCE</Text>
                 <Text className="text-lg font-bold text-white">12.4 <Text className="text-[10px] opacity-50 font-normal">KM</Text></Text>
              </View>
           </View>
        </View>
      </ScrollView>
    </View>
  );
}
