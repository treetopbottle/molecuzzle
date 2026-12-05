// Wires the Puzzles, the open game, Global Progress and the UI. No DOM:
// browser.ts makes the dependencies and passes them in.
import { markSolved, type GlobalProgress, type Store } from "./storage/api.ts";
import { difficulty, type Collection, type CreateGame, type Game, type Saved } from "./puzzle/api.ts";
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

  /** Global Progress with the open Puzzle's saved() in puzzleProgress, or without its entry when that is null. */
  function withEntry(p: GlobalProgress): GlobalProgress {
    const id = puzzles[index].id, saved = game.saved();
    const { puzzleProgress = {}, ...rest } = p;
    const { [id]: _, ...others } = puzzleProgress;
    const next = saved ? { ...others, [id]: saved } : others;
    return Object.keys(next).length ? { ...rest, puzzleProgress: next } : rest;
  }

  /** Keeps the open Puzzle as it is now, and shows it (GlobalProgress.05). */
  function keep() {
    progress = store.update(withEntry);
    update();
  }

  /** Opens a Puzzle where it was left, and saves its entry again as saved() gives it, so one createGame couldn't use is removed. */
  function open(i: number): void {
    index = i;
    const left: Saved | undefined = progress.puzzleProgress?.[puzzles[i].id]; // so a PuzzleProgressEntry is checked as a whole Saved
    game = createGame(puzzles[i], left);
    progress = store.update(p => withEntry({ ...p, current: puzzles[i].id }));
    ui.open(game);
    update();
  }

  function update() {
    const puzzle = puzzles[index], status = game.status();
    if (status.kind === "solved" && progress.puzzles[puzzle.id] !== "solved")
      progress = store.update(p => markSolved(p, puzzle.id));
    ui.render({
      puzzles, collections: infos, index, progress, status, counts: game.counts(), difficulty: difficulty(puzzle),
      canUndo: game.canUndo, hasBonds: game.order.some(Boolean),
    });
  }

  open(index);
}
