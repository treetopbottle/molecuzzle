// The UI's interface: what it offers the Glue, and what it needs from the
// others, in its own terms (decision 0028).
import type { ELEMENTS } from "./elements.ts";

/** An Element the UI has a look for. */
export type LookSymbol = keyof typeof ELEMENTS;

/** A Puzzle Progress's status, as the UI words it. */
export interface Status {
  kind: "empty" | "open" | "pieces" | "solved";
}

/** What the Board draws of a game: its Grid, its Atoms, its Slots and their orders, and whether it is solved. */
export interface BoardModel {
  puzzle: { rows: number; cols: number };
  /** Each Atom with its hydrogens and its halogens. Its halogens are in alphabetical order. */
  atoms: { el: LookSymbol; r: number; c: number; h: number; halogens: LookSymbol[] }[];
  slots: { a: number; b: number; horizontal: boolean }[];
  /** Each Slot's Bond order, 0 for none. */
  readonly order: number[];
  status(): Status;
}

/** What a change of a Bond did: the reason it made no Bond, if there is one to tell. */
export interface SayResult {
  reason?: "crossing";
}

/** What the UI shows of a Puzzle. */
export interface PuzzleInfo {
  id: string;
  name: string;
  formula: string;
  fact: string;
  /** What a Puzzle of the tutorial teaches, if it is one (Panel.06). */
  teaches?: string;
}

/** A Collection: its name, the number of its Puzzles, and their lowest and highest difficulty, for the Puzzles list (List.03) and the panel (Panel.01). */
export interface CollectionInfo {
  name: string;
  size: number;
  easiest: number;
  hardest: number;
}

/** Which Puzzles are solved, by id. */
export interface GlobalProgressView {
  puzzles: Record<string, string>;
}

/** The Bonds used, and the Bond Budget. */
export interface Counts {
  used: number;
  bondBudget: number;
}

/** An Element of the key in the panel, with the number of Bonds it needs. */
export interface KeyElement {
  symbol: LookSymbol;
  valence: number;
}

/**
 * What the Player does. onReset comes only after the Player confirms.
 * Properties, not methods, so tsc checks the handlers given by what the UI
 * passes them.
 */
export interface Handlers {
  onChange: (k: number, dir: 1 | -1) => void;
  onOpen: (index: number) => void;
  onUndo: () => void;
  onReset: () => void;
  onShowSolution: () => void;
}

/** What to show, beside the Board. */
export interface View {
  puzzles: PuzzleInfo[];
  /** In order: the first has the first `size` of puzzles, and so on. */
  collections: CollectionInfo[];
  index: number;
  progress: GlobalProgressView;
  status: Status;
  counts: Counts;
  difficulty: number;
  canUndo: boolean;
  hasBonds: boolean;
}

/**
 * The page: open shows a game's Board, render what to show, say why a change
 * made no Bond, and showSolution opens the solution view with the drawing of
 * that model, for the Puzzle of the last view.
 */
export interface Ui {
  open(model: BoardModel): void;
  render(view: View): void;
  say(result: SayResult): void;
  showSolution(model: BoardModel): void;
}

/** confirm asks the Player; elements is the key of the panel, in its order. */
export interface UiOptions {
  confirm?: (question: string) => boolean;
  elements?: KeyElement[];
}

export { createUi } from "./ui.ts";
