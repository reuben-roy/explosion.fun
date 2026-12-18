import { expect, test } from 'vitest';
import { duel } from '../src/components/site/duel';

test('the duel loops back to the same guard without a jump', () => {
  expect(duel[0].at).toBe(0);
  expect(duel.at(-1)).toEqual({ ...duel[0], at: 100 });
  for (const [index, frame] of duel.slice(1).entries()) {
    expect(frame.at).toBeGreaterThan(duel[index].at);
  }
});

test('each spark sits on both blades, beyond the guards and short of the tips', () => {
  const hits = duel.filter((frame) => frame.spark[0]);
  expect(hits.length).toBeGreaterThan(0);
  for (const {
    left,
    right,
    spark: [x, y],
  } of hits) {
    for (const fighter of [left, right]) {
      const radians = (fighter.angle * Math.PI) / 180;
      const dx = (fighter === left ? x : 240 - x) - fighter.grip[0];
      const dy = y - fighter.grip[1];
      const along = dx * Math.cos(radians) + dy * Math.sin(radians);
      const across = dy * Math.cos(radians) - dx * Math.sin(radians);
      expect(along).toBeGreaterThan(6);
      expect(along).toBeLessThan(48);
      expect(Math.abs(across)).toBeLessThan(1);
    }
  }
});
