export type DatasetOrder = 'mixed' | 'ascending' | 'descending';
export interface SortMeasurement { name: string; sorted: number[]; comparisons: number; writes: number }

export function createDataset(size: number, order: DatasetOrder): number[] {
  const values = Array.from({ length: size }, (_, i) => i + 1);
  if (order === 'ascending') return values;
  if (order === 'descending') return values.reverse();
  return values.map((_, i) => ((i * 37 + 11) % size) + 1);
}

export function measureInsertion(input: number[]): SortMeasurement {
  const sorted = [...input];
  let comparisons = 0;
  let writes = 0;
  for (let i = 1; i < sorted.length; i++) {
    const value = sorted[i];
    let j = i - 1;
    while (j >= 0) {
      comparisons++;
      if (sorted[j] <= value) break;
      sorted[j + 1] = sorted[j];
      writes++;
      j--;
    }
    sorted[j + 1] = value;
    writes++;
  }
  return { name: 'Insertion sort', sorted, comparisons, writes };
}

export function measureMerge(input: number[]): SortMeasurement {
  let comparisons = 0;
  let writes = 0;
  const sort = (values: number[]): number[] => {
    if (values.length <= 1) return [...values];
    const midpoint = Math.floor(values.length / 2);
    const left = sort(values.slice(0, midpoint));
    const right = sort(values.slice(midpoint));
    const output: number[] = [];
    let i = 0;
    let j = 0;
    while (i < left.length && j < right.length) {
      comparisons++;
      output.push(left[i] <= right[j] ? left[i++] : right[j++]);
      writes++;
    }
    while (i < left.length) { output.push(left[i++]); writes++; }
    while (j < right.length) { output.push(right[j++]); writes++; }
    return output;
  };
  const sorted = sort(input);
  return { name: 'Merge sort', sorted, comparisons, writes };
}