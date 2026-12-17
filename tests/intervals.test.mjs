import test from 'node:test';
import assert from 'node:assert/strict';
import { clockTime, parsePlan, samplePlan, timeline } from '../utils/intervals.ts';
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
