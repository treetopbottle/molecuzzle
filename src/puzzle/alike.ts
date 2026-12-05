// How alike the layouts of two Puzzles are (Generate.06). The game doesn't use
// it: scripts/candidates.ts and the test of Puzzle.10 do (decision 0038).
import { room } from "./elements.ts";
import type { Puzzle } from "./api.ts";

type Atoms = Puzzle["atoms"];

/** The 8 ways to turn and flip a point: each swaps r and c or not, and negates either. */
const WAYS: ((r: number, c: number) => [number, number])[] = [
  (r, c) => [r, c], (r, c) => [r, -c], (r, c) => [-r, c], (r, c) => [-r, -c],
  (r, c) => [c, r], (r, c) => [c, -r], (r, c) => [-c, r], (r, c) => [-c, -r],
];

const need = ([el, , , h, halogens = []]: Atoms[number]) => room({ el, h, halogens });

/**
 * The most points at which both layouts have an Atom of the same need, with
 * b turned and flipped in all 8 ways and shifted to every place where an Atom
 * of b lies on an Atom of a. The need is the valence minus the hydrogens and
 * halogens (decision 0036).
 */
export function sharedPoints(a: Atoms, b: Atoms): number {
  // a's needs in an array per row, 0 where it has no Atom.
  const rows = Math.max(...a.map(x => x[1])) + 1, cols = Math.max(...a.map(x => x[2])) + 1;
  const grid = Array.from({ length: rows }, () => new Array<number>(cols).fill(0));
  for (const x of a) grid[x[1]][x[2]] = need(x);
  const needsA = a.map(need), needsB = b.map(need);

  let best = 0;
  for (const way of WAYS) {
    const points = b.map(([, r, c]) => way(r, c));
    // The shifts already counted, as many pairs of Atoms give the same one.
    // A shift is less than 64 points either way, as a layout has fewer rows and columns.
    const seen = new Set<number>();
    a.forEach((x, i) => points.forEach(([r, c], j) => {
      if (needsA[i] !== needsB[j]) return; // a shift with no such pair shares no points
      const dr = x[1] - r, dc = x[2] - c, key = (dr + 64) * 128 + dc + 64;
      if (seen.has(key)) return;
      seen.add(key);
      let n = 0;
      for (let k = 0; k < points.length; k++) {
        const pr = points[k][0] + dr, pc = points[k][1] + dc;
        if (pr >= 0 && pr < rows && pc >= 0 && pc < cols && grid[pr][pc] === needsB[k]) n++;
      }
      if (n > best) best = n;
    }));
  }
  return best;
}

/**
 * Whether two layouts are look-alikes: they share more than half of the Atoms
 * of the larger one, and also at least 10 points or all its points but one
 * (decision 0038).
 */
export function lookAlike(a: Atoms, b: Atoms): boolean {
  return alikeBy(sharedPoints(a, b), Math.max(a.length, b.length));
}

/** Whether two layouts that share these points are look-alikes, with n Atoms in the larger one. */
export const alikeBy = (shared: number, n: number): boolean => shared > n / 2 && (shared >= 10 || shared >= n - 1);
