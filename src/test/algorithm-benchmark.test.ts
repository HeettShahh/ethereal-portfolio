import { describe, expect, it } from 'vitest';
import { createDataset, measureInsertion, measureMerge } from '@/lib/algorithm-benchmark';

describe('Lab operation measurements', () => {
  it('runs both algorithms on the same input without mutating it', () => {
    const input = [4, 1, 3, 2, 2];
    const original = [...input];
    expect(measureInsertion(input).sorted).toEqual([1, 2, 2, 3, 4]);
    expect(measureMerge(input).sorted).toEqual([1, 2, 2, 3, 4]);
    expect(input).toEqual(original);
  });
  it('counts sorted and reverse-sorted insertion comparisons accurately', () => {
    expect(measureInsertion([1, 2, 3, 4]).comparisons).toBe(3);
    expect(measureInsertion([4, 3, 2, 1]).comparisons).toBe(6);
  });
  it('counts merge comparisons and output writes', () => {
    const result = measureMerge([4, 3, 2, 1]);
    expect(result.comparisons).toBe(4);
    expect(result.writes).toBe(8);
  });
  it('provides reproducible permutations for every offered size', () => {
    for (const size of [16, 32, 64, 128, 256]) {
      expect(measureMerge(createDataset(size, 'mixed')).sorted).toEqual(createDataset(size, 'ascending'));
      expect(createDataset(size, 'descending')[0]).toBe(size);
    }
  });
});