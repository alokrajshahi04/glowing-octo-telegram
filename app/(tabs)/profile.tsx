import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { NeonCard } from '@/components/NeonCard';
import { ProgressBar } from '@/components/ProgressBar';
import { workouts, recent, clock, type Log } from '@/utils/history';

export default function Profile() {
  const [logs, setLogs] = React.useState<Log[]>([]);
  const [error, setError] = React.useState(false);
  useFocusEffect(React.useCallback(() => {
    let active = true;
    recent().then(data => {
      if (active) { setLogs(data); setError(false); }
    }).catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, []));
  const total = logs.reduce((time, row) => time + row.seconds, 0);
  return <ScrollView className="flex-1 bg-background-dark" contentContainerStyle={{padding: 24, paddingTop: 64, paddingBottom: 125}}>
    <Text className="text-primary text-sm font-mono tracking-widest">LOCAL_PROFILE</Text>
    <View className="items-center my-8">
      <MaterialIcons name="bolt" size={60} color="#59f20d" />
      <Text className="text-white text-4xl font-mono my-2">{clock(total)}</Text>
      <Text className="text-primary font-bold text-lg">{logs.length} {logs.length === 1 ? 'session' : 'sessions'}</Text>
      <Text className="text-white/60 text-sm mt-2">Active time · last 30 saved sessions</Text>
    </View>
    {error && <Text accessibilityRole="alert" className="text-acid-pink">Cannot read workout history.</Text>}
    <View className="gap-3">
      {Object.entries(workouts).map(([id, workout]) => {
        const seconds = logs.filter(log => log.workout === id).reduce((time, row) => time + row.seconds, 0);
        return <NeonCard key={id}>
          <View className="flex-row justify-between mb-3">
            <Text className="text-white font-bold">{workout.title}</Text>
            <Text className="text-primary font-mono">{clock(seconds)}</Text>
          </View>
          <ProgressBar progress={total ? seconds / total : 0} />
        </NeonCard>;
      })}
    </View>
    <Text className="text-white/60 text-xs mt-5">Bars show each workout’s share of active time. No wearable or account connected. Clear history from the dashboard.</Text>
  </ScrollView>;
}
