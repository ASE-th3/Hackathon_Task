function findMissingRanges(frames: number[]) {
  if (!frames.length) return { gaps: [], longest_gap: null, missing_count: 0 };

  const arr = frames.slice();
  sort(arr);

  const minExpected = 1;

  const gaps: [number, number][] = [];

  if (arr[0] > minExpected) {
    gaps.push([minExpected, arr[0] - 1]);
  }

  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i + 1] > arr[i] + 1) {
      gaps.push([arr[i] + 1, arr[i + 1] - 1]);
    }
  }

  let longest_gap: [number, number] | null = null;
  let missing_count = 0;

  for (const [s, e] of gaps) {
    const len = e - s + 1;
    missing_count += len;
    if (!longest_gap || len > (longest_gap[1] - longest_gap[0] + 1)) {
      longest_gap = [s, e];
    }
  }

  return { gaps, longest_gap, missing_count };
}

function sort(arr: number[], left = 0, right = arr.length - 1): void {
  if (left >= right) return;

  const pivot = arr[Math.floor((left + right) / 2)];
  let i = left;
  let j = right;

  while (i <= j) {
    while (arr[i] < pivot) i++;
    while (arr[j] > pivot) j--;
    if (i <= j) {
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
      i++;
      j--;
    }
  }
  if (left < j) sort(arr, left, j);
  if (i < right) sort(arr, i, right);
}
const arr = [4, 3, 5, 1, 12, 13, 14, 15];
console.log(findMissingRanges(arr));
