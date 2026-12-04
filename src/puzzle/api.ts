// The Puzzle's interface: what it offers the Glue (decision 0028). It needs
// nothing from the others.

/** The symbols of the Elements in ELEMENTS. */
export type ElementSymbol = "H" | "C" | "N" | "O" | "S" | "F" | "Cl" | "Br" | "I";

/** The Bonds of a Puzzle as [atom, atom, order], by first Atom, then second. */
export type Bonds = [number, number, 1 | 2 | 3][];

/** A Puzzle, as puzzle.schema.json says: its Atoms are [symbol, row, column, hydrogens], in reading order. */
export interface Puzzle {
  id: string;
  name: string;
  formula: string;
  fact: string;
  rows: number;
  cols: number;
  atoms: [Exclude<ElementSymbol, "H">, number, number, number][];
  solution: Bonds;
}

/** Where a Puzzle was left: its Bonds, and the Bonds to go back to with Undo, oldest first. */
export interface Saved {
  bonds: Bonds;
  undo: Bonds[];
}

/** An Atom of a game: its symbol, row, column and hydrogens. */
export interface Atom {
  el: Exclude<ElementSymbol, "H">;
  r: number;
  c: number;
  h: number;
}

/** A Slot: from Atom a to the nearest Atom b to its right (horizontal) or below. */
export interface Slot {
  a: number;
  b: number;
  horizontal: boolean;
}

/** A Puzzle Progress's status; open has the Atoms with too few and with too many Bonds. */
export type Status =
  | { kind: "empty" }
  | { kind: "open"; few: number; many: number }
  | { kind: "pieces" }
  | { kind: "solved" }
  | { kind: "revealed" };

/** What a change did, and why a Bond couldn't be made. */
export interface ChangeResult {
  changed: boolean;
  reason?: "crossing";
}

/** The Bonds used, the Bond Budget, and the Atoms with too few and with too many Bonds. */
export interface Counts {
  used: number;
  bondBudget: number;
  few: number;
  many: number;
}

/** A Puzzle being played. */
export interface Game {
  puzzle: Puzzle;
  atoms: Atom[];
  slots: Slot[];
  /** Each Slot's Bond order, 0 for none. */
  readonly order: number[];
  readonly canUndo: boolean;
  /** Whether the solution counts as shown (Help.01). saved() leaves it out. */
  readonly revealed: boolean;
  /** What Atom i still needs: below 0 when it has too many Bonds. */
  remaining(i: number): number;
  bondBudget: number;
  counts(): Counts;
  status(): Status;
  done(): boolean;
  change(k: number, dir: 1 | -1): ChangeResult;
  undo(): boolean;
  reset(): boolean;
  showSolution(): void;
  bonds(): Bonds;
  /** Null with no Bonds and nothing to undo. */
  saved(): Saved | null;
}

/** A game of a Puzzle, with no Bonds or where it was left. */
export type CreateGame = (puzzle: Puzzle, saved?: Partial<Saved>) => Game;

export { PUZZLES } from "./puzzles.ts";
export { createGame } from "./game.ts";
export { ELEMENTS } from "./elements.ts";
export { difficulty } from "./difficulty.ts";
