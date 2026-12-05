// @vitest-environment happy-dom
import { beforeEach, describe, expect, test, vi, type Mock } from "vitest";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createUi } from "../../../src/ui/ui.ts";
import { createGame } from "../../../src/puzzle/game.ts";
import { difficulty } from "../../../src/puzzle/difficulty.ts";
import { COLLECTIONS, PUZZLES } from "../../../src/puzzle/puzzles.ts";
import type { ChangeResult, Game, Puzzle } from "../../../src/puzzle/api.ts";
import type { GlobalProgress } from "../../../src/storage/api.ts";
import type { Handlers } from "../../../src/ui/api.ts";
import { attr, one } from "../../helpers/dom.ts";
import { build } from "../../helpers/draw.ts";

// The page's body, from index.html, without its script.
const page = resolve(dirname(fileURLToPath(import.meta.url)), "../../../src/ui/index.html");
const html = readFileSync(page, "utf8").match(/<body>([\s\S]*)<\/body>/);
if (!html) throw new Error("index.html has no body");
const body = html[1].replace(/<script[\s\S]*?<\/script>/g, "");

let handlers: Record<keyof Handlers, Mock>;
beforeEach(() => {
  document.body.innerHTML = body;
  handlers = { onChange: vi.fn(), onOpen: vi.fn(), onUndo: vi.fn(), onReset: vi.fn(), onShowSolution: vi.fn() };
});

const collections = COLLECTIONS.map(c => {
  const scores = c.puzzles.map(difficulty);
  return { name: c.name, size: c.puzzles.length, easiest: Math.min(...scores), hardest: Math.max(...scores) };
});
const view = (index: number, game: Game, progress: GlobalProgress = { puzzles: {}, current: PUZZLES[index].id }) => ({
  puzzles: PUZZLES, collections, index, progress, difficulty: difficulty(PUZZLES[index]),
  status: game.status(), counts: game.counts(), canUndo: game.canUndo, hasBonds: game.order.some(Boolean),
});
function show(index: number, { progress, confirm }: { progress?: GlobalProgress; confirm?: () => boolean } = {}) {
  const ui = createUi(document, handlers, { confirm: confirm ?? (() => true) });
  const game = createGame(PUZZLES[index]);
  ui.open(game);
  ui.render(view(index, game, progress));
  return { ui, game };
}
const button = (name: string) => {
  const found = document.querySelector<HTMLButtonElement>(`button[aria-label="${name}"]`)
    ?? [...document.querySelectorAll("button")].find(b => b.textContent === name);
  if (!found) throw new Error(`no button ${name}`);
  return found;
};
const key = (init: KeyboardEventInit) => document.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, cancelable: true, ...init }));

test("Input.01, Input.02 the Board, the buttons and Ctrl+Z call their handlers", () => {
  const { ui, game } = show(4); // Acetic acid
  game.change(0, 1);
  ui.render(view(4, game));
  one(document, ".edge").dispatchEvent(new MouseEvent("click", { bubbles: true }));
  expect(handlers.onChange).toHaveBeenCalledWith(0, 1);
  button("Undo").click();
  key({ key: "z", ctrlKey: true });
  key({ key: "Z", metaKey: true });
  key({ key: "z" });
  expect(handlers.onUndo).toHaveBeenCalledTimes(3);
  button("Reset").click();
  expect(handlers.onReset).toHaveBeenCalledTimes(1);
});

test("Input.03 Undo is disabled with nothing to undo, Reset with no Bonds and nothing to undo", () => {
  const { ui, game } = show(4);
  expect(button("Undo").disabled).toBe(true);
  expect(button("Reset").disabled).toBe(true);
  expect(button("Show solution").disabled).toBe(false);
  game.change(0, 1);
  ui.render(view(4, game));
  expect(button("Undo").disabled).toBe(false);
  expect(button("Reset").disabled).toBe(false);
});

test("Input.03 Reset is enabled with no Bonds but something to undo", () => {
  const { ui, game } = show(4);
  game.change(0, 1);
  game.change(0, -1);
  ui.render(view(4, game));
  expect(button("Reset").disabled).toBe(false);
});

test("Input.03 Show solution calls onShowSolution at once, and asks nothing", () => {
  const confirm = vi.fn(() => false);
  show(43, { confirm });
  button("Show solution").click();
  expect(handlers.onShowSolution).toHaveBeenCalledTimes(1);
  expect(confirm).not.toHaveBeenCalled();
});

test("Input.05 with no confirm of its own, createUi asks with the page's window", () => {
  const confirm = vi.fn(() => true);
  vi.stubGlobal("confirm", confirm); // happy-dom's window has none
  try {
    const ui = createUi(document, handlers);
    const game = createGame(PUZZLES[4]);
    ui.open(game);
    game.change(0, 1);
    ui.render(view(4, game));
    button("Reset").click();
    expect(confirm.mock.calls).toEqual([["Reset this puzzle? Its bonds and undo history are removed."]]);
    expect(handlers.onReset).toHaveBeenCalledTimes(1);
  } finally {
    vi.unstubAllGlobals();
  }
});

test("Input.05 Reset asks first, and only after OK calls onReset", () => {
  const answers = [false, true], confirm = vi.fn(() => answers.shift() ?? false);
  const { ui, game } = show(4, { confirm });
  game.change(0, 1);
  ui.render(view(4, game));
  button("Reset").click();
  expect(handlers.onReset).not.toHaveBeenCalled();
  button("Reset").click();
  expect(handlers.onReset).toHaveBeenCalledTimes(1);
  expect(confirm.mock.calls).toEqual(Array(2).fill(["Reset this puzzle? Its bonds and undo history are removed."]));
});

test("Messages.02 say words why a Bond isn't made, and says nothing without a reason", () => {
  // The Grid of the Grid.02 example, which isn't a Puzzle's: its two Slots cross.
  const crossing: Puzzle = {
    id: "crossing", name: "Crossing", formula: "C2H4O2", fact: "Not a Puzzle.", rows: 3, cols: 3,
    atoms: [["O", 0, 1, 0], ["C", 1, 0, 2], ["C", 1, 2, 2], ["O", 2, 1, 0]], solution: [],
  };
  const ui = createUi(document, handlers, { confirm: () => true });
  const game = createGame(crossing);
  ui.open(game);
  const message = () => one(document, '[role="alert"]');
  const result = (r: ChangeResult) => r; // as the game gives it
  game.change(game.slots.findIndex(e => e.horizontal), 1); // CH₂ 2,1 to CH₂ 2,3
  ui.say(result({ changed: false }));
  ui.say(result({ changed: true }));
  expect(message().textContent).toBe("");
  ui.say(game.change(game.slots.findIndex(e => !e.horizontal), 1)); // O 1,2 to O 3,2
  expect(message().textContent).toBe("Bonds can't cross.");
  // @ts-expect-error a reason the game doesn't give, which the UI words as none
  ui.say({ changed: false, reason: "full", atom: 0 });
  expect(message().textContent).toBe("Bonds can't cross."); // no reason to give: the message stays as it was
});

test("Panel.05 createUi gives the Elements it was made with to the key", () => {
  const ui = createUi(document, handlers, { confirm: () => true, elements: [{ symbol: "C", valence: 4 }, { symbol: "O", valence: 2 }] });
  const game = createGame(PUZZLES[4]);
  ui.open(game);
  ui.render(view(4, game));
  expect([...document.querySelectorAll("#info figure")].map(f => f.getAttribute("aria-label"))).toEqual(["Carbon: 4 bonds", "Oxygen: 2 bonds"]);
});

test("Board.05 the counts line: the Bonds used of the Bond Budget, and nothing on which Atoms are right", () => {
  const { ui, game } = show(4, {}); // Acetic acid, Bond Budget 4
  const line = () => one(document, "#counts");
  const render = () => ui.render(view(4, game));
  const make = (k: number, times: number) => { for (let n = 0; n < times; n++) game.change(k, 1); render(); };
  const bond = (a: number, b: number) => game.slots.findIndex(e => e.a === a && e.b === b); // O 0, CH₃ 1, C 2, OH 3
  expect(line().textContent).toBe("Bonds 0 of 4");
  make(bond(0, 2), 3); // O≡C
  make(bond(2, 3), 1); // C─OH
  expect(line().textContent).toBe("Bonds 4 of 4");
  expect(line().querySelector(".warn")).toBeNull();
  make(bond(2, 3), 1); // C═OH
  make(bond(1, 2), 1); // CH₃─C
  expect(line().textContent).toBe("Bonds 6 of 4");
  expect(one(line(), ".warn").textContent).toBe("Bonds 6 of 4");
  const parts = [...line().querySelectorAll("[aria-label]")];
  expect(parts.map(e => e.getAttribute("aria-label"))).toEqual(["Bonds used, of the bond budget: 6 of 4"]);
  expect(parts.every(e => e.getAttribute("role") === "img")).toBe(true);
  expect(line().textContent).not.toMatch(/few|many/i); // it doesn't say whether a Bond is right
  expect(line().getAttribute("role")).toBeNull(); // the status line is the page's one status
});

test("Board.05 the line is the same when the Puzzle is solved", () => {
  const game = createGame(PUZZLES[4]);
  const ui = createUi(document, handlers, { confirm: () => true });
  ui.open(game);
  build(game);
  ui.render(view(4, game));
  expect(game.status().kind).toBe("solved");
  expect(one(document, "#counts").textContent).toBe("Bonds 4 of 4");
  expect(document.querySelector("#counts .warn")).toBeNull();
});

test("Panel.01, Panel.03 ‹, › and Next puzzle → open their Puzzle", () => {
  const { ui, game } = show(4);
  button("Previous puzzle").click();
  button("Next puzzle").click();
  build(game);
  ui.render(view(4, game));
  button("Next puzzle →").click();
  expect(handlers.onOpen.mock.calls).toEqual([[3], [5], [5]]);
});

/** The group named "Puzzles" by its heading. */
function puzzlesGroup(): HTMLElement {
  const group = one(document, '[role="group"][aria-labelledby]');
  expect(document.getElementById(attr(group, "aria-labelledby"))?.textContent).toBe("Puzzles");
  return group;
}

test("List.03 the page shows the headings of the Collections in the group Puzzles, each naming the list of its buttons", () => {
  show(0);
  const group = puzzlesGroup();
  const headings = [...group.querySelectorAll("h3")];
  expect(headings.map(h => h.textContent)).toEqual([
    "Everyday molecules (difficulty 1–24)",
    "Kitchen and fruit (difficulty 8–32)",
    "In the lab (difficulty 2–52)",
    "Building blocks of life (difficulty 7–52)",
    "Medicine cabinet (difficulty 11–55)",
    "Sugars (difficulty 11–57)",
    "Nature's signals (difficulty 11–69)",
  ]);
  const lab = one(group, `ol[aria-labelledby="${headings[2].id}"]`);
  expect([...lab.querySelectorAll("button")].map(b => b.getAttribute("aria-label"))).toEqual(Array.from({ length: 15 }, (_, i) => `Puzzle ${27 + i}`));
});

test("List.01, List.02 a button per Puzzle opens it, and the header shows the score", () => {
  show(2, { progress: { puzzles: { ethanol: "solved" }, current: "nitrogen" } });
  const list = puzzlesGroup();
  expect([...list.querySelectorAll("button")].slice(0, 3).map(b => b.getAttribute("aria-label")))
    .toEqual(["Puzzle 1: Ethanol, solved", "Puzzle 2", "Puzzle 3"]);
  expect(list.querySelectorAll("button")).toHaveLength(101);
  expect(attr(one(list, '[aria-current="true"]'), "aria-label")).toBe("Puzzle 3");
  expect(one(document, "header").textContent).toContain("Solved 1 of 101");
  button("Puzzle 32").click();
  expect(handlers.onOpen).toHaveBeenCalledWith(31);
});

describe("Solution", () => {
  const shows = (id: string) => !one(document, `#${id}`).hidden;
  const focused = () => document.activeElement?.id;
  /** Serine, with a Bond NH₂ 1,1 to CH 2,1, and its solution view open. */
  function solution() {
    const { ui, game } = show(43);
    game.change(1, 1);
    ui.render(view(43, game));
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    ui.showSolution(createGame(PUZZLES[43], { bonds: PUZZLES[43].solution }));
    return { ui, game, scrollTo };
  }

  test("Page.01, Solution.01 the page opens on the play view, and showSolution shows the solution view instead", () => {
    show(43);
    expect([shows("play"), shows("solution")]).toEqual([true, false]);
    solution();
    expect([shows("play"), shows("solution")]).toEqual([false, true]);
    expect(one(document, "#solutionTitle").textContent).toBe("The solution of Puzzle 44");
    expect(one(document, "#solutionCard").textContent).toContain("Puzzle 44 · Difficulty 12");
    expect(attr(one(document, "#solutionBoard"), "aria-label")).toBe("Solution, 4 by 2");
    expect(document.querySelectorAll("#solutionBoard .bond")).toHaveLength(6);
  });

  test("Solution.05 the page scrolls to the top, and focus goes to Back to my board", () => {
    const { scrollTo } = solution();
    expect(scrollTo).toHaveBeenCalledWith(0, 0);
    expect(focused()).toBe("btnBack");
    expect(button("← Back to my board").id).toBe("btnBack");
  });

  test("Input.02 on the solution view, Ctrl+Z and Cmd+Z do nothing", () => {
    solution();
    key({ key: "z", ctrlKey: true });
    key({ key: "z", metaKey: true });
    expect(handlers.onUndo).not.toHaveBeenCalled();
  });

  test("Solution.03 Back to my board shows the play view as it was, with focus on Show solution", () => {
    const { game } = solution();
    button("← Back to my board").click();
    expect([shows("play"), shows("solution")]).toEqual([true, false]);
    expect(focused()).toBe("btnSolve");
    expect(game.bonds()).toEqual([[0, 2, 1]]);
    expect(button("Undo").disabled).toBe(false);
    expect(attr(one(document, '#board .edge[data-order="1"]'), "aria-label")).toBe("N 1,1 to C 2,1: single bond");
    expect(handlers.onUndo).not.toHaveBeenCalled();
  });

  test("Solution.03 Escape shows the play view, and only on the solution view", () => {
    solution();
    key({ key: "Escape" });
    expect([shows("play"), shows("solution")]).toEqual([true, false]);
    expect(focused()).toBe("btnSolve");
    button("Undo").focus();
    key({ key: "Escape" });
    expect(focused()).toBe("btnUndo");
  });

  test("Solution.03 a Board that was solved doesn't pulse again after Back", () => {
    const { ui, game } = show(26); // Acetonitrile
    build(game);
    ui.render(view(26, game));
    const board = one(document, "#board");
    expect(board.classList.contains("pulse")).toBe(true);
    ui.showSolution(createGame(PUZZLES[26], { bonds: PUZZLES[26].solution }));
    button("← Back to my board").click();
    ui.render(view(26, game));
    expect(board.classList.contains("pulse")).toBe(false);
    expect(board.classList.contains("solved")).toBe(true);
  });

  test("Solution.04 Next puzzle → goes to onOpen, and open shows the play view with focus on Show solution", () => {
    const { ui } = solution();
    // The card's own button: the panel's hidden one comes first on the page.
    const card = one(document, "#solutionCard button[data-open]");
    expect(card.textContent).toBe("Next puzzle →");
    card.click();
    expect(handlers.onOpen).toHaveBeenCalledWith(44);
    const next = createGame(PUZZLES[46]);
    ui.open(next);
    ui.render(view(44, next));
    expect([shows("play"), shows("solution")]).toEqual([true, false]);
    expect(focused()).toBe("btnSolve");
  });

  test("Solution.04 open on the play view leaves focus where it is", () => {
    const { ui } = show(43);
    button("Next puzzle").focus();
    ui.open(createGame(PUZZLES[46]));
    expect(focused()).toBe("next");
  });
});
