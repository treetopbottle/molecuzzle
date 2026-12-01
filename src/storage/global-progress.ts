// Global Progress, kept in the browser. Works without storage: then changes are only kept in memory.
import type { Bond, GlobalProgress, KeyValueStorage, PuzzleProgressEntry, Store } from "./api.ts";

export const STORAGE_KEY = "molecuzzle-v5";

const UNDO_MAX = 100;
const isObject = (x: unknown): x is Record<string, unknown> => typeof x === "object" && x !== null && !Array.isArray(x);
const isIndex = (x: unknown): x is number => typeof x === "number" && Number.isInteger(x) && x >= 0;
const isBonds = (b: unknown): b is Bond[] => Array.isArray(b) &&
  b.every(bond => Array.isArray(bond) && bond.length === 3 && isIndex(bond[0]) && isIndex(bond[1]) && [1, 2, 3].includes(bond[2]));
/** An entry of puzzleProgress, as the schema says: all three fields, of the right kinds. */
const isEntry = (e: unknown): e is PuzzleProgressEntry => isObject(e) && isBonds(e.bonds) && typeof e.revealed === "boolean" &&
  Array.isArray(e.undo) && e.undo.length <= UNDO_MAX && e.undo.every(isBonds);

/**
 * What is stored, checked by hand as global-progress.schema.json says: a
 * field, or a Puzzle's entry, that doesn't fit is left out, and so is
 * puzzleProgress with no entry left.
 */
function read(storage: KeyValueStorage | undefined): GlobalProgress {
  const empty: GlobalProgress = { puzzles: {}, current: null };
  try {
    const data: unknown = JSON.parse(storage?.getItem(STORAGE_KEY) ?? "null");
    if (!isObject(data)) return empty;
    const puzzles: GlobalProgress["puzzles"] = {};
    for (const [id, state] of Object.entries(isObject(data.puzzles) ? data.puzzles : {}))
      if (state === "solved") puzzles[id] = state;
    const progress: GlobalProgress = { puzzles, current: typeof data.current === "string" ? data.current : null };
    const puzzleProgress = Object.fromEntries(Object.entries(isObject(data.puzzleProgress) ? data.puzzleProgress : {})
      .filter((entry): entry is [string, PuzzleProgressEntry] => isEntry(entry[1])));
    if (Object.keys(puzzleProgress).length) progress.puzzleProgress = puzzleProgress;
    return progress;
  } catch {
    return empty;
  }
}

/**
 * The Global Progress in this storage (localStorage, or undefined for none).
 * load() reads it; update(change) saves change(progress) and returns it.
 */
export function createGlobalProgressStore(storage: KeyValueStorage | undefined): Store {
  let progress: GlobalProgress | undefined;
  function load() {
    progress = read(storage);
    return progress;
  }
  function update(change: (p: GlobalProgress) => GlobalProgress) {
    progress = change(progress ?? load());
    try { storage?.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch { /* no storage: only kept in memory */ }
    return progress;
  }
  return { load, update };
}

/** Marks a puzzle solved; returns the same Global Progress if it already was. */
export function markSolved(progress: GlobalProgress, id: string): GlobalProgress {
  if (progress.puzzles[id] === "solved") return progress;
  return { ...progress, puzzles: { ...progress.puzzles, [id]: "solved" } };
}
