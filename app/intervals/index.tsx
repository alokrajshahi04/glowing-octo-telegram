import React, { useEffect, useRef, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { clock } from '@/utils/history';
import { clockTime, defaultPlan, duration, INTERVAL_CHECKPOINT_KEY, parsePlan, readCheckpoint, ranges, samplePlan, timeline, type IntervalPlan } from '@/utils/intervals';

const fields = [
  ['rounds', 'Rounds'],
  ['work', 'Work seconds'],
  ['rest', 'Rest seconds'],
] as const;
const color = { background: '#081319', panel: '#111f29', edge: '#344d5d', dim: '#b5c8d1', ink: '#f1faff', work: '#78f3a1', rest: '#93dfff' };
const planInput = (plan: IntervalPlan) => ({ rounds: String(plan.rounds), work: String(plan.work), rest: String(plan.rest) });


export default function Intervals() {
  const router = useRouter();
  const [input, setInput] = useState(planInput(defaultPlan));
  const [plan, setPlan] = useState<IntervalPlan | null>(null);
  const [accumulated, setAccumulated] = useState(0);
  const [start, setStart] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [sample, setSample] = useState(false);
  const [restored, setRestored] = useState(false);
  const [canRecover, setCanRecover] = useState(false);
  const [checkedStorage, setCheckedStorage] = useState(false);
  const lastCheckpoint = useRef('');
  const parsed = parsePlan(input);
  const step = plan ? timeline(plan, clockTime(accumulated, start, now)) : null;

  useEffect(() => {
    if (start === null || step?.complete) return;
    const timer = setInterval(() => setNow(Date.now()), 150);
    return () => clearInterval(timer);
  }, [start, step?.complete]);

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;
    try {
      const raw = window.sessionStorage.getItem(INTERVAL_CHECKPOINT_KEY);
      const recovered = readCheckpoint(raw);
      if (raw && !recovered) window.sessionStorage.removeItem(INTERVAL_CHECKPOINT_KEY);
      if (recovered) {
        setInput(planInput(recovered.plan));
        setPlan(recovered.plan);
        setAccumulated(recovered.elapsed);
        setRestored(true);
      }
      setCanRecover(true);
    } catch { setCanRecover(false); }
    finally { setCheckedStorage(true); }
  }, []);

  function clearCheckpoint() {
    lastCheckpoint.current = '';
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;
    try { window.sessionStorage.removeItem(INTERVAL_CHECKPOINT_KEY); }
    catch { setCanRecover(false); }
  }

  function writeCheckpoint(next: IntervalPlan, elapsed: number) {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;
    const snapshot = JSON.stringify({ version: 1, plan: next, elapsed });
    if (lastCheckpoint.current === snapshot) return;
    try {
      window.sessionStorage.setItem(INTERVAL_CHECKPOINT_KEY, snapshot);
      lastCheckpoint.current = snapshot;
      setCanRecover(true);
    } catch { setCanRecover(false); }
  }

  const checkpointSeconds = plan ? Math.floor(clockTime(accumulated, start, now) / 1000) : 0;
  useEffect(() => {
    if (plan && checkedStorage) writeCheckpoint(plan, checkpointSeconds * 1000);
  }, [plan, checkedStorage, checkpointSeconds]);

  useEffect(() => {
    if (!plan || Platform.OS !== 'web' || typeof window === 'undefined') return;
    // Save precise elapsed time before a reload, not the old absolute start.
    const freeze = () => writeCheckpoint(plan, clockTime(accumulated, start, Date.now()));
    window.addEventListener('pagehide', freeze);
    return () => window.removeEventListener('pagehide', freeze);
  }, [plan, accumulated, start]);

  function begin(next: IntervalPlan) {
    setRestored(false);
    writeCheckpoint(next, 0);
    const time = Date.now();
    setPlan(next); setAccumulated(0); setNow(time); setStart(time);
  }
  function toggle() {
    const time = Date.now();
    if (start !== null) {
      setAccumulated(clockTime(accumulated, start, time));
      setStart(null);
    } else { setRestored(false); setStart(time); }
    setNow(time);
  }
  function stop() {
    if (!plan) return;
    const result = timeline(plan, clockTime(accumulated, start, Date.now()));
    setStart(null);
    setPlan(null);
    clearCheckpoint();
    router.replace({ pathname: '/summary', params: {
      plan: 'intervals', seconds: Math.floor(result.activeMs / 1000), id: Date.now(),
    } });
  }
  function reset() {
    setPlan(null); setAccumulated(0); setStart(null); setRestored(false); clearCheckpoint();
  }
  const state = step?.phase === 'rest' ? color.rest : color.work;

  return <ScrollView style={style.screen} contentContainerStyle={style.scroll}>
    <View style={style.wrap}>
      <Pressable accessibilityRole="button" onPress={() => {
        if (plan) writeCheckpoint(plan, clockTime(accumulated, start, Date.now()));
        router.replace('/');
      }} style={style.back}><Text style={style.dim}>‹ Back to CyberFit</Text></Pressable>
      <Text style={style.eyebrow}>CYBERFIT / INTERVAL DECK</Text>
      <Text style={style.title}>Work. Rest. Repeat.</Text>
      <Text style={style.dim}>Build a work/rest session you can finish without watching the clock. Rest and pauses do not count toward active time.</Text>

      {!plan ? <View style={style.panel}>
        <Text style={style.heading}>Plan your rounds</Text>
        <View style={style.fields}>
          {fields.map(([id, label]) => <View style={style.field} key={id}>
            <Text style={style.label}>{label}</Text>
            <TextInput accessibilityLabel={label} inputMode="numeric" maxLength={4} style={style.input} value={input[id]}
              onChangeText={text => { setInput(old => ({...old, [id]: text})); setSample(false); }} />
            <Text style={style.dim}>{ranges[id][0]}–{ranges[id][1]}</Text>
          </View>)}
        </View>
        {sample && <Text style={style.dim}>Sample for preview: 3 seconds work, 2 seconds rest. Not a training recommendation.</Text>}
        <View style={style.buttons}>
          <Pressable accessibilityRole="button" style={style.button} onPress={() => { setInput(planInput(samplePlan)); setSample(true); }}>
            <Text style={style.buttonText}>Load 13-second demo</Text>
          </Pressable>
          <Pressable accessibilityRole="button" disabled={!parsed} onPress={() => parsed && begin(parsed)}
            style={[style.button, style.primary, !parsed && style.disabled]}>
            <Text style={style.primaryText}>Start intervals</Text>
          </Pressable>
        </View>
        {!parsed && <Text accessibilityLiveRegion="polite" style={style.dim}>Use whole seconds within the ranges above to start.</Text>}
        {parsed && <Text style={style.dim}>Total {duration(parsed.rounds * parsed.work + (parsed.rounds - 1) * parsed.rest)} · {duration(parsed.rounds * parsed.work)} active time planned. No rest after the final round.</Text>}
      </View> : step && <View style={[style.panel, {borderColor: state}]}>
        <Text accessibilityLiveRegion="polite" style={{...style.eyebrow, color: state}}>
          {step.complete ? 'Session complete' : (start === null ? 'Paused · ' : '') + (step.phase === 'work' ? 'Work interval' : 'Rest interval')}
        </Text>
        <Text style={style.counter}>{duration(step.remaining)}</Text>
        {restored && <Text accessibilityLiveRegion="polite" style={style.recovered}>Restored from this tab. Time away was not counted. Resume when you’re ready.</Text>}
        <View style={style.track}>
          <View style={[style.fill, {width: (step.progress*100) + '%' as `${number}%`, backgroundColor: state}]} />
        </View>
        <Text style={style.dim}>Round {step.round} of {plan.rounds} · {clock(Math.floor(step.activeMs/1000))} active so far</Text>
        <View style={style.buttons}>
          {!step.complete && <Pressable accessibilityRole="button" style={style.button} onPress={toggle}><Text style={style.buttonText}>{start !== null ? 'Pause intervals' : 'Resume intervals'}</Text></Pressable>}
          <Pressable accessibilityRole="button" style={[style.button, style.primary]} onPress={stop}><Text style={style.primaryText}>{step.complete ? 'Review session' : 'End and review'}</Text></Pressable>
        </View>
        <Pressable accessibilityRole="button" style={style.back} onPress={reset}><Text style={style.dim}>Discard and reset</Text></Pressable>
      </View>}
      <Text style={style.dim}>No account, sensors, calorie estimates or coaching. {canRecover
        ? 'Refresh this tab to reopen the timer paused. Closing the tab clears the checkpoint. Session history is separate.'
        : 'This timer is temporary. Leaving or reloading can end it without saving.'}</Text>
    </View>
  </ScrollView>;
}

const style = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.background },
  scroll: { flexGrow: 1, alignItems: 'center', padding: 16, paddingTop: 34, paddingBottom: 32 },
  wrap: { width: '100%', maxWidth: 610, gap: 12 },
  back: { minHeight: 42, justifyContent: 'center', alignSelf: 'flex-start' },
  eyebrow: { color: color.work, fontSize: 12, fontWeight: '800', letterSpacing: 2.2 },
  recovered: { color: color.ink, backgroundColor: '#233c41', padding: 12, borderRadius: 10, lineHeight: 20 },
  title: { color: color.ink, fontSize: 43, fontWeight: '900', letterSpacing: -2, lineHeight: 46 },
  dim: { color: color.dim, fontSize: 14, lineHeight: 20 },
  panel: { backgroundColor: color.panel, borderWidth: 1, borderColor: color.edge, borderRadius: 22, gap: 15, padding: 17 },
  heading: { color: color.ink, fontWeight: '800', fontSize: 21 },
  fields: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  field: { flexGrow: 1, flexBasis: 76, gap: 5 },
  label: { color: color.ink, fontSize: 13, fontWeight: '600' },
  input: { width: '100%', color: color.ink, backgroundColor: color.background, borderRadius: 10, borderWidth: 1, borderColor: color.edge, minHeight: 45, padding: 9 },
  buttons: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  button: { minHeight: 46, justifyContent: 'center', borderWidth: 1, borderColor: color.edge, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8 },
  buttonText: { color: color.ink, fontWeight: '700' },
  primary: { backgroundColor: color.work },
  primaryText: { color: '#102116', fontWeight: '800' },
  disabled: { opacity: 0.4 },
  counter: { color: color.ink, fontSize: 72, fontWeight: '900', fontVariant: ['tabular-nums'] },
  track: { height: 7, borderRadius: 6, overflow: 'hidden', backgroundColor: color.edge },
  fill: { height: 7, borderRadius: 6 },
});
