import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { clock } from '@/utils/history';
import { clockTime, defaultPlan, parsePlan, ranges, samplePlan, timeline, type IntervalPlan } from '@/utils/intervals';

const fields = [
  ['rounds', 'Rounds'],
  ['work', 'Work seconds'],
  ['rest', 'Rest seconds'],
] as const;
const color = { background: '#081319', panel: '#111f29', edge: '#344d5d', dim: '#b5c8d1', ink: '#f1faff', work: '#78f3a1', rest: '#93dfff' };
const planInput = (plan: IntervalPlan) => ({ rounds: String(plan.rounds), work: String(plan.work), rest: String(plan.rest) });
const period = (seconds: number) => clock(seconds).slice(3);

export default function Intervals() {
  const router = useRouter();
  const [input, setInput] = useState(planInput(defaultPlan));
  const [plan, setPlan] = useState<IntervalPlan | null>(null);
  const [accumulated, setAccumulated] = useState(0);
  const [start, setStart] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [sample, setSample] = useState(false);
  const parsed = parsePlan(input);
  const step = plan ? timeline(plan, clockTime(accumulated, start, now)) : null;

  useEffect(() => {
    if (start === null || step?.complete) return;
    const timer = setInterval(() => setNow(Date.now()), 150);
    return () => clearInterval(timer);
  }, [start, step?.complete]);

  function begin(next: IntervalPlan) {
    const time = Date.now();
    setPlan(next); setAccumulated(0); setNow(time); setStart(time);
  }
  function toggle() {
    const time = Date.now();
    if (start !== null) {
      setAccumulated(clockTime(accumulated, start, time));
      setStart(null);
    } else setStart(time);
    setNow(time);
  }
  function stop() {
    if (!plan) return;
    const result = timeline(plan, clockTime(accumulated, start, Date.now()));
    setStart(null);
    router.replace({ pathname: '/summary', params: {
      plan: 'intervals', seconds: Math.floor(result.activeMs / 1000), id: Date.now(),
    } });
  }
  function reset() {
    setPlan(null); setAccumulated(0); setStart(null);
  }
  const state = step?.phase === 'rest' ? color.rest : color.work;

  return <ScrollView style={style.screen} contentContainerStyle={style.scroll}>
    <View style={style.wrap}>
      <Pressable accessibilityRole="button" onPress={() => router.replace('/')} style={style.back}><Text style={style.dim}>‹ Back to CyberFit</Text></Pressable>
      <Text style={style.eyebrow}>CYBERFIT / INTERVAL DECK</Text>
      <Text style={style.title}>Work. Rest. Repeat.</Text>
      <Text style={style.dim}>Set the rhythm, then leave the counting to the timer. Minutes spent resting or paused stay out of your active log.</Text>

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
        {parsed && <Text style={style.dim}>Total {period(parsed.rounds * parsed.work + (parsed.rounds - 1) * parsed.rest)} · {period(parsed.rounds * parsed.work)} active time planned. No rest after the final round.</Text>}
      </View> : step && <View style={[style.panel, {borderColor: state}]}>
        <Text accessibilityLiveRegion="polite" style={{...style.eyebrow, color: state}}>
          {step.complete ? 'Session complete' : start === null ? 'Paused' : step.phase === 'work' ? 'Work interval' : 'Rest interval'}
        </Text>
        <Text style={style.counter}>{period(step.remaining)}</Text>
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
      <Text style={style.dim}>No account, wearable, pulse, calorie estimate, or coaching. Closing or reloading ends an unsaved timer.</Text>
    </View>
  </ScrollView>;
}

const style = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.background },
  scroll: { flexGrow: 1, alignItems: 'center', padding: 16, paddingTop: 34, paddingBottom: 32 },
  wrap: { width: '100%', maxWidth: 610, gap: 12 },
  back: { minHeight: 42, justifyContent: 'center', alignSelf: 'flex-start' },
  eyebrow: { color: color.work, fontSize: 12, fontWeight: '800', letterSpacing: 2.2 },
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
