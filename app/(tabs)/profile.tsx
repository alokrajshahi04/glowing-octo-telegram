import React from 'react';
import { View, Text, ScrollView, Image, Pressable, ImageBackground } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { CRTOverlay } from '@/components/CRTOverlay';
import { NeonCard } from '@/components/NeonCard';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '@/hooks/useAuth';

const PROFILE_IMG = "https://lh3.googleusercontent.com/aida-public/AB6AXuBfuwJSVFpKK44xLUaGOmOBMynwA-kxrR1sZzEZQWizA1vM3atfktpGxG1kOoH3gRKmGGvdBvV3ceQg-3c5I1ODJrnot9CxZtNZT4EtBzDZ2lce_7vVgU895-TMkCG_2tMhHtQ2y2oQC8cOaGwf9-WmPUTF_EmwcfjgEH9s1dCnzwpzEmt7ErX6wWtQnkMxxetIK4AZeOL4PrQ04TUABdUPvTWy67_U1z3EPtoANCQZX8Uk3iF0BDRC8ELTtISuBVA4PcS8RlkidQ";

export default function Profile() {
  const { user, signOut, loading } = useAuth();

  return (
    <View className="flex-1 bg-background-dark">
      <CRTOverlay />

      {/* Top Nav */}
      <View className="flex-row items-center justify-between p-6 pt-12 pb-2 bg-background-dark/80 z-20">
         <Pressable className="h-12 w-12 items-center justify-center">
            <MaterialIcons name="menu-open" color="#59f20d" size={30} />
         </Pressable>
         <View className="items-center">
            <Text className="text-white text-xs font-bold tracking-[0.4em] uppercase opacity-50">System_User</Text>
            <Text className="text-primary text-xl font-bold tracking-tighter shadow-neon">LIQUID_CYBER_01</Text>
         </View>
         <Pressable className="h-12 w-12 rounded-full bg-primary/10 border border-primary/20 items-center justify-center">
            <MaterialIcons name="settings-input-component" color="#59f20d" size={24} />
         </Pressable>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
         {/* Account Snapshot */}
         <View className="px-6 mt-4">
            <NeonCard className="gap-4">
               <View className="flex-row justify-between items-center">
                  <View>
                     <Text className="text-primary text-[10px] font-mono tracking-[0.3em] uppercase">Auth Node</Text>
                     <Text className="text-white text-lg font-black tracking-tight">{user?.name || 'Operator'}</Text>
                     <Text className="text-white/50 text-[10px] font-mono uppercase">{user?.email || 'offline@local'}</Text>
                  </View>
                  <View className="items-end">
                     <Text className="text-primary text-xs font-bold">{user ? 'SYNCED' : 'OFFLINE'}</Text>
                     <Text className="text-white/40 text-[10px] font-mono">SESSION STATUS</Text>
                  </View>
               </View>
               <Pressable
                  onPress={signOut}
                  disabled={loading}
                  className="self-start bg-acid-pink/20 border border-acid-pink/40 px-4 py-2 rounded-full active:bg-acid-pink/30">
                  <Text className="text-acid-pink text-[10px] font-bold tracking-widest uppercase">
                     {loading ? 'SIGNING OUT...' : 'SIGN OUT'}
                  </Text>
               </Pressable>
            </NeonCard>
         </View>
         {/* Avatar Section */}
         <View className="p-6 mt-4 items-center">
            <View className="relative">
               <View className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-110" />
               <View className="h-40 w-40 rounded-full overflow-hidden border-2 border-primary/30 shadow-[0_0_50px_rgba(89,242,13,0.2)] p-1">
                  <Image source={{ uri: PROFILE_IMG }} className="flex-1 rounded-full grayscale contrast-125 bg-gray-500" />
                  <LinearGradient colors={['rgba(188,19,254,0.2)', 'transparent', 'rgba(89,242,13,0.2)']} style={{ position: 'absolute', inset: 0 }} />
               </View>
               <View className="absolute -bottom-2 right-0 bg-primary px-4 py-1 rounded-full border-4 border-background-dark">
                  <Text className="text-black font-black text-sm tracking-tighter">LVL 88</Text>
               </View>
            </View>
            <View className="items-center gap-1 mt-6">
               <Text className="text-primary text-[10px] font-mono tracking-[0.3em] uppercase opacity-70">NEURAL_SYNC_EFFICIENCY</Text>
               <Text className="text-white text-4xl font-black italic tracking-tighter">98.4%</Text>
               <Text className="text-chrome-purple text-[10px] font-mono tracking-[0.2em] mt-1">[ RANK: ELITE_OPERATOR ]</Text>
            </View>
         </View>

         {/* Stats */}
         <View className="flex-row gap-4 px-6 flex-wrap">
            <NeonCard className="flex-1 min-w-[150px]">
               <View className="absolute top-2 right-2 opacity-20">
                  <MaterialIcons name="bolt" size={32} color="white" />
               </View>
               <Text className="text-primary text-[10px] font-bold tracking-[0.2em]">POWER_OUTPUT</Text>
               <Text className="text-white text-3xl font-black mt-1">2.4<Text className="text-lg">kW</Text></Text>
               <View className="w-full bg-white/10 h-1 rounded-full mt-2 overflow-hidden">
                  <View className="bg-primary h-full w-3/4 shadow-[0_0_10px_#59f20d]" />
               </View>
               <Text className="text-primary/60 text-[8px] font-mono mt-2">SYS_STABILITY: OPTIMAL</Text>
            </NeonCard>
            <NeonCard className="flex-1 min-w-[150px]">
               <View className="absolute top-2 right-2 opacity-20">
                  <MaterialIcons name="favorite" size={32} color="#bc13fe" />
               </View>
               <Text className="text-chrome-purple text-[10px] font-bold tracking-[0.2em]">PULSE_SYNC</Text>
               <Text className="text-white text-3xl font-black mt-1">162<Text className="text-lg">bpm</Text></Text>
               <View className="w-full bg-white/10 h-1 rounded-full mt-2 overflow-hidden">
                  <View className="bg-chrome-purple h-full w-4/5 shadow-[0_0_10px_#bc13fe]" />
               </View>
               <Text className="text-chrome-purple/60 text-[8px] font-mono mt-2">VAR: +/- 2.4%</Text>
            </NeonCard>
         </View>

         {/* XP Gauge */}
         <View className="flex-col gap-4 p-6 bg-primary/5 border-y border-primary/10 mt-6">
            <View className="flex-row justify-between items-end">
               <View>
                  <Text className="text-white text-xs font-bold tracking-[0.2em] uppercase">XP_STABILITY_GAUGE</Text>
                  <Text className="text-primary text-2xl font-black tracking-tighter">8,420 / 10,000</Text>
               </View>
               <Text className="text-primary text-[10px] font-mono">SYNCING...</Text>
            </View>
            <View className="rounded-full bg-white/5 h-4 p-1 border border-white/10">
               <View className="h-full rounded-full bg-gradient-to-r bg-primary shadow-[0_0_15px_rgba(89,242,13,0.5)]" style={{ width: '84%' }} />
            </View>
            <View className="flex-row justify-between">
               <Text className="text-primary/40 text-[9px] font-mono uppercase tracking-widest">Next_Objective: [OVERDRIVE]</Text>
               <Text className="text-primary/40 text-[9px] font-mono uppercase">+450%_WEEKLY</Text>
            </View>
         </View>

         {/* Stickers */}
         <View className="p-6">
            <View className="flex-row justify-between items-center mb-6">
               <Text className="text-white text-sm font-bold tracking-[0.3em] uppercase border-l-2 border-primary pl-3">Chrome_Stickers</Text>
               <Text className="text-[10px] text-primary/50 font-mono">UNLOCKED: 12/24</Text>
            </View>
            <View className="flex-row flex-wrap gap-4">
               {/* Sticker 1 */}
               <View className="h-20 w-20 rounded-xl bg-white/10 border border-white/20 items-center justify-center transform -rotate-12 overflow-hidden">
                  <LinearGradient colors={['#e2e8f0', '#94a3b8']} style={{ position: 'absolute', inset: 0 }} />
                  <MaterialIcons name="local-fire-department" size={32} color="black" />
               </View>
               {/* Sticker 2 */}
               <View className="h-20 w-20 rounded-full bg-white/5 border-2 border-white/10 items-center justify-center transform rotate-6">
                  <MaterialIcons name="workspace-premium" size={32} color="white" style={{ opacity: 0.5 }} />
               </View>
               {/* Sticker 3 */}
               <View className="h-20 w-20 rounded-full bg-white/10 border border-white/20 items-center justify-center transform rotate-3 overflow-hidden">
                  <LinearGradient colors={['#e2e8f0', '#94a3b8']} style={{ position: 'absolute', inset: 0 }} />
                  <MaterialIcons name="electric-bolt" size={32} color="black" />
               </View>
                {/* Sticker 4 */}
               <View className="h-20 w-20 rounded-xl bg-white/5 border border-primary/20 items-center justify-center transform -rotate-6">
                  <MaterialIcons name="timer" size={32} color="#59f20d" style={{ opacity: 0.5 }} />
               </View>
            </View>
         </View>

         {/* Footer Log */}
         <View className="p-6 bg-black/40 border-t border-primary/10 mt-4">
            <View className="gap-2">
               <View className="flex-row justify-between border-b border-primary/5 pb-1">
                  <Text className="text-[8px] font-mono text-primary/40 uppercase tracking-widest">&gt; CORE_INIT_SEQUENCE</Text>
                  <Text className="text-[8px] font-mono text-primary uppercase">OK</Text>
               </View>
               <View className="flex-row justify-between border-b border-primary/5 pb-1">
                  <Text className="text-[8px] font-mono text-primary/40 uppercase tracking-widest">&gt; BIOMETRIC_ENCRYPTION</Text>
                  <Text className="text-[8px] font-mono text-primary uppercase">ACTIVE</Text>
               </View>
               <View className="flex-row justify-between">
                  <Text className="text-[8px] font-mono text-primary/40 uppercase tracking-widest">&gt; LAST_SYNC_LOCATION</Text>
                  <Text className="text-[8px] font-mono text-chrome-purple uppercase">NEO-TOKYO_JP</Text>
               </View>
            </View>
         </View>
      </ScrollView>
    </View>
  );
}
