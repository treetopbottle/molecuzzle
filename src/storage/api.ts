// Storage's interface: what it offers the Glue, and what it needs, the
// browser's storage, in its own terms (decision 0028).

/** A Bond: the indexes of its two Atoms, and its order. */
export type Bond = [number, number, 1 | 2 | 3];

/** A Puzzle's entry in puzzleProgress: its Bonds, whether its solution was shown, and the Bonds to go back to with Undo, oldest first. */
export interface PuzzleProgressEntry {
  bonds: Bond[];
  revealed: boolean;
  undo: Bond[][];
}

/** Which Puzzles are solved, by id; the open Puzzle, null for none; and the Puzzle Progress of Puzzles in progress or solved. */
export interface GlobalProgress {
  puzzles: Record<string, "solved">;
  current: string | null;
  puzzleProgress?: Record<string, PuzzleProgressEntry>;
}

/** The Global Progress in a storage: load() reads it, update(change) saves change(progress) and returns it. */
export interface Store {
  load(): GlobalProgress;
  update(change: (p: GlobalProgress) => GlobalProgress): GlobalProgress;
}

/** What Storage needs to keep Global Progress in, which localStorage fits. */
export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export { createGlobalProgressStore, markSolved } from "./global-progress.ts";
