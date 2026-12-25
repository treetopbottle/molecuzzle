// The UI: owns the four pages and the menu, and gives them the theme. One page
// shows at a time. What the Player does goes to the handlers; what to show comes
// in as a page and a view.
import type { BoardModel, Counts, Handlers, SayResult, Status, Ui, UiOptions, View } from "./api.ts";
import { createBoard } from "./board.ts";
import { fillHowToPlay } from "./how-to-play.ts";
import { keyOf } from "./key.ts";
import { renderMenu } from "./menu.ts";
import type { Page } from "./pages.ts";
import { renderFound, renderPanel } from "./panel.ts";
import { renderPuzzleList } from "./puzzle-list.ts";
import { renderSolution } from "./solution.ts";
import { statusText, reasonText } from "./messages.ts";
import { applyTheme } from "./theme.ts";

const STATUS_CLASS: Partial<Record<Status["kind"], string>> = { solved: "good", pieces: "warn" };

/** The part of index.html of each page. */
const PARTS: Record<Page["kind"], string> = { puzzle: "pagePuzzle", solution: "pageSolution", overview: "pageOverview", how: "pageHow" };

/** The counts line of Board.05: the Bonds used of the Bond Budget; not which Atoms are right. */
function renderCounts(line: HTMLElement, { used, bondBudget }: Counts): void {
  const span = line.ownerDocument.createElement("span");
  span.textContent = `Bonds ${used} of ${bondBudget}`;
  span.setAttribute("role", "img");
  span.setAttribute("aria-label", `Bonds used, of the bond budget: ${used} of ${bondBudget}`);
  span.classList.toggle("warn", used > bondBudget);
  line.replaceChildren(span);
}

export function createUi(doc: Document, handlers: Handlers, options: UiOptions = {}): Ui {
  /** The page's window, for its dialogs, timers and classes. */
  function win(): Window & typeof globalThis {
    const view = doc.defaultView;
    if (!view) throw new Error("the page has no window");
    return view;
  }
  const { confirm = (question: string) => win().confirm(question), elements = [], wide } = options;
  applyTheme(doc.documentElement);
  /** The page's element with this id, of the kind it is; for the developer, it throws if the page has none. */
  function $<E extends Element = HTMLElement>(id: string): E {
    const e = doc.querySelector<E>(`#${id}`);
    if (!e) throw new Error(`no #${id} in the page`);
    return e;
  }
  let board: { render(): void } | undefined, drawn: BoardModel | undefined, page: Page | undefined, toastTimer: number | undefined;
  let last: View | undefined; // the last view
  let numbers = false; // the Player chose numbers, not pictures (List.04)
  let index = 0; // the open Puzzle, of the last view
  let turned = false; // whether the button of the page is a way back, in the last view
  let arrived = false; // another page was opened, and not yet rendered
  let step: HTMLButtonElement | undefined; // ‹ or ›, while its click is handled

  /** A button of the menu that opens a page, or goes back while it is turned (Menu.02). */
  const go = (id: string, to: () => Page) => $(id).addEventListener("click", () => {
    if (turned && page?.kind === to().kind) handlers.onBack();
    else handlers.onGo(to());
  });
  go("goOverview", () => ({ kind: "overview" }));
  go("goPuzzle", () => ({ kind: "puzzle", index }));
  go("goSolution", () => ({ kind: "solution", index }));
  go("goHow", () => ({ kind: "how" }));
  for (const [id, by] of [["goPrevious", -1], ["goNext", 1]] as const) {
    const button = $<HTMLButtonElement>(id);
    button.addEventListener("click", () => {
      step = button;
      handlers.onGo({ kind: "puzzle", index: index + by });
      step = undefined;
    });
  }
  for (const id of ["nextPuzzle", "solutionCard"])
    $(id).addEventListener("click", e => {
      if (!(e.target instanceof win().Element)) return;
      if (e.target.closest("#btnBack")) return handlers.onBack();
      const button = e.target.closest<HTMLButtonElement>("button[data-open]");
      if (button) handlers.onGo({ kind: "puzzle", index: Number(button.dataset.open) });
    });
  for (const [id, to] of [["asPictures", false], ["asNumbers", true]] as const)
    $(id).addEventListener("click", () => { numbers = to; renderOverview(); });
  wide?.onChange(() => renderOverview());
  $("btnUndo").addEventListener("click", () => handlers.onUndo());
  $("btnReset").addEventListener("click", () => {
    if (confirm("Reset this puzzle? Its bonds and undo history are removed.")) handlers.onReset();
  });
  doc.addEventListener("keydown", e => {
    if (page?.kind === "solution" && e.key === "Escape") { e.preventDefault(); handlers.onBack(); }
    if (page?.kind === "puzzle" && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") { e.preventDefault(); handlers.onUndo(); }
  });
  $("key").append(keyOf(doc, elements));
  fillHowToPlay($("rules"), elements);

  /**
   * Shows a page. The Board is drawn again only for another game. When the
   * Player leaves it, it stops its pulse, so it doesn't pulse again on the way
   * back; it still knows it was solved, so it doesn't start again (Board.03).
   */
  function open(to: Page, model: BoardModel, solution?: BoardModel): void {
    $("board").classList.remove("pulse");
    if (model !== drawn) board = createBoard($<SVGSVGElement>("board"), model, { onChange: handlers.onChange });
    drawn = model;
    if (solution) createBoard($<SVGSVGElement>("solutionBoard"), solution, { solution: true });
    arrived = page !== undefined;
    page = to;
    for (const [kind, id] of Object.entries(PARTS)) $(id).hidden = kind !== to.kind;
  }

  /** On another page: to its top, with focus on its heading, or still on ‹ or › if the Player can use it again (Page.05). */
  function arrive({ kind }: Page): void {
    arrived = false;
    win().scrollTo(0, 0);
    (step && !step.disabled ? step : $(`${PARTS[kind]} h1`)).focus({ preventScroll: true });
  }

  /** The Puzzles as pictures or as numbers, if the Puzzle overview shows. A narrow screen has only numbers (List.04). */
  function renderOverview(): void {
    if (page?.kind !== "overview" || !last) return;
    const { puzzles, collections, progress, boardOf } = last;
    $("choice").hidden = !wide?.matches;
    $("asPictures").setAttribute("aria-pressed", String(!numbers));
    $("asNumbers").setAttribute("aria-pressed", String(numbers));
    renderPuzzleList($("puzzles"), puzzles, collections, progress, index, i => handlers.onGo({ kind: "puzzle", index: i }),
      wide?.matches && !numbers ? boardOf : undefined);
  }

  function render(view: View): void {
    const { puzzles, progress, status } = view;
    if (!board || !page) throw new Error("render before open");
    last = view;
    index = view.index;
    turned = view.turned;
    renderMenu($("menu"), { page, index, count: puzzles.length, turned });
    const solved = puzzles.filter(p => progress.puzzles[p.id] === "solved").length;
    $("score").textContent = `Solved ${solved} of ${puzzles.length}`;

    board.render();
    renderPanel($("info"), view);
    renderFound($("found"), $("nextPuzzle"), view);
    renderCounts($("counts"), view.counts);
    $("status").textContent = statusText(status, puzzles[index]);
    $("note").className = STATUS_CLASS[status.kind] ?? "";
    $<HTMLButtonElement>("btnUndo").disabled = !view.canUndo;
    $<HTMLButtonElement>("btnReset").disabled = !view.hasBonds && !view.canUndo;
    if (page.kind === "solution") renderSolution($("solutionTitle"), $("solutionCard"), view);
    renderOverview();
    if (arrived) arrive(page);
  }

  /** Shows for a moment why a change made no Bond, if it has a reason. */
  function say(result: SayResult): void {
    const text = reasonText(result);
    if (!text) return;
    const toast = $("toast");
    toast.textContent = text;
    toast.className = "show";
    win().clearTimeout(toastTimer);
    toastTimer = win().setTimeout(() => (toast.className = ""), 1800);
  }

  return { open, render, say };
}
