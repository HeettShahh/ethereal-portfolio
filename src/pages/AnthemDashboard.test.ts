import { describe, it, expect } from 'vitest';
import { levelFor } from './AnthemDashboard';
describe('congestion levels', () => {
  it('under half capacity is free flow', () => expect(levelFor(0.4)).toBe('Free flow'));
  it('95% or more of capacity is gridlock', () => expect(levelFor(0.95)).toBe('Gridlock'));
  it('80% of capacity is heavy', () => expect(levelFor(0.8)).toBe('Heavy'));
});
