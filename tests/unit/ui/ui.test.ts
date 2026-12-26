// @vitest-environment happy-dom
import { beforeEach, describe, expect, test, vi, type Mock } from "vitest";
import { createUi } from "../../../src/ui/ui.ts";
import { createGame } from "../../../src/puzzle/game.ts";
import { difficulty } from "../../../src/puzzle/difficulty.ts";
import { COLLECTIONS, PUZZLES } from "../../../src/puzzle/puzzles.ts";
import type { ChangeResult, Game, Puzzle } from "../../../src/puzzle/api.ts";
import type { GlobalProgress } from "../../../src/storage/api.ts";
import type { Handlers, Page } from "../../../src/ui/api.ts";
import { attr, indexBody, one } from "../../helpers/dom.ts";
import { build } from "../../helpers/draw.ts";

const body = indexBody();

const puzzlePage = (index: number): Page => ({ kind: "puzzle", index });
let handlers: Record<keyof Handlers, Mock>;
beforeEach(() => {
  document.body.innerHTML = body;
  handlers = { onChange: vi.fn(), onGo: vi.fn(), onBack: vi.fn(), onUndo: vi.fn(), onReset: vi.fn() };
});

const collections = COLLECTIONS.map(c => {
  const scores = c.puzzles.map(difficulty);
  return { name: c.name, size: c.puzzles.length, easiest: Math.min(...scores), hardest: Math.max(...scores) };
});
const view = (index: number, game: Game, progress: GlobalProgress = { puzzles: {}, current: PUZZLES[index].id }, turned = false) => ({
  turned, boardOf: (i: number) => createGame(PUZZLES[i], progress.puzzles[PUZZLES[i].id] ? { bonds: PUZZLES[i].solution } : undefined),
  puzzles: PUZZLES, collections, index, progress, difficulty: difficulty(PUZZLES[index]),
  status: game.status(), counts: game.counts(), canUndo: game.canUndo, hasBonds: game.order.some(Boolean),
});
function show(index: number, { progress, confirm }: { progress?: GlobalProgress; confirm?: () => boolean } = {}) {
  const ui = createUi(document, handlers, { confirm: confirm ?? (() => true) });
  const game = createGame(PUZZLES[index]);
  ui.open(puzzlePage(index), game);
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

test("Input.05 with no confirm of its own, createUi asks with the page's window", () => {
  const confirm = vi.fn(() => true);
  vi.stubGlobal("confirm", confirm); // happy-dom's window has none
  try {
    const ui = createUi(document, handlers);
    const game = createGame(PUZZLES[4]);
    ui.open(puzzlePage(4), game);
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
  ui.open(puzzlePage(0), game);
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
  ui.open(puzzlePage(4), game);
  ui.render(view(4, game));
  for (const id of ["pagePuzzle", "pageHow"]) // both pages show it
    expect([...document.querySelectorAll(`#${id} figure`)].map(f => f.getAttribute("aria-label"))).toEqual(["Carbon: 4 bonds", "Oxygen: 2 bonds"]);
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
  ui.open(puzzlePage(4), game);
  build(game);
  ui.render(view(4, game));
  expect(game.status().kind).toBe("solved");
  expect(one(document, "#counts").textContent).toBe("Bonds 4 of 4");
  expect(document.querySelector("#counts .warn")).toBeNull();
});

test("Menu.03, Panel.03 ‹, › and Next puzzle → open their Puzzle", () => {
  const { ui, game } = show(4);
  button("Previous puzzle").click();
  button("Next puzzle").click();
  build(game);
  ui.render(view(4, game));
  button("Next puzzle →").click();
  expect(handlers.onGo.mock.calls).toEqual([[puzzlePage(3)], [puzzlePage(5)], [puzzlePage(5)]]);
});

/** The Puzzle overview, and its group named by its heading. */
function puzzlesGroup(): HTMLElement {
  const group = one(document, '[role="group"][aria-labelledby]');
  expect(document.getElementById(attr(group, "aria-labelledby"))?.textContent).toBe("Puzzle overview");
  return group;
}

function overview(index: number, progress?: GlobalProgress) {
  const { ui, game } = show(index, { progress });
  ui.open({ kind: "overview" }, game);
  ui.render(view(index, game, progress));
}

describe("List.04", () => {
  /** The Puzzle overview with Puzzle 1 solved, on a screen that can change its width. */
  function overviewOn(wide: boolean) {
    let listener = () => {};
    const screen = { matches: wide, onChange(f: () => void) { listener = f; } };
    const progress: GlobalProgress = { puzzles: { ethanol: "solved" }, current: "acetic-acid" };
    const ui = createUi(document, handlers, { wide: screen });
    const game = createGame(PUZZLES[4]), shown = view(4, game, progress), boardOf = vi.fn(shown.boardOf);
    const visit = (page: Page) => { ui.open(page, game); ui.render({ ...shown, boardOf }); };
    visit({ kind: "overview" });
    return { visit, boardOf, resize(to: boolean) { screen.matches = to; listener(); } };
  }
  const pictures = () => document.querySelectorAll("#puzzles button svg").length;
  const pressed = () => ["Pictures", "Numbers"].map(name => button(name).getAttribute("aria-pressed"));
  const choice = () => one<HTMLElement>(document, "#choice");
  const first = () => one(document, "#puzzles button");

  test("List.04 a wide screen shows pictures first, with the name of a solved Puzzle, and can switch to numbers and back", () => {
    overviewOn(true);
    expect(choice().hidden).toBe(false);
    expect(pressed()).toEqual(["true", "false"]);
    expect(pictures()).toBe(101);
    expect(one(first(), ".label").textContent).toBe("1 ✓ Ethanol");
    expect(one(button("Puzzle 5"), ".label").textContent).toBe("5");
    expect(attr(first(), "aria-label")).toBe("Puzzle 1: Ethanol, solved");
    button("Numbers").click();
    expect(pressed()).toEqual(["false", "true"]);
    expect(pictures()).toBe(0);
    expect(first().textContent).toBe("1 ✓");
    button("Pictures").click();
    expect(pictures()).toBe(101);
  });

  test("List.04 the choice stays while the page isn't reloaded", () => {
    const { visit } = overviewOn(true);
    button("Numbers").click();
    visit(puzzlePage(4));
    visit({ kind: "overview" });
    expect(pressed()).toEqual(["false", "true"]);
    expect(pictures()).toBe(0);
  });

  test("List.04 a narrow screen has only numbers and no choice, also when the screen gets narrow", () => {
    const { boardOf, resize } = overviewOn(false);
    expect(choice().hidden).toBe(true);
    expect(pictures()).toBe(0);
    expect(boardOf).not.toHaveBeenCalled();
    resize(true);
    expect(choice().hidden).toBe(false);
    expect(pictures()).toBe(101);
    resize(false);
    expect(choice().hidden).toBe(true);
    expect(pictures()).toBe(0);
  });
});

test("List.03 the page shows the headings of the Collections in the group Puzzle overview, each naming the list of its buttons", () => {
  overview(0);
  const group = puzzlesGroup();
  const headings = [...group.querySelectorAll("h2")];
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
  overview(2, { puzzles: { ethanol: "solved" }, current: "nitrogen" });
  const list = puzzlesGroup();
  expect([...list.querySelectorAll("button")].slice(0, 3).map(b => b.getAttribute("aria-label")))
    .toEqual(["Puzzle 1: Ethanol, solved", "Puzzle 2", "Puzzle 3"]);
  expect(list.querySelectorAll("button")).toHaveLength(101);
  expect(attr(one(list, '[aria-current="true"]'), "aria-label")).toBe("Puzzle 3");
  expect(one(document, "header").textContent).toContain("Solved 1 of 101");
  button("Puzzle 32").click();
  expect(handlers.onGo).toHaveBeenCalledWith(puzzlePage(31));
});

describe("Pages", () => {
  const shows = () => [...document.querySelectorAll("main")].filter(m => !m.hidden).map(m => m.id);
  const focused = () => document.activeElement;
  const heading = (id: string) => one(document, `#${id} h1`);
  const solutionOf = (index: number) => createGame(PUZZLES[index], { bonds: PUZZLES[index].solution });
  /** Goes from the Puzzle page of Serine, with a Bond NH₂ 1,1 to CH 2,1, to another page. */
  function go(to: Page) {
    const { ui, game } = show(43);
    game.change(1, 1);
    ui.render(view(43, game));
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    scrollTo.mockClear();
    ui.open(to, game, to.kind === "solution" ? solutionOf(43) : undefined);
    ui.render(view(43, game));
    return { ui, game, scrollTo };
  }
  const solution: Page = { kind: "solution", index: 43 };

  test("Page.01 one page shows at a time, each with its heading and the menu", () => {
    for (const [to, id, text] of [[puzzlePage(43), "pagePuzzle", null], [solution, "pageSolution", "The solution of Puzzle 44"],
      [{ kind: "overview" }, "pageOverview", "Puzzle overview"], [{ kind: "how" }, "pageHow", "How to play"]] satisfies [Page, string, string | null][]) {
      document.body.innerHTML = body;
      go(to);
      expect(shows()).toEqual([id]);
      if (text) expect(heading(id).textContent).toBe(text);
      expect(one(document, "header nav").closest("[hidden]")).toBeNull();
    }
  });

  test("Page.01 the menu's buttons open their pages", () => {
    show(43);
    for (const name of ["Puzzle overview", "Puzzle 44", "Solution", "How to play"]) button(name).click();
    expect(handlers.onGo.mock.calls).toEqual([[{ kind: "overview" }], [puzzlePage(43)], [solution], [{ kind: "how" }]]);
  });

  test("Page.05 going to another page scrolls to the top, and focus goes to its heading", () => {
    for (const [to, id] of [[solution, "pageSolution"], [{ kind: "overview" }, "pageOverview"], [{ kind: "how" }, "pageHow"], [puzzlePage(44), "pagePuzzle"]] satisfies [Page, string][]) {
      document.body.innerHTML = body;
      const { scrollTo } = go(to);
      expect(scrollTo).toHaveBeenCalledWith(0, 0);
      expect(focused()).toBe(heading(id));
    }
  });

  test("Page.05 the first page, and a change on it, leave focus where it is", () => {
    const { ui, game } = show(43);
    expect(focused()).toBe(document.body);
    button("How to play").focus();
    game.change(1, 1);
    ui.render(view(43, game));
    expect(focused()).toBe(button("How to play"));
  });

  test("Page.05 focus stays on ‹ or › that the Player used, until it is disabled", () => {
    const { ui } = show(98);
    handlers.onGo.mockImplementation((to: { index: number }) => { // as app.ts does
      const next = createGame(PUZZLES[to.index]);
      ui.open(puzzlePage(to.index), next);
      ui.render(view(to.index, next));
    });
    const next = button("Next puzzle");
    next.focus();
    next.click();
    expect(focused()).toBe(next);
    next.click();
    expect(next.disabled).toBe(true);
    expect(focused()).toBe(heading("pagePuzzle"));
    button("Previous puzzle").click();
    expect(focused()).toBe(button("Previous puzzle"));
  });

  test("Solution.01 the solution page has the drawing and the card", () => {
    go(solution);
    expect(one(document, "#solutionCard").textContent).toContain("Puzzle 44 · Difficulty 12");
    expect(attr(one(document, "#solutionBoard"), "aria-label")).toBe("Solution, 4 by 2");
    expect(document.querySelectorAll("#solutionBoard .bond")).toHaveLength(6);
  });

  test("Input.02 Ctrl+Z and Cmd+Z do nothing on every page but the Puzzle page", () => {
    for (const to of [solution, { kind: "overview" }, { kind: "how" }] satisfies Page[]) {
      document.body.innerHTML = body;
      go(to);
      key({ key: "z", ctrlKey: true });
      key({ key: "z", metaKey: true });
    }
    expect(handlers.onUndo).not.toHaveBeenCalled();
  });

  test("Solution.03, Menu.02 Back to my board, Escape and the turned button go back, and Escape only on the solution page", () => {
    const { ui, game } = go(solution);
    ui.render(view(43, game, undefined, true));
    button("← Back to my board").click();
    key({ key: "Escape" });
    button("Back to: Puzzle 44").click();
    expect(handlers.onBack).toHaveBeenCalledTimes(3);
    ui.open(puzzlePage(43), game);
    ui.render(view(43, game));
    key({ key: "Escape" });
    expect(handlers.onBack).toHaveBeenCalledTimes(3);
    expect(handlers.onGo).not.toHaveBeenCalled();
    expect(attr(one(document, '#board .edge[data-order="1"]'), "aria-label")).toBe("N 1,1 to C 2,1: single bond");
    expect(button("Undo").disabled).toBe(false);
    button("Solution").click();
    expect(handlers.onGo).toHaveBeenCalledWith(solution);
  });

  test("Board.03 a Board that was solved doesn't pulse again when the Player comes back from any page", () => {
    for (const to of [{ kind: "solution", index: 26 }, { kind: "overview" }, { kind: "how" }] satisfies Page[]) {
      document.body.innerHTML = body;
      const { ui, game } = show(26); // Acetonitrile
      build(game);
      ui.render(view(26, game));
      const board = one(document, "#board");
      expect(board.classList.contains("pulse")).toBe(true);
      ui.open(to, game, to.kind === "solution" ? solutionOf(26) : undefined);
      ui.render(view(26, game));
      ui.open(puzzlePage(26), game);
      ui.render(view(26, game));
      expect(board.classList.contains("pulse")).toBe(false);
      expect(board.classList.contains("solved")).toBe(true);
    }
  });

  test("Solution.04 Next puzzle → on the card opens the next Puzzle", () => {
    go(solution);
    const next = one(document, "#solutionCard button[data-open]");
    expect(next.textContent).toBe("Next puzzle →");
    next.click();
    expect(handlers.onGo).toHaveBeenCalledWith(puzzlePage(44));
  });
});
