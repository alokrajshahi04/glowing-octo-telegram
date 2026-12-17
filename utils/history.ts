import AsyncStorage from '@react-native-async-storage/async-storage';

export const workouts = {
  intervals: { title: 'Interval session', minutes: 0 },
  free: { title: 'Free session', minutes: 0 },
  strength: { title: 'Hyper Pump', minutes: 60 },
  cardio: { title: 'Cyber-Cardio', minutes: 45 },
  core: { title: 'Glitch Core', minutes: 20 },
  mix: { title: 'Mixed session', minutes: 45 },
};
export type WorkoutId = keyof typeof workouts;
export type Log = { id: number; seconds: number; workout: WorkoutId };
const key = 'cyberfit:sessions:v1';

export function workoutId(value: unknown): WorkoutId {
  return typeof value === 'string' && Object.hasOwn(workouts, value) ? value as WorkoutId : 'free';
}
export function clock(seconds: number) {
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map(n => String(n).padStart(2, '0')).join(':');
}
export async function recent(): Promise<Log[]> {
  const value: unknown = JSON.parse((await AsyncStorage.getItem(key)) ?? '[]');
  if (!Array.isArray(value)) throw new Error('Invalid session history');
  return value.filter(row => row && Number.isSafeInteger(row.id) && row.id > 0 &&
    Number.isSafeInteger(row.seconds) && row.seconds >= 0 &&
    workoutId(row.workout) === row.workout);
}
export async function saveLog(log: Log) {
  const list = await recent();
  const next = [log, ...list.filter(item => item.id !== log.id)].slice(0, 30);
  await AsyncStorage.setItem(key, JSON.stringify(next));
}
export function clearHistory() {
  return AsyncStorage.removeItem(key);
}
