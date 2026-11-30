// Where Bonds can go on a Grid: between an Atom and its nearest Atom to the
// right, and its nearest Atom below.
import type { Slot } from "./api.ts";

/** Where an Atom is on the Grid: its row and column. */
export interface Point {
  r: number;
  c: number;
}

export function findSlots(atoms: Point[]): Slot[] {
  const slots: Slot[] = [];
  atoms.forEach((a, i) => {
    let right = -1, down = -1;
    atoms.forEach((b, j) => {
      if (b.r === a.r && b.c > a.c && (right < 0 || b.c < atoms[right].c)) right = j;
      if (b.c === a.c && b.r > a.r && (down < 0 || b.r < atoms[down].r)) down = j;
    });
    if (right >= 0) slots.push({ a: i, b: right, horizontal: true });
    if (down >= 0) slots.push({ a: i, b: down, horizontal: false });
  });
  return slots;
}

/** Whether two Slots cross each other between their Atoms. */
export function crosses(atoms: Point[], e: Slot, f: Slot): boolean {
  if (e.horizontal === f.horizontal) return false;
  const h = e.horizontal ? e : f, v = e.horizontal ? f : e;
  const r = atoms[h.a].r, c = atoms[v.a].c;
  return c > atoms[h.a].c && c < atoms[h.b].c && r > atoms[v.a].r && r < atoms[v.b].r;
}

/** For each Slot, the indexes of the Slots it crosses. */
export function crossings(atoms: Point[], slots: Slot[]): number[][] {
  return slots.map(e => slots.flatMap((f, j) => (crosses(atoms, e, f) ? [j] : [])));
}

/** Whether the Bonds with order > 0 join all Atoms into one piece. */
export function connected(atomCount: number, slots: Slot[], order: number[]): boolean {
  if (atomCount === 0) return true;
  const seen = new Set([0]), queue = [0];
  for (let u = queue.pop(); u !== undefined; u = queue.pop()) {
    slots.forEach((e, k) => {
      if (!order[k] || (e.a !== u && e.b !== u)) return;
      const v = e.a === u ? e.b : e.a;
      if (!seen.has(v)) { seen.add(v); queue.push(v); }
    });
  }
  return seen.size === atomCount;
}
