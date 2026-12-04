// Draws a game's Board as text, for inline snapshots, as the spec's README
// draws them.
//
//   OH··NH₂   Atoms by their label: Element, hydrogens, halogens (C, CH₂, CF₃)
//   │   ·     Bonds: ─ │ single, ═ ║ double, ≡ ⦀ triple
//   C───CH₂   · an empty Slot; a space where there's no Atom
//
// Every Grid point is as wide as the longest label on the Board, a shorter
// label in its first characters, and the columns are one character more
// apart. A Bond along a column runs under the first characters of its labels.
import type { Atom, ChangeResult, Game } from "../../src/puzzle/api.ts";

const SUBSCRIPTS = "₀₁₂₃₄₅₆₇₈₉";

/** A symbol and how many, as in a formula: H, H₂. */
const count = (symbol: string, n: number): string => (n ? symbol + (n > 1 ? SUBSCRIPTS[n] : "") : "");

/** An Atom as in a formula: CH₂, OH, C, CF₃, CHBrCl. Its halogens are already in alphabetical order. */
const label = (a: Atom): string =>
  a.el + count("H", a.h) + [...new Set(a.halogens)].map(x => count(x, a.halogens.filter(y => y === x).length)).join("");

export function draw(game: Game): string {
  const { puzzle, atoms, slots } = game, order = game.order;
  const labels = atoms.map(a => [...label(a)]);
  const width = Math.max(...labels.map(l => l.length)), step = width + 1;
  const W = (puzzle.cols - 1) * step + width, H = puzzle.rows * 2 - 1;
  const grid = Array.from({ length: H }, () => Array<string>(W).fill(" "));
  slots.forEach((e, k) => {
    const A = atoms[e.a], B = atoms[e.b], o = order[k];
    const ch = e.horizontal ? " ─═≡"[o] : " │║⦀"[o];
    if (e.horizontal) for (let x = A.c * step + labels[e.a].length; x < B.c * step; x++) grid[A.r * 2][x] = o ? ch : "·";
    else for (let y = A.r * 2 + 1; y < B.r * 2; y++) grid[y][A.c * step] = o ? ch : "·";
  });
  atoms.forEach((a, i) => labels[i].forEach((ch, x) => (grid[a.r * 2][a.c * step + x] = ch)));
  return "\n" + grid.map(row => row.join("").trimEnd()).join("\n") + "\n";
}

/** The index of a game's Slot between the Atoms at two places, "row,col" from 1. */
export function slotIndex(game: Game, from: string, to: string): number {
  const at = (p: string) => game.atoms.findIndex(a => `${a.r + 1},${a.c + 1}` === p);
  const [i, j] = [at(from), at(to)];
  const k = game.slots.findIndex(e => (e.a === i && e.b === j) || (e.a === j && e.b === i));
  if (k < 0) throw new Error(`no Slot between ${from} and ${to}`);
  return k;
}

/** Clicks the Bond between two places `times` times (dir +1) and returns the last result. */
export function click(game: Game, from: string, to: string, times = 1, dir: 1 | -1 = 1): ChangeResult | undefined {
  let result;
  for (let n = 0; n < times; n++) result = game.change(slotIndex(game, from, to), dir);
  return result;
}

/** Builds a puzzle's solution by clicking, as a Player would. */
export function build(game: Game): void {
  for (const [a, b, o] of game.puzzle.solution) {
    const k = game.slots.findIndex(e => (e.a === a && e.b === b) || (e.a === b && e.b === a));
    for (let n = 0; n < o; n++) game.change(k, +1);
  }
}
