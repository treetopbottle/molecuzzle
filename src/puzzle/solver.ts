// Finds the solutions of a puzzle: Bond orders for the Slots such
// that every Atom has exactly its valence, with its hydrogens and halogens, no Bonds
// cross, and all Atoms join into one Molecule.
import { MAX_ORDER, room } from "./elements.ts";
import type { ElementSymbol, Halogen } from "./api.ts";
import { findSlots, crossings, connected, type Point } from "./grid.ts";

/**
 * The solutions, each as an order per Slot, up to limit of them. An Atom's
 * h, its hydrogens, is 0 if left out, and its halogens are none.
 */
export function solve(atoms: (Point & { el: ElementSymbol; h?: number; halogens?: readonly Halogen[] })[], limit = 2): number[][] {
  const slots = findSlots(atoms);
  const cross = crossings(atoms, slots);
  const need = atoms.map(room);
  const order = slots.map(() => 0);
  // Slots not yet decided, per Atom, to prune Atoms that can't be filled.
  const open = atoms.map((_, i) => slots.filter(e => e.a === i || e.b === i).length);
  const solutions: number[][] = [];

  function fillable(i: number): boolean {
    return need[i] <= open[i] * MAX_ORDER;
  }

  function step(k: number): void {
    if (solutions.length >= limit) return;
    if (k === slots.length) {
      if (need.every(n => n === 0) && connected(atoms.length, slots, order)) solutions.push([...order]);
      return;
    }
    const { a, b } = slots[k];
    open[a]--; open[b]--;
    const blocked = cross[k].some(j => j < k && order[j]);
    const most = blocked ? 0 : Math.min(MAX_ORDER, need[a], need[b]);
    for (let o = most; o >= 0; o--) {
      need[a] -= o; need[b] -= o;
      if (fillable(a) && fillable(b)) { order[k] = o; step(k + 1); }
      need[a] += o; need[b] += o;
    }
    order[k] = 0;
    open[a]++; open[b]++;
  }

  step(0);
  return solutions;
}
