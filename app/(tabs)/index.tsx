import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { Link, useFocusEffect } from 'expo-router';
import { clearHistory, recent, clock, workouts, type Log } from '@/utils/history';
import { CRTOverlay } from '@/components/CRTOverlay';
import { GlitchText } from '@/components/GlitchText';

import { NeonCard } from '@/components/NeonCard';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function Dashboard() {
  const [logs, setLogs] = React.useState<Log[]>([]);
  const [error, setError] = React.useState(false);
  const [confirm, setConfirm] = React.useState(false);
  useFocusEffect(React.useCallback(() => {
    let active = true;
    setConfirm(false);
    recent().then(data => {
      if (active) { setLogs(data); setError(false); }
    }).catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, []));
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
              <Text className="text-[10px] text-primary font-bold tracking-widest uppercase opacity-70">ON THIS DEVICE</Text>
              <GlitchText text="CYBERFIT" size="text-lg" />
            </View>
         </View>
         <Link href="/library" accessibilityLabel="Workout library" className="p-2">
            <MaterialIcons name="fitness-center" color="#59f20d" size={20} />
         </Link>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Hero Section: Liquid Portal */}
        <View className="items-center justify-center py-10 relative">
           {/* Decorative elements */}
           <View className="absolute top-10 left-10 h-12 w-12 border-2 border-primary rounded-full opacity-20" />
           <View className="absolute bottom-20 right-5 h-16 w-16 border border-acid-pink rounded-lg rotate-45 opacity-20" />

           <Link href="/workout" asChild>
              <Pressable accessibilityLabel="Start workout" className="active:scale-105 transition-transform">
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

        <View className="px-6 pb-5">
          <Link href={('/intervals' as never)} asChild>
            <Pressable accessibilityRole="button" className="bg-chrome-dark border border-primary/50 rounded-xl p-4">
              <Text className="text-primary text-xs tracking-widest font-bold">CUSTOM TIMER / WORK + REST</Text>
              <Text className="text-white text-lg font-bold mt-1">Open Interval Deck</Text>
              <Text className="text-white/75 mt-1">Set rounds, work and rest. Save active time only.</Text>
            </Pressable>
          </Link>
        </View>

        <View className="px-6 gap-3">
          <Text className="text-primary text-sm font-black tracking-widest">RECENT_LOGS / {logs.length}</Text>
          {error && <Text className="text-acid-pink">Could not access local history.</Text>}
          {!logs.length && !error && <Text className="text-white/70">Your saved sessions will appear here.</Text>}
          {logs.map(log => <NeonCard key={log.id}>
            <View className="flex-row justify-between items-center">
              <Text className="font-bold text-white text-lg">{workouts[log.workout].title}</Text>
              <Text className="font-mono text-primary">{clock(log.seconds)}</Text>
            </View>
            <Text className="text-white/60 mt-2">{new Date(log.id).toLocaleString()}</Text>
          </NeonCard>)}
          {!!logs.length && <Pressable accessibilityRole="button" className="py-3" onPress={async () => {
            if (!confirm) return setConfirm(true);
            try { await clearHistory(); setLogs([]); setError(false); }
            catch { setError(true); }
            finally { setConfirm(false); }
          }}><Text className="text-white/70">{confirm ? 'Confirm: delete all saved sessions' : 'Clear local history'}</Text></Pressable>}
          {confirm && <Pressable accessibilityRole="button" onPress={() => setConfirm(false)}><Text className="text-primary">Cancel</Text></Pressable>}
        </View>
      </ScrollView>
    </View>
  );
}
