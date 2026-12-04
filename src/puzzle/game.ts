// The state of one puzzle being played: Bond orders, undo history and its
// status. No DOM, and no text for the Player: the UI words the statuses and
// reasons.
import type { Bonds, ChangeResult, Counts, Game, Puzzle, Saved, Status } from "./api.ts";
import { ELEMENTS, MAX_ORDER } from "./elements.ts";
import { crosses, connected, findSlots } from "./grid.ts";

export const UNDO_LIMIT = 100;

/**
 * A Puzzle being played. It starts with no Bonds, or where it was left:
 * { bonds, undo } as saved() gave them, of the shape the schema says, as
 * Storage checks it. If those Bonds, or any in its history, can't be on the
 * Grid, it starts with no Bonds and nothing to undo. A solved Puzzle Progress
 * starts with nothing to undo, since solving ends the undo history. It never
 * starts with the solution shown.
 */
export function createGame(puzzle: Puzzle, { bonds: left, undo: past = [] }: Partial<Saved> = {}): Game {
  // An Atom's hydrogens are bonded from the start (Puzzle.07).
  const atoms = puzzle.atoms.map(([el, r, c, h]) => ({ el, r, c, h }));
  /** The Bonds an Atom takes from other Atoms: its valence minus its hydrogens. */
  const room = (i: number) => ELEMENTS[atoms[i].el].valence - atoms[i].h;
  const slots = findSlots(atoms);
  const empty = () => slots.map(() => 0);

  const bondCount = (i: number, o: number[]) => slots.reduce((t, e, k) => t + (e.a === i || e.b === i ? o[k] : 0), 0);

  /**
   * Bonds as a Bond order per Slot, or null if they can't be on the Grid: a
   * Bond in no Slot, a pair bonded twice, or Bonds that cross. Their shape was
   * checked by whoever stored them.
   */
  function orders(bonds: Bonds): number[] | null {
    const o = empty();
    for (const [a, b, n] of bonds) {
      const k = slots.findIndex(e => e.a === a && e.b === b);
      if (k < 0 || o[k]) return null;
      o[k] = n;
    }
    if (o.some((n, k) => n && o.some((m, j) => m && crosses(atoms, slots[k], slots[j])))) return null;
    return o;
  }

  let order = empty();
  let history: number[][] = [];
  let revealed = false; // the solution was shown, and the Puzzle Progress wasn't emptied since
  if (left !== undefined) {
    const now = orders(left), before = past.map(orders);
    const valid = before.filter(o => o !== null);
    if (now && valid.length === before.length) {
      order = now;
      history = valid.slice(-UNDO_LIMIT);
    }
  }

  /** What an Atom still needs: below 0 when it has too many Bonds. */
  const remaining = (i: number) => room(i) - bondCount(i, order);
  // The Bonds of the solution: half of what the Atoms need together (Puzzle.09).
  const bondBudget = atoms.reduce((t, _, i) => t + room(i), 0) / 2;

  /** The Bonds used, the Bond Budget, and the Atoms with too few and with too many Bonds (Valence.03). */
  const counts = (): Counts => ({
    used: order.reduce((t, n) => t + n, 0), bondBudget,
    few: atoms.filter((_, i) => remaining(i) > 0).length,
    many: atoms.filter((_, i) => remaining(i) < 0).length,
  });

  function status(): Status {
    const { few, many } = counts();
    if (!order.some(Boolean)) return { kind: "empty" };
    if (few || many) return { kind: "open", few, many };
    if (!connected(atoms.length, slots, order)) return { kind: "pieces" };
    return { kind: revealed ? "revealed" : "solved" };
  }
  const done = () => ["solved", "revealed"].includes(status().kind);
  if (status().kind === "solved") history = []; // Undo goes back only to the last solve (Bond.08, Bond.10)

  function commit(next: number[]): void {
    history.push(order);
    if (history.length > UNDO_LIMIT) history.shift();
    order = next;
    if (!order.some(Boolean)) revealed = false;
  }

  /**
   * Makes the Bond in Slot k one stronger (dir +1) or weaker (dir -1), and
   * wraps: stronger past a triple Bond removes it, and weaker than no Bond is a
   * triple Bond, whatever its Atoms have. When a Bond can't be made, the reason
   * is "crossing"; other changes that change nothing have no reason.
   */
  function change(k: number, dir: 1 | -1): ChangeResult {
    if (done()) return { changed: false };
    const e = slots[k], cur = order[k];
    let next = cur + dir;
    if (next > MAX_ORDER) next = 0;
    if (next < 0) next = MAX_ORDER;
    if (cur === 0 && slots.some((f, j) => order[j] && crosses(atoms, e, f)))
      return { changed: false, reason: "crossing" };
    const copy = [...order];
    copy[k] = next;
    commit(copy);
    if (status().kind === "solved") history = [];
    return { changed: true };
  }

  function undo() {
    const before = history.pop();
    if (!before) return false;
    order = before;
    if (!order.some(Boolean)) revealed = false;
    return true;
  }

  /** Removes every Bond and the undo history; with neither, does nothing. */
  function reset() {
    if (!order.some(Boolean) && !history.length) return false;
    order = empty();
    history = [];
    revealed = false;
    return true;
  }

  function showSolution() {
    const next = slots.map(e => {
      const s = puzzle.solution.find(([a, b]) => (a === e.a && b === e.b) || (a === e.b && b === e.a));
      return s ? s[2] : 0;
    });
    if (!done()) revealed = true;
    if (next.some((o, k) => o !== order[k])) commit(next);
  }

  /**
   * A Bond order per Slot as Bonds: [atom, atom, order]. The Slots are already
   * by first Atom, then second, since the Atoms are in reading order.
   */
  const toBonds = (o: number[]): Bonds => slots.flatMap((e, k): Bonds => {
    const n = o[k];
    return n === 1 || n === 2 || n === 3 ? [[e.a, e.b, n]] : [];
  });
  const bonds = () => toBonds(order);

  /**
   * Where the Puzzle was left, for createGame: { bonds, undo }, the undo
   * history oldest first, also when it is solved. Null with no Bonds and
   * nothing to undo. Whether the solution counts as shown isn't part of it.
   */
  function saved(): Saved | null {
    if (!order.some(Boolean) && !history.length) return null;
    return { bonds: bonds(), undo: history.map(toBonds) };
  }

  return {
    puzzle, atoms, slots,
    get order() { return [...order]; },
    get canUndo() { return history.length > 0; },
    get revealed() { return revealed; },
    remaining, bondBudget, counts, status, done, change, undo, reset, showSolution, bonds, saved,
  };
}
