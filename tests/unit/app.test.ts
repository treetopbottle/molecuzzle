import { describe, expect, test } from "vitest";
import { startApp } from "../../src/app.ts";
import { createGame } from "../../src/puzzle/game.ts";
import { COLLECTIONS, PUZZLES } from "../../src/puzzle/puzzles.ts";
import type { Game, Saved } from "../../src/puzzle/api.ts";
import type { PuzzleProgressEntry, GlobalProgress, Store } from "../../src/storage/api.ts";
import type { BoardModel, Handlers, SayResult, Ui, View } from "../../src/ui/api.ts";

/** The last of a list, which must have one. */
function last<T>(list: T[]): T {
  const item = list.at(-1);
  if (item === undefined) throw new Error("none yet");
  return item;
}

/**
 * A store in memory, and a UI that records what it is asked to do. Both are
 * typed as what startApp is given, so tsc checks they fit, as the real ones
 * must; the UI's open keeps the Game it is given, which a method allows.
 */
function start(stored: GlobalProgress = { puzzles: {}, current: null }) {
  const store: Store & { saved: GlobalProgress; writes: GlobalProgress[] } = {
    saved: stored, writes: [],
    load: () => store.saved,
    update(change) { store.saved = change(store.saved); store.writes.push(store.saved); return store.saved; },
  };
  const opened: Game[] = [], views: View[] = [], said: SayResult[] = [], solutions: BoardModel[] = [];
  const created: [string, Partial<Saved> | undefined][] = [];
  let handlers: Handlers | undefined;
  startApp({
    collections: COLLECTIONS, store,
    createGame(puzzle, saved) { created.push([puzzle.id, saved]); return createGame(puzzle, saved); },
    createUi(given) {
      handlers = given;
      const ui: Ui = {
        open(game: Game) { opened.push(game); },
        render(view) { views.push(view); },
        say(result) { said.push(result); },
        showSolution(model) { solutions.push(model); },
      };
      return ui;
    },
  });
  if (!handlers) throw new Error("startApp made no UI");
  const ui = { handlers, opened, views, said, solutions, created, view: () => last(views), game: () => last(opened) };
  return { store, ui };
}

test("Page.02 it opens the stored Puzzle, or Puzzle 1 if that is missing or unknown", () => {
  expect(start({ puzzles: {}, current: "1-4-benzoquinone" }).ui.view().index).toBe(86);
  expect(start({ puzzles: {}, current: "1-4-benzoquinone" }).ui.game().puzzle.id).toBe("1-4-benzoquinone");
  expect(start({ puzzles: {}, current: null }).ui.view().index).toBe(0);
  expect(start({ puzzles: {}, current: "no-such-puzzle" }).ui.view().index).toBe(0);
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
  ui.handlers.onOpen(100);
  expect(ui.view().difficulty).toBe(69); // Anandamide
});

test("GlobalProgress.01 the open Puzzle is saved", () => {
  const { store, ui } = start();
  expect(store.saved.current).toBe("ethanol");
  ui.handlers.onOpen(4);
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

test("Input.01, Input.03 changes, Undo and Reset go to the game, the UI shows the result, and Show solution goes to the UI", () => {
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
  ui.handlers.onShowSolution();
  expect(ui.solutions).toHaveLength(1);
  expect(store.saved.puzzles).toEqual({});
});

describe("Help.01, Help.02", () => {
  // Serine's Slots: 0 NH₂─OH, 1 NH₂─CH, 2 OH─CH₂, 3 CH─CH₂, 4 CH─C, 5 CH₂─OH, 6 C─OH, 7 C═O.
  const SOLUTION = [0, 1, 1, 1, 1, 0, 1, 2];

  test("Help.01 Show solution gives the UI the solution, and leaves the Puzzle Progress and Global Progress as they were", () => {
    const { store, ui } = start({ puzzles: {}, current: "serine" });
    ui.handlers.onChange(1, 1); // NH₂ 1,1 to CH 2,1
    const saved = structuredClone(store.saved), views = ui.views.length;
    ui.handlers.onShowSolution();
    const shown = last(ui.solutions);
    expect(shown.order).toEqual(SOLUTION);
    expect(shown.status().kind).toBe("solved");
    expect(shown).not.toBe(ui.game());
    expect(ui.game().bonds()).toEqual([[0, 2, 1]]);
    expect(ui.game().canUndo).toBe(true);
    expect(ui.game().status().kind).toBe("open");
    expect(ui.views).toHaveLength(views); // nothing to show again: nothing changed
    expect(store.saved).toEqual(saved);
    ui.handlers.onUndo();
    expect(ui.game().bonds()).toEqual([]); // the undo history is as it was
  });

  test("Help.02 after the solution is shown, building Serine solves it and marks it solved", () => {
    const { store, ui } = start({ puzzles: {}, current: "serine" });
    ui.handlers.onChange(1, 1);
    ui.handlers.onShowSolution();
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
    ui.handlers.onShowSolution();
    expect(store.saved).toEqual({ puzzles: {}, current: "acetic-acid", puzzleProgress: { "acetic-acid": before } });
    ui.handlers.onOpen(26);
    ui.handlers.onOpen(4);
    expect(ui.created.at(-1)).toEqual(["acetic-acid", before]);
    expect(ui.view()).toMatchObject({ status: { kind: "open" }, canUndo: true });
    expect(aceticAcid(store)).toEqual(before);
  });

  test("GlobalProgress.05, GlobalProgress.07 after the solution is shown, a change, Undo and Reset are kept as before", () => {
    const { store, ui } = start({ puzzles: {}, current: "acetic-acid" });
    ui.handlers.onChange(1, 1);
    ui.handlers.onShowSolution();
    ui.handlers.onChange(0, 1);
    expect(store.saved.puzzleProgress).toEqual({ "acetic-acid": { bonds: [[0, 2, 1], [1, 2, 1]], undo: [[], [[1, 2, 1]]] } });
    ui.handlers.onUndo();
    expect(store.saved.puzzleProgress).toEqual({ "acetic-acid": { bonds: [[1, 2, 1]], undo: [[]] } });
    ui.handlers.onShowSolution();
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
    ui.handlers.onOpen(4);
    ui.handlers.onOpen(26);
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
    ui.handlers.onOpen(4);
    ui.handlers.onOpen(26);
    expect(ui.view()).toMatchObject({ status: { kind: "empty" }, canUndo: false, hasBonds: false });
    expect(entry("acetonitrile")(store)).toEqual(reset);
  });

  test("GlobalProgress.05, GlobalProgress.06 a Puzzle marked solved that is played again is in progress, also after Undo back to no Bonds, until it is solved again", () => {
    const { store, ui } = start({ puzzles: { acetonitrile: "solved" }, current: "acetonitrile", puzzleProgress: { acetonitrile: reset } });
    const acetonitrile = entry("acetonitrile");
    ui.handlers.onChange(0, 1);
    expect(acetonitrile(store)).toEqual({ bonds: [[0, 1, 1]], undo: [[]] });
    ui.handlers.onOpen(4);
    ui.handlers.onOpen(26);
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
    ui.handlers.onOpen(4);
    expect(ui.created.at(-1)).toEqual(["acetic-acid", kept]);
    expect(ui.game().bonds()).toEqual([[1, 2, 1]]);
    expect(ui.view().canUndo).toBe(true);
    ui.handlers.onOpen(26);
    ui.handlers.onChange(0, 1);
    expect(store.saved.puzzleProgress).toEqual({ "acetic-acid": kept, acetonitrile: { bonds: [[0, 1, 1]], undo: [[]] } });
  });
});
