// The UI's interface: what it offers the Glue, and what it needs from the
// others, in its own terms (decision 0028).
import type { ELEMENTS } from "./elements.ts";
import type { Page } from "./pages.ts";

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

/** A Collection: its name, the number of its Puzzles, and their lowest and highest difficulty, for the Puzzle overview (List.03) and the Puzzle page (Panel.01). */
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

/** An Element of the key, with the number of Bonds it needs. */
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
  /** The Player opens a page. */
  onGo: (page: Page) => void;
  /** The Player goes back to the Puzzle page of the open Puzzle (Menu.04). */
  onBack: () => void;
  onUndo: () => void;
  onReset: () => void;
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
  /** The Board of a Puzzle as it is when the Puzzle opens, for its picture (List.05). */
  boardOf: (index: number) => BoardModel;
  /** Whether the menu's button of the page that shows is a way back to the open Puzzle (Menu.02). */
  turned: boolean;
}

/**
 * The pages: open shows a page, for the Puzzle of this game, and render what to
 * show on it. Each open is followed by a render. solution is the game to draw
 * on the solution page. say tells why a change made no Bond.
 */
export interface Ui {
  open(page: Page, model: BoardModel, solution?: BoardModel): void;
  render(view: View): void;
  say(result: SayResult): void;
}

/** Whether the screen is wider than 820 px (List.04). onChange calls the listener when that changes. */
export interface Wide {
  readonly matches: boolean;
  onChange(listener: () => void): void;
}

/** confirm asks the Player; elements is the key, in its order. Without wide, the screen counts as narrow. */
export interface UiOptions {
  confirm?: (question: string) => boolean;
  elements?: KeyElement[];
  wide?: Wide;
}

export { createUi } from "./ui.ts";
export { addressOf, pageAt, type Page } from "./pages.ts";
