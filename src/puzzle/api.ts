// The Puzzle's interface: what it offers the Glue (decision 0028). It needs
// nothing from the others.

/** The symbols of the Elements in ELEMENTS. */
export type ElementSymbol = "H" | "C" | "N" | "O" | "S" | "F" | "Cl" | "Br" | "I";

/** The Elements of an Atom on the Grid: none has a valence of 1 (Puzzle.07). */
export type GridSymbol = "C" | "N" | "O" | "S";

/** The halogens: bonded to an Atom on the Grid from the start, as hydrogens are (Puzzle.07). */
export type Halogen = "F" | "Cl" | "Br" | "I";

/** The Bonds of a Puzzle as [atom, atom, order], by first Atom, then second. */
export type Bonds = [number, number, 1 | 2 | 3][];

/** A Puzzle, as puzzle.schema.json says. Its Atoms are in reading order. Each is [symbol, row, column, hydrogens] and then its halogens if it has any. */
export interface Puzzle {
  id: string;
  name: string;
  formula: string;
  fact: string;
  /** What a Puzzle of Everyday molecules teaches, in the words the Puzzle page shows (Puzzle.11). */
  teaches?: string;
  rows: number;
  cols: number;
  atoms: ([GridSymbol, number, number, number] | [GridSymbol, number, number, number, Halogen[]])[];
  solution: Bonds;
}

/** A Collection: a group of Puzzles with a theme, in their order (Puzzle.11). */
export interface Collection {
  name: string;
  puzzles: Puzzle[];
}

/** Where a Puzzle was left: its Bonds, and the Bonds to go back to with Undo, oldest first. */
export interface Saved {
  bonds: Bonds;
  undo: Bonds[];
}

/** An Atom of a game: its symbol, row, column, hydrogens and halogens. The halogens are in alphabetical order. */
export interface Atom {
  el: GridSymbol;
  r: number;
  c: number;
  h: number;
  halogens: Halogen[];
}

/** A Slot: from Atom a to the nearest Atom b to its right (horizontal) or below. */
export interface Slot {
  a: number;
  b: number;
  horizontal: boolean;
}

/** A Puzzle Progress's status. */
export type Status =
  | { kind: "empty" }
  | { kind: "open" }
  | { kind: "pieces" }
  | { kind: "solved" };

/** What a change did, and why a Bond couldn't be made. */
export interface ChangeResult {
  changed: boolean;
  reason?: "crossing";
}

/** The Bonds used, and the Bond Budget. */
export interface Counts {
  used: number;
  bondBudget: number;
}

/** A Puzzle being played. */
export interface Game {
  puzzle: Puzzle;
  atoms: Atom[];
  slots: Slot[];
  /** Each Slot's Bond order, 0 for none. */
  readonly order: number[];
  readonly canUndo: boolean;
  /** What Atom i still needs: below 0 when it has too many Bonds. */
  remaining(i: number): number;
  bondBudget: number;
  counts(): Counts;
  status(): Status;
  change(k: number, dir: 1 | -1): ChangeResult;
  undo(): boolean;
  reset(): boolean;
  bonds(): Bonds;
  /** Null with no Bonds and nothing to undo. */
  saved(): Saved | null;
}

/** A game of a Puzzle, with no Bonds or where it was left. */
export type CreateGame = (puzzle: Puzzle, saved?: Partial<Saved>) => Game;

export { COLLECTIONS, PUZZLES } from "./puzzles.ts";
export { createGame } from "./game.ts";
export { ELEMENTS } from "./elements.ts";
export { difficulty } from "./difficulty.ts";
