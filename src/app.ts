// Wires the Puzzles, the open game, Global Progress and the UI. No DOM:
// browser.ts makes the dependencies and passes them in.
import { markSolved, type GlobalProgress, type Store } from "./storage/api.ts";
import { difficulty, type Collection, type CreateGame, type Game, type Puzzle, type Saved } from "./puzzle/api.ts";
import type { CollectionInfo, Handlers, Ui } from "./ui/api.ts";

/** What the Glue is given: the Puzzles in their Collections, and each component's part. */
export interface AppDeps {
  collections: Collection[];
  createGame: CreateGame;
  store: Store;
  createUi: (handlers: Handlers) => Ui;
}

export function startApp({ collections, createGame, store, createUi }: AppDeps): void {
  const puzzles = collections.flatMap(c => c.puzzles);
  const infos: CollectionInfo[] = collections.map(c => {
    const scores = c.puzzles.map(difficulty);
    return { name: c.name, size: c.puzzles.length, easiest: Math.min(...scores), hardest: Math.max(...scores) };
  });
  let progress = store.load();
  let index = Math.max(0, puzzles.findIndex(p => p.id === progress.current));
  let game: Game;

  const ui = createUi({
    onChange(k, dir) {
      const result = game.change(k, dir);
      ui.say(result);
      if (result.changed) keep();
    },
    onOpen: open,
    onUndo() { if (game.undo()) keep(); },
    onReset() { if (game.reset()) keep(); },
    onShowSolution() { ui.showSolution(createGame(puzzles[index], { bonds: puzzles[index].solution })); }, // the game stays as it is (Help.01)
  });

  /**
   * The open Puzzle's entry in puzzleProgress, or null for none. A solved one
   * has none (GlobalProgress.06). One that is marked solved but isn't solved
   * now was reset: it has an entry, also with no Bonds, so that it doesn't
   * open with its solution (GlobalProgress.07).
   */
  function entry(p: GlobalProgress): Saved | null {
    if (game.status().kind === "solved") return null;
    return game.saved() ?? (p.puzzles[puzzles[index].id] === "solved" ? { bonds: [], undo: [] } : null);
  }

  /**
   * Global Progress with the open Puzzle's entry in puzzleProgress, or without
   * it when there is none. If the Puzzle is solved, it is also marked solved, so
   * the mark is saved in the same write that removes the entry.
   */
  function withEntry(p: GlobalProgress): GlobalProgress {
    const id = puzzles[index].id, saved = entry(p);
    const { puzzleProgress = {}, ...rest } = game.status().kind === "solved" ? markSolved(p, id) : p;
    const { [id]: _, ...others } = puzzleProgress;
    const next = saved ? { ...others, [id]: saved } : others;
    return Object.keys(next).length ? { ...rest, puzzleProgress: next } : rest;
  }

  /** Keeps the open Puzzle as it is now, and shows it (GlobalProgress.05). */
  function keep() {
    progress = store.update(withEntry);
    update();
  }

  /**
   * The game of a Puzzle where it was left. If it is marked solved, and has no
   * entry or one that createGame can't use, it has its solution (Puzzle.03).
   * createGame starts with nothing when it can't use an entry. An entry with
   * nothing in it is a Reset, and stays.
   */
  function resume(puzzle: Puzzle): Game {
    const left: Saved | undefined = progress.puzzleProgress?.[puzzle.id]; // so a PuzzleProgressEntry is checked as a whole Saved
    const resumed = createGame(puzzle, left);
    const wasReset = left && !left.bonds.length && !left.undo.length;
    return progress.puzzles[puzzle.id] === "solved" && !resumed.saved() && !wasReset
      ? createGame(puzzle, { bonds: puzzle.solution }) : resumed;
  }

  /** Opens a Puzzle where it was left, and saves its entry again, so one createGame couldn't use is removed. */
  function open(i: number): void {
    index = i;
    game = resume(puzzles[i]);
    progress = store.update(p => withEntry({ ...p, current: puzzles[i].id }));
    ui.open(game);
    update();
  }

  function update() {
    const puzzle = puzzles[index], status = game.status();
    ui.render({
      puzzles, collections: infos, index, progress, status, counts: game.counts(), difficulty: difficulty(puzzle),
      canUndo: game.canUndo, hasBonds: game.order.some(Boolean),
    });
  }

  open(index);
}
