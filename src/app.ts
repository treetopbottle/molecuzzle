// Wires the Puzzles, the open game, Global Progress, the pages and the UI. No DOM:
// browser.ts makes the dependencies and passes them in.
import { markSolved, type GlobalProgress, type Store } from "./storage/api.ts";
import { difficulty, type Collection, type CreateGame, type Game, type Puzzle, type Saved } from "./puzzle/api.ts";
import { addressOf, pageAt, type CollectionInfo, type Handlers, type Page, type Ui } from "./ui/api.ts";

/**
 * The browser's history, as the game uses it. An address is the part of the
 * page's address from the # on, or "" for none.
 */
export interface Navigation {
  /** The address of the entry that shows. */
  readonly address: string;
  /** The address that the entry before it had when the game added the one that shows, or null if the Player opened it by its address. */
  readonly before: string | null;
  /** Goes back to the entry before it. This takes a moment, and then the listener is called. */
  back(): void;
  /** Adds an entry with this address, and shows it. */
  add(address: string): void;
  /** Gives the entry that shows this address. */
  replace(address: string): void;
  /** Calls listener when the browser shows another entry: by Back, Forward or an address typed by hand. Not after add or replace. */
  onChange(listener: () => void): void;
}

/** What the Glue is given: the Puzzles in their Collections, and each component's part. */
export interface AppDeps {
  collections: Collection[];
  createGame: CreateGame;
  store: Store;
  navigation: Navigation;
  createUi: (handlers: Handlers) => Ui;
}

export function startApp({ collections, createGame, store, navigation, createUi }: AppDeps): void {
  const puzzles = collections.flatMap(c => c.puzzles);
  const infos: CollectionInfo[] = collections.map(c => {
    const scores = c.puzzles.map(difficulty);
    return { name: c.name, size: c.puzzles.length, easiest: Math.min(...scores), hardest: Math.max(...scores) };
  });
  let progress = store.load();
  let game: Game;

  /** The page at the address that shows, or null if it isn't a page's. */
  const pageNow = () => pageAt(navigation.address, puzzles.length);
  const first = pageNow();
  let index = first && "index" in first ? first.index : Math.max(0, puzzles.findIndex(p => p.id === progress.current));

  let goingBack = false; // the browser was asked to go back, and hasn't yet
  /** Shows a page, as a new entry in the browser's history unless it already shows (Page.04). */
  function go(page: Page): void {
    if (addressOf(page) === navigation.address) return;
    navigation.add(addressOf(page));
    show();
  }

  const ui = createUi({
    onChange(k, dir) {
      const result = game.change(k, dir);
      ui.say(result);
      if (result.changed) keep();
    },
    onGo: go,
    onBack() {
      const page: Page = { kind: "puzzle", index };
      if (navigation.before !== addressOf(page)) return go(page);
      if (goingBack) return; // a second click must not go back twice
      goingBack = true;
      navigation.back();
    },
    onUndo() { if (game.undo()) keep(); },
    onReset() { if (game.reset()) keep(); },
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
  }

  /**
   * Shows the page at the address. If it isn't a page's, that is the Puzzle page
   * of the open Puzzle, whose address then replaces it (Page.02). The game of the
   * open Puzzle stays as it is, also on the solution page (Help.01).
   */
  function show(): void {
    goingBack = false;
    const page: Page = pageNow() ?? { kind: "puzzle", index };
    if (addressOf(page) !== navigation.address) navigation.replace(addressOf(page));
    if ("index" in page && page.index !== index) open(page.index);
    ui.open(page, game, page.kind === "solution" ? createGame(puzzles[index], { bonds: puzzles[index].solution }) : undefined);
    update();
  }

  /** Whether the button of the page that shows is a way back: the Player came from the Puzzle page, or opened the page by its address (Menu.02). */
  function turned(): boolean {
    const { before } = navigation;
    return pageNow()?.kind !== "puzzle" && (before === null || pageAt(before, puzzles.length)?.kind === "puzzle");
  }

  function update() {
    const puzzle = puzzles[index], status = game.status();
    ui.render({
      puzzles, collections: infos, index, progress, status, counts: game.counts(), difficulty: difficulty(puzzle),
      canUndo: game.canUndo, hasBonds: game.order.some(Boolean), turned: turned(),
      boardOf: i => i === index ? game : resume(puzzles[i]),
    });
  }

  open(index);
  show();
  navigation.onChange(show);
}
