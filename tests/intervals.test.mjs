import { readCheckpoint } from "../utils/intervals.ts";
import test from 'node:test';
import assert from 'node:assert/strict';
import { clockTime, duration, parsePlan, samplePlan, timeline } from '../utils/intervals.ts';
test('clock excludes pauses and handles backwards timestamps', () => {
  assert.equal(clockTime(1700, null, 9134), 1700);
  assert.equal(clockTime(1700, 9000, 9134), 1834);
  assert.equal(clockTime(1700, 9100, 9000), 1700);
});
test('sample transitions work→rest→work and keeps rest out of active time', () => {
  assert.equal(timeline(samplePlan, 2999).phase, 'work');
  assert.equal(timeline(samplePlan, 3000).phase, 'rest');
  assert.equal(timeline(samplePlan, 4999).activeMs, 3000);
  assert.equal(timeline(samplePlan, 5000).round, 2);
  assert.equal(timeline(samplePlan, 13000).complete, true);
  assert.equal(timeline(samplePlan, 90000).activeMs, 9000);
});
test('one round and zero rest end at the expected boundary', () => {
  assert.equal(timeline({ rounds: 1, work: 9, rest: 800 }, 9000).complete, true);
  assert.equal(timeline({ rounds: 3, work: 9, rest: 0 }, 9000).round, 2);
  assert.equal(timeline({ rounds: 3, work: 9, rest: 0 }, 9000).activeMs, 9000);
});
test('rejects decimals, missing fields, excessive values and malformed records', () => {
  for (const bad of [{rounds:'20.1',work:'3',rest:'2'}, {rounds:'5',work:'2',rest:'2'}, {rounds:'31',work:'60',rest:'2'}, {rounds:'3',work:'60',rest:'601'}, {rounds:'3',work:'3',other:'3'}]) {
    assert.equal(parsePlan(bad), null);
  }
  assert.deepEqual(parsePlan({rounds:'3',work:'3',rest:'2'}), samplePlan);
});

test('long plans preserve hours and short countdowns stay compact', () => {
  assert.equal(duration(13), '00:13');
  assert.equal(duration(4325), '01:12:05');
});

test("recovery uses only bounded elapsed time and rejects corrupt or impossible data", () => {
  const plan = {rounds: 3, work: 3, rest: 2};
  const v = elapsed => JSON.stringify({ version: 1, plan, elapsed });
  assert.deepEqual(readCheckpoint(v(4100)), {plan, elapsed: 4100});
  assert.deepEqual(readCheckpoint(v(999999)), {plan, elapsed: 13000});
  assert.equal(readCheckpoint(v(-1)), null);
  assert.equal(readCheckpoint("{not json:"), null);
  assert.equal(readCheckpoint(JSON.stringify({ version: 1, plan: {rounds: 120, work: 10, rest: 2}, elapsed: 0 })), null);
});
