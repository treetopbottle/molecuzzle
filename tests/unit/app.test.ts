import { describe, expect, test } from "vitest";
import { startApp, type Navigation } from "../../src/app.ts";
import { createGame } from "../../src/puzzle/game.ts";
import { COLLECTIONS, PUZZLES } from "../../src/puzzle/puzzles.ts";
import type { Game, Saved } from "../../src/puzzle/api.ts";
import type { PuzzleProgressEntry, GlobalProgress, Store } from "../../src/storage/api.ts";
import type { BoardModel, Handlers, Page, SayResult, Ui, View } from "../../src/ui/api.ts";

/** The last of a list, which must have one. */
function last<T>(list: T[]): T {
  const item = list.at(-1);
  if (item === undefined) throw new Error("none yet");
  return item;
}

/** The browser's history, as a list of entries. When another entry shows, it tells the listener, as the browser does. */
function history(address: string) {
  const entries: { address: string; before: string | null }[] = [{ address, before: null }];
  let at = 0, listener = () => {}, backs = 0;
  const add = (next: string, before: string | null) => entries.splice(++at, Infinity, { address: next, before });
  const navigation: Navigation = {
    get address() { return entries[at].address; },
    get before() { return entries[at].before; },
    add(next) { add(next, entries[at].address); },
    replace(next) { entries[at].address = next; },
    back() { backs++; }, // the browser goes back later: see settle
    onChange(f) { listener = f; },
  };
  const back = () => { at--; listener(); };
  return {
    navigation, back,
    get addresses() { return entries.map(e => e.address); },
    /** Carries out the calls of back(), as the browser does after the click. */
    settle() { for (; backs; backs--) back(); },
    /** The Player types an address by hand. */
    type(next: string) { add(next, null); listener(); },
  };
}

/**
 * A store in memory, a history, and a UI that records what it is asked to do. All are
 * typed as what startApp is given, so tsc checks they fit, as the real ones
 * must; the UI's open keeps the Game it is given, which a method allows.
 */
function start(stored: GlobalProgress = { puzzles: {}, current: null }, address = "") {
  const store: Store & { saved: GlobalProgress; writes: GlobalProgress[] } = {
    saved: stored, writes: [],
    load: () => store.saved,
    update(change) { store.saved = change(store.saved); store.writes.push(store.saved); return store.saved; },
  };
  const browser = history(address);
  const opened: Game[] = [], pages: Page[] = [], views: View[] = [], said: SayResult[] = [], solutions: BoardModel[] = [];
  const created: [string, Partial<Saved> | undefined][] = [];
  let handlers: Handlers | undefined;
  startApp({
    collections: COLLECTIONS, store, navigation: browser.navigation,
    createGame(puzzle, saved) { created.push([puzzle.id, saved]); return createGame(puzzle, saved); },
    createUi(given) {
      handlers = given;
      const ui: Ui = {
        open(page, game: Game, solution) { pages.push(page); opened.push(game); if (solution) solutions.push(solution); },
        render(view) { views.push(view); },
        say(result) { said.push(result); },
      };
      return ui;
    },
  });
  if (!handlers) throw new Error("startApp made no UI");
  const { onGo } = handlers;
  /** Opens the Puzzle page, or the solution page, of the Puzzle at index. */
  const openPuzzle = (index: number) => onGo({ kind: "puzzle", index }), openSolution = (index: number) => onGo({ kind: "solution", index });
  const ui = { handlers, openPuzzle, openSolution, opened, pages, views, said, solutions, created, view: () => last(views), game: () => last(opened), page: () => last(pages) };
  return { store, ui, browser };
}

test("Page.02 it opens the stored Puzzle, or Puzzle 1 if that is missing or unknown", () => {
  expect(start({ puzzles: {}, current: "1-4-benzoquinone" }).ui.view().index).toBe(86);
  expect(start({ puzzles: {}, current: "1-4-benzoquinone" }).ui.game().puzzle.id).toBe("1-4-benzoquinone");
  expect(start({ puzzles: {}, current: null }).ui.view().index).toBe(0);
  expect(start({ puzzles: {}, current: "no-such-puzzle" }).ui.view().index).toBe(0);
});

test("Page.02 the address counts before the open Puzzle, and makes its Puzzle the open one", () => {
  const { store, ui } = start({ puzzles: {}, current: "acetic-acid" }, "#puzzle-27");
  expect(ui.page()).toEqual({ kind: "puzzle", index: 26 });
  expect(store.saved.current).toBe("acetonitrile");
  expect(start(store.saved, "#puzzle-999").ui.page()).toEqual({ kind: "puzzle", index: 26 });
  const solution = start({ puzzles: {}, current: "acetic-acid" }, "#solution-44");
  expect(solution.ui.page()).toEqual({ kind: "solution", index: 43 });
  expect(solution.ui.solutions).toHaveLength(1);
  expect(solution.store.saved.current).toBe("serine");
});

test("Page.02 the Puzzle overview and How to play open by their address, and don't change which Puzzle is open", () => {
  for (const [address, kind] of [["#puzzle-overview", "overview"], ["#instructions", "how"]]) {
    const { store, ui, browser } = start({ puzzles: {}, current: "acetic-acid" }, address);
    expect(ui.page()).toEqual({ kind });
    expect(ui.view().index).toBe(4);
    expect(store.saved.current).toBe("acetic-acid");
    expect(browser.addresses).toEqual([address]);
  }
});

test("Page.02 with no address or an unknown one, the page's own address replaces it in the same entry", () => {
  for (const address of ["", "#puzzle-999", "#nothing"]) {
    const { ui, browser } = start(undefined, address);
    expect(browser.addresses).toEqual(["#puzzle-1"]);
    ui.openPuzzle(1);
    browser.back();
    expect(ui.page()).toEqual({ kind: "puzzle", index: 0 });
  }
});

test("Page.04 each page the Player opens gets an entry, except the page that shows, and Back shows the page before it with its Bonds", () => {
  const { store, ui, browser } = start({ puzzles: {}, current: "acetic-acid" });
  ui.handlers.onChange(1, 1); // CH₃─C
  ui.openPuzzle(4);
  expect(browser.addresses).toEqual(["#puzzle-5"]);
  ui.openPuzzle(5);
  ui.handlers.onGo({ kind: "overview" });
  ui.handlers.onGo({ kind: "how" });
  expect(browser.addresses).toEqual(["#puzzle-5", "#puzzle-6", "#puzzle-overview", "#instructions"]);
  browser.back();
  expect(ui.page()).toEqual({ kind: "overview" });
  expect(ui.view().index).toBe(5);
  browser.back();
  browser.back();
  expect(ui.page()).toEqual({ kind: "puzzle", index: 4 });
  expect(ui.game().bonds()).toEqual([[1, 2, 1]]);
  expect(ui.view().canUndo).toBe(true);
  expect(store.saved.current).toBe("acetic-acid");
});

test("Page.02, Page.04 an address typed by hand opens its page, and an unknown one the open Puzzle", () => {
  const { ui, browser } = start();
  browser.type("#solution-44");
  expect(ui.page()).toEqual({ kind: "solution", index: 43 });
  browser.type("#nothing");
  expect(ui.page()).toEqual({ kind: "puzzle", index: 43 });
  expect(browser.addresses).toEqual(["#puzzle-1", "#solution-44", "#puzzle-44"]);
});

test("List.05 the Board of each Puzzle for its picture is as it is when the Puzzle opens, and asking for it saves nothing", () => {
  const { ui, store } = start({ puzzles: { ethanol: "solved", glycine: "solved" }, current: "nitrogen", puzzleProgress: { "acetic-acid": { bonds: [[1, 2, 1]], undo: [] }, glycine: { bonds: [], undo: [] } } });
  ui.game().change(0, 1);
  ui.handlers.onGo({ kind: "overview" });
  const writes = store.writes.length, { boardOf } = ui.view();
  expect(boardOf(0).status().kind).toBe("solved"); // marked solved, so with its solution (Puzzle.03)
  expect(boardOf(41).order.some(Boolean)).toBe(false); // solved and then reset (GlobalProgress.07)
  expect(boardOf(4).order.filter(Boolean)).toEqual([1]);
  expect(boardOf(2).order).toEqual(ui.game().order); // the open Puzzle
  expect(boardOf(5).order.some(Boolean)).toBe(false);
  expect(store.writes).toHaveLength(writes);
  expect(ui.view().index).toBe(2);
});

describe("Menu.02, Menu.04", () => {
  const overview: Page = { kind: "overview" }, how: Page = { kind: "how" };

  test("Menu.02 a page opened from the Puzzle page has a way back, and one opened from another page hasn't", () => {
    const { ui } = start({ puzzles: {}, current: "acetic-acid" });
    expect(ui.view().turned).toBe(false);
    for (const page of [overview, how, { kind: "solution", index: 4 }] satisfies Page[]) {
      ui.openPuzzle(4);
      ui.handlers.onGo(page);
      expect(ui.view().turned).toBe(true);
    }
    ui.handlers.onGo(how); // from the solution page
    expect(ui.view().turned).toBe(false);
    ui.handlers.onGo(overview);
    expect(ui.view().turned).toBe(false);
    ui.openPuzzle(4);
    expect(ui.view().turned).toBe(false);
  });

  test("Menu.02 a page opened by its address has a way back to the open Puzzle", () => {
    const { ui, browser } = start({ puzzles: {}, current: "acetic-acid" }, "#instructions");
    expect(ui.view()).toMatchObject({ turned: true, index: 4 });
    ui.handlers.onBack();
    expect(ui.page()).toEqual({ kind: "puzzle", index: 4 });
    expect(browser.addresses).toEqual(["#instructions", "#puzzle-5"]); // no entry to go back to, so it adds one
  });

  test("Menu.04 the way back from a page whose address was typed while the open Puzzle shows adds an entry", () => {
    const { ui, browser } = start({ puzzles: {}, current: "acetic-acid" });
    browser.type("#puzzle-overview");
    expect(ui.view().turned).toBe(true);
    ui.handlers.onBack();
    browser.settle();
    expect(ui.page()).toEqual({ kind: "puzzle", index: 4 });
    expect(browser.addresses).toEqual(["#puzzle-5", "#puzzle-overview", "#puzzle-5"]);
  });

  test("Menu.04 there and back, twice, adds no entries: Back then opens the Puzzle before", () => {
    const { ui, browser } = start({ puzzles: {}, current: "acetic-acid" });
    ui.openPuzzle(5);
    for (let n = 0; n < 2; n++) {
      ui.openSolution(5);
      ui.handlers.onBack();
      browser.settle();
      expect(ui.page()).toEqual({ kind: "puzzle", index: 5 });
    }
    expect(browser.addresses).toEqual(["#puzzle-5", "#puzzle-6", "#solution-6"]);
    browser.back();
    expect(ui.page()).toEqual({ kind: "puzzle", index: 4 });
  });

  test("Menu.02, Menu.04 after Back to the Puzzle overview, the way back leads to the Puzzle opened from it, as a new entry", () => {
    const { ui, browser } = start({ puzzles: {}, current: "acetic-acid" });
    ui.handlers.onGo(overview);
    ui.openPuzzle(26);
    browser.back();
    expect(ui.page()).toEqual(overview);
    expect(ui.view()).toMatchObject({ turned: true, index: 26 });
    ui.handlers.onBack();
    browser.settle();
    expect(ui.page()).toEqual({ kind: "puzzle", index: 26 });
    expect(browser.addresses).toEqual(["#puzzle-5", "#puzzle-overview", "#puzzle-27"]);
  });

  test("Menu.04 two quick clicks on a way back go back once", () => {
    const { ui, browser } = start({ puzzles: {}, current: "acetic-acid" });
    ui.openPuzzle(5);
    ui.handlers.onGo(how);
    ui.handlers.onBack();
    ui.handlers.onBack();
    browser.settle();
    expect(ui.page()).toEqual({ kind: "puzzle", index: 5 });
    ui.handlers.onGo(how);
    ui.handlers.onBack();
    browser.settle();
    expect(ui.page()).toEqual({ kind: "puzzle", index: 5 });
  });
});

test("Page.04 going to another page and back keeps the same game", () => {
  const { ui } = start();
  const game = ui.game();
  ui.handlers.onGo({ kind: "how" });
  ui.openPuzzle(0);
  expect(ui.game()).toBe(game);
});

test("List.03 the view has the Puzzles in order, and the Collections with their sizes and ranges of difficulty", () => {
  const { ui } = start();
  expect(ui.view().puzzles.map(p => p.id)).toEqual(PUZZLES.map(p => p.id));
  expect(ui.view().collections).toEqual([
    { name: "Everyday molecules", size: 11, easiest: 1, hardest: 24 },
    { name: "Kitchen and fruit", size: 15, easiest: 8, hardest: 32 },
    { name: "In the lab", size: 15, easiest: 2, hardest: 52 },
    { name: "Building blocks of life", size: 15, easiest: 7, hardest: 52 },
    { name: "Medicine cabinet", size: 15, easiest: 11, hardest: 55 },
    { name: "Sugars", size: 15, easiest: 11, hardest: 57 },
    { name: "Nature's signals", size: 15, easiest: 11, hardest: 69 },
  ]);
});

test("Panel.01 the view has the open Puzzle's difficulty", () => {
  const { ui } = start();
  expect(ui.view().difficulty).toBe(2); // Ethanol
  ui.openPuzzle(100);
  expect(ui.view().difficulty).toBe(69); // Anandamide
});

test("GlobalProgress.01 the open Puzzle is saved", () => {
  const { store, ui } = start();
  expect(store.saved.current).toBe("ethanol");
  ui.openPuzzle(4);
  expect(store.saved).toEqual({ puzzles: {}, current: "acetic-acid" });
  expect(ui.game().puzzle.id).toBe("acetic-acid");
  expect(ui.view()).toMatchObject({ index: 4, progress: store.saved });
});

test("GlobalProgress.01, List.01 a solved Puzzle is marked solved, and the UI is given the mark", () => {
  const { store, ui } = start({ puzzles: {}, current: "acetonitrile" });
  const k = (a: number, b: number) => ui.game().slots.findIndex(e => e.a === a && e.b === b);
  ui.handlers.onChange(k(0, 1), 1);
  for (let n = 0; n < 3; n++) ui.handlers.onChange(k(1, 2), 1);
  expect(store.saved).toEqual({ puzzles: { acetonitrile: "solved" }, current: "acetonitrile" });
  expect(ui.view()).toMatchObject({ status: { kind: "solved" }, progress: store.saved });
});

test("GlobalProgress.01 a Puzzle not yet solved isn't marked", () => {
  const { store, ui } = start({ puzzles: {}, current: "acetonitrile" });
  ui.handlers.onChange(0, 1);
  ui.handlers.onChange(1, 1);
  expect(store.saved.puzzles).toEqual({});
});

test("Input.01, Input.03 changes, Undo and Reset go to the game, and the UI shows the result", () => {
  const { store, ui } = start({ puzzles: {}, current: "acetic-acid" });
  ui.handlers.onChange(1, 1); // CH₃─C
  expect(ui.said.at(-1)).toEqual({ changed: true });
  expect(ui.view()).toMatchObject({ status: { kind: "open" }, canUndo: true, hasBonds: true });
  expect(ui.view().counts).toEqual({ used: 1, bondBudget: 4 }); // Board.05
  ui.handlers.onUndo();
  expect(ui.view()).toMatchObject({ status: { kind: "empty" }, canUndo: false, hasBonds: false });
  ui.handlers.onChange(1, 1);
  ui.handlers.onReset();
  expect(ui.view()).toMatchObject({ status: { kind: "empty" }, canUndo: false, hasBonds: false });
  expect(store.saved.puzzles).toEqual({});
});

describe("Help.01, Help.02", () => {
  // Serine's Slots: 0 NH₂─OH, 1 NH₂─CH, 2 OH─CH₂, 3 CH─CH₂, 4 CH─C, 5 CH₂─OH, 6 C─OH, 7 C═O.
  const SOLUTION = [0, 1, 1, 1, 1, 0, 1, 2];

  test("Help.01 the solution page gets the solution, and leaves the Puzzle Progress and Global Progress as they were", () => {
    const { store, ui } = start({ puzzles: {}, current: "serine" });
    ui.handlers.onChange(1, 1); // NH₂ 1,1 to CH 2,1
    const saved = structuredClone(store.saved);
    ui.openSolution(43);
    expect(ui.page()).toEqual({ kind: "solution", index: 43 });
    const shown = last(ui.solutions);
    expect(shown.order).toEqual(SOLUTION);
    expect(shown.status().kind).toBe("solved");
    expect(shown).not.toBe(ui.game());
    expect(ui.game().bonds()).toEqual([[0, 2, 1]]);
    expect(ui.game().canUndo).toBe(true);
    expect(ui.game().status().kind).toBe("open");
    expect(store.saved).toEqual(saved);
    ui.openPuzzle(43);
    ui.handlers.onUndo();
    expect(ui.game().bonds()).toEqual([]); // the undo history is as it was
  });

  test("Help.02 after the solution is shown, building Serine solves it and marks it solved", () => {
    const { store, ui } = start({ puzzles: {}, current: "serine" });
    ui.handlers.onChange(1, 1);
    ui.openSolution(43);
    ui.openPuzzle(43);
    SOLUTION.forEach((o, k) => { for (let n = k === 1 ? 1 : 0; n < o; n++) ui.handlers.onChange(k, 1); });
    expect(ui.view()).toMatchObject({ status: { kind: "solved" } });
    expect(store.saved.puzzles).toEqual({ serine: "solved" });
  });
});

describe("GlobalProgress.05, GlobalProgress.06, GlobalProgress.07", () => {
  const entry = (id: string) => (store: { saved: GlobalProgress }) => store.saved.puzzleProgress?.[id];

  test("GlobalProgress.05 a change and Undo keep the open Puzzle's Bonds and its undo history", () => {
    const { store, ui } = start({ puzzles: {}, current: "acetic-acid" });
    const aceticAcid = entry("acetic-acid");
    ui.handlers.onChange(1, 1);
    expect(aceticAcid(store)).toEqual({ bonds: [[1, 2, 1]], undo: [[]] });
    ui.handlers.onChange(2, 1);
    ui.handlers.onUndo();
    expect(aceticAcid(store)).toEqual({ bonds: [[1, 2, 1]], undo: [[]] });
  });

  test("GlobalProgress.05, Page.03 showing the solution saves nothing new, and the Puzzle opens again as it was", () => {
    const { store, ui } = start({ puzzles: {}, current: "acetic-acid" });
    const aceticAcid = entry("acetic-acid"), before = { bonds: [[1, 2, 1]], undo: [[]] };
    ui.handlers.onChange(1, 1);
    ui.openSolution(4);
    expect(store.saved).toEqual({ puzzles: {}, current: "acetic-acid", puzzleProgress: { "acetic-acid": before } });
    ui.openPuzzle(26);
    ui.openPuzzle(4);
    expect(ui.created.at(-1)).toEqual(["acetic-acid", before]);
    expect(ui.view()).toMatchObject({ status: { kind: "open" }, canUndo: true });
    expect(aceticAcid(store)).toEqual(before);
  });

  test("GlobalProgress.05, GlobalProgress.07 after the solution is shown, a change, Undo and Reset are kept as before", () => {
    const { store, ui } = start({ puzzles: {}, current: "acetic-acid" });
    ui.handlers.onChange(1, 1);
    ui.openSolution(4);
    ui.openPuzzle(4);
    ui.handlers.onChange(0, 1);
    expect(store.saved.puzzleProgress).toEqual({ "acetic-acid": { bonds: [[0, 2, 1], [1, 2, 1]], undo: [[], [[1, 2, 1]]] } });
    ui.handlers.onUndo();
    expect(store.saved.puzzleProgress).toEqual({ "acetic-acid": { bonds: [[1, 2, 1]], undo: [[]] } });
    ui.openSolution(4);
    ui.openPuzzle(4);
    ui.handlers.onReset();
    expect(store.saved).toEqual({ puzzles: {}, current: "acetic-acid" });
  });

  test("GlobalProgress.07 Reset removes what was kept, and no puzzleProgress is left", () => {
    const { store, ui } = start({ puzzles: {}, current: "acetonitrile" });
    ui.handlers.onChange(0, 1);
    expect(entry("acetonitrile")(store)).toBeDefined();
    ui.handlers.onReset();
    expect(store.saved).toEqual({ puzzles: {}, current: "acetonitrile" });
  });

  const reset: PuzzleProgressEntry = { bonds: [], undo: [] };

  test("GlobalProgress.06, Page.03, Puzzle.03 solving removes the Puzzle Progress, and the Puzzle opens again solved, with its solution and nothing to undo", () => {
    const { store, ui } = start({ puzzles: {}, current: "acetonitrile" });
    ui.handlers.onChange(0, 1);
    for (let n = 0; n < 3; n++) ui.handlers.onChange(1, 1);
    expect(store.saved).toEqual({ puzzles: { acetonitrile: "solved" }, current: "acetonitrile" });
    ui.openPuzzle(4);
    ui.openPuzzle(26);
    expect(ui.game().bonds()).toEqual([[0, 1, 1], [1, 2, 3]]);
    expect(ui.view()).toMatchObject({ status: { kind: "solved" }, canUndo: false, hasBonds: true });
    expect(store.saved).toEqual({ puzzles: { acetonitrile: "solved" }, current: "acetonitrile" });
  });

  test("GlobalProgress.06 solving marks the Puzzle solved and removes its Puzzle Progress in one write", () => {
    const { store, ui } = start({ puzzles: {}, current: "acetonitrile" });
    ui.handlers.onChange(0, 1);
    for (let n = 0; n < 2; n++) ui.handlers.onChange(1, 1);
    const writes = store.writes.length;
    ui.handlers.onChange(1, 1);
    expect(store.writes.slice(writes)).toEqual([{ puzzles: { acetonitrile: "solved" }, current: "acetonitrile" }]);
  });

  test("GlobalProgress.07, Page.03 after Reset, a Puzzle marked solved has an entry with no Bonds, and opens again with no Bonds", () => {
    const { store, ui } = start({ puzzles: { acetonitrile: "solved" }, current: "acetonitrile" });
    ui.handlers.onReset();
    expect(store.saved).toEqual({ puzzles: { acetonitrile: "solved" }, current: "acetonitrile", puzzleProgress: { acetonitrile: reset } });
    expect(ui.view()).toMatchObject({ status: { kind: "empty" }, hasBonds: false, progress: { puzzles: { acetonitrile: "solved" } } });
    ui.openPuzzle(4);
    ui.openPuzzle(26);
    expect(ui.view()).toMatchObject({ status: { kind: "empty" }, canUndo: false, hasBonds: false });
    expect(entry("acetonitrile")(store)).toEqual(reset);
  });

  test("GlobalProgress.05, GlobalProgress.06 a Puzzle marked solved that is played again is in progress, also after Undo back to no Bonds, until it is solved again", () => {
    const { store, ui } = start({ puzzles: { acetonitrile: "solved" }, current: "acetonitrile", puzzleProgress: { acetonitrile: reset } });
    const acetonitrile = entry("acetonitrile");
    ui.handlers.onChange(0, 1);
    expect(acetonitrile(store)).toEqual({ bonds: [[0, 1, 1]], undo: [[]] });
    ui.openPuzzle(4);
    ui.openPuzzle(26);
    expect(ui.game().bonds()).toEqual([[0, 1, 1]]);
    ui.handlers.onUndo();
    expect(acetonitrile(store)).toEqual(reset);
    ui.handlers.onChange(0, 1);
    for (let n = 0; n < 3; n++) ui.handlers.onChange(1, 1);
    expect(store.saved).toEqual({ puzzles: { acetonitrile: "solved" }, current: "acetonitrile" });
  });

  test("Puzzle.03, Page.03 a Puzzle marked solved whose entry can't be on the Grid opens with its solution, and the entry is removed", () => {
    for (const wrong of [{ bonds: [[0, 2, 1]], undo: [] }, { bonds: [], undo: [[[0, 2, 1]]] }] satisfies PuzzleProgressEntry[]) {
      const { store, ui } = start({ puzzles: { acetonitrile: "solved" }, current: "acetonitrile", puzzleProgress: { acetonitrile: wrong } });
      expect(ui.game().bonds()).toEqual([[0, 1, 1], [1, 2, 3]]);
      expect(store.saved).toEqual({ puzzles: { acetonitrile: "solved" }, current: "acetonitrile" });
    }
  });

  test("GlobalProgress.06 the entry of a solved Puzzle, as an older build saved it, opens as solved and is removed", () => {
    const { store, ui } = start({
      puzzles: { acetonitrile: "solved" }, current: "acetonitrile",
      puzzleProgress: { acetonitrile: { bonds: [[0, 1, 1], [1, 2, 3]], undo: [] } },
    });
    expect(ui.view()).toMatchObject({ status: { kind: "solved" }, canUndo: false });
    expect(store.saved).toEqual({ puzzles: { acetonitrile: "solved" }, current: "acetonitrile" });
  });

  test("GlobalProgress.01, GlobalProgress.06 a solved entry of a Puzzle that isn't marked solved opens as solved, and is replaced by the mark", () => {
    const { store, ui } = start({
      puzzles: {}, current: "acetonitrile",
      puzzleProgress: { acetonitrile: { bonds: [[0, 1, 1], [1, 2, 3]], undo: [] } },
    });
    expect(ui.view()).toMatchObject({ status: { kind: "solved" }, progress: { puzzles: { acetonitrile: "solved" } } });
    expect(store.saved).toEqual({ puzzles: { acetonitrile: "solved" }, current: "acetonitrile" });
  });

  test("GlobalProgress.05 an entry whose Bonds can't be on the Grid is removed when its Puzzle opens", () => {
    const { store } = start({ puzzles: {}, current: "acetonitrile", puzzleProgress: { acetonitrile: { bonds: [[0, 2, 1]], undo: [] } } });
    expect(store.saved).toEqual({ puzzles: {}, current: "acetonitrile" });
  });

  test("Page.03, GlobalProgress.05 opening a Puzzle goes on where it was left, and another Puzzle's Puzzle Progress stays kept", () => {
    const kept: PuzzleProgressEntry = { bonds: [[1, 2, 1]], undo: [[]] };
    const { store, ui } = start({ puzzles: {}, current: "glycine", puzzleProgress: { "acetic-acid": kept } });
    expect(ui.created).toEqual([["glycine", undefined]]);
    ui.openPuzzle(4);
    expect(ui.created.at(-1)).toEqual(["acetic-acid", kept]);
    expect(ui.game().bonds()).toEqual([[1, 2, 1]]);
    expect(ui.view().canUndo).toBe(true);
    ui.openPuzzle(26);
    ui.handlers.onChange(0, 1);
    expect(store.saved.puzzleProgress).toEqual({ "acetic-acid": kept, acetonitrile: { bonds: [[0, 1, 1]], undo: [[]] } });
  });
});
