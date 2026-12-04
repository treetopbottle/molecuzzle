// The UI: owns the page, and gives it the theme. The play view, with the
// Board, the panel, the Puzzles list, the status line, the message, the
// buttons and Ctrl+Z, and the solution view, with Escape. What the Player does
// goes to the handlers; what to show comes in as a view.
import type { BoardModel, Counts, Handlers, SayResult, Ui, UiOptions, View } from "./api.ts";
import { createBoard } from "./board.ts";
import { renderPanel } from "./panel.ts";
import { renderPuzzleList } from "./puzzle-list.ts";
import { renderSolution } from "./solution.ts";
import { statusText, reasonText } from "./messages.ts";
import { applyTheme } from "./theme.ts";

const STATUS_CLASS: Partial<Record<string, string>> = { solved: "good", revealed: "good", pieces: "warn" };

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
  const { confirm = (question: string) => win().confirm(question), elements = [] } = options;
  applyTheme(doc.documentElement);
  /** The page's element with this id, of the kind it is; for the developer, it throws if the page has none. */
  function $<E extends Element = HTMLElement>(id: string): E {
    const e = doc.querySelector<E>(`#${id}`);
    if (!e) throw new Error(`no #${id} in the page`);
    return e;
  }
  let board: { render(): void } | undefined, last: View | undefined, toastTimer: number | undefined;
  const solutionShows = () => !$("solution").hidden;

  /** Shows the play view; if the solution view was showing, focus goes to Show solution (Solution.03, Solution.04). */
  function backToPlay(): void {
    if (!solutionShows()) return;
    $("solution").hidden = true;
    $("play").hidden = false;
    $("btnSolve").focus();
  }

  for (const id of ["info", "solution"])
    $(id).addEventListener("click", e => {
      if (!(e.target instanceof win().Element)) return;
      if (e.target.closest("#btnBack")) return backToPlay();
      const button = e.target.closest<HTMLButtonElement>("button[data-open]");
      if (button && !button.disabled) handlers.onOpen(Number(button.dataset.open));
    });
  $("btnUndo").addEventListener("click", () => handlers.onUndo());
  $("btnReset").addEventListener("click", () => {
    if (confirm("Reset this puzzle? Its bonds and undo history are removed.")) handlers.onReset();
  });
  $("btnSolve").addEventListener("click", () => { if (confirm("Show the solution?")) handlers.onShowSolution(); });
  doc.addEventListener("keydown", e => {
    if (solutionShows()) {
      if (e.key === "Escape") { e.preventDefault(); backToPlay(); }
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") { e.preventDefault(); handlers.onUndo(); }
  });

  /** Shows a game's Board on the play view, for the Puzzle just opened. */
  function open(game: BoardModel): void {
    backToPlay();
    board = createBoard($<SVGSVGElement>("board"), game, { onChange: handlers.onChange });
  }

  /**
   * Opens the solution view with the drawing of this model, for the Puzzle of
   * the last view. The Board stops its pulse, so it doesn't pulse again on
   * the way back; it still knows it was solved, so it doesn't start again.
   */
  function showSolution(model: BoardModel): void {
    if (!last) throw new Error("showSolution before render");
    $("board").classList.remove("pulse");
    createBoard($<SVGSVGElement>("solutionBoard"), model, { solution: true });
    renderSolution($("solutionTitle"), $("solutionCard"), last);
    $("play").hidden = true;
    $("solution").hidden = false;
    win().scrollTo(0, 0);
    $("btnBack").focus({ preventScroll: true });
  }

  function render(view: View): void {
    const { puzzles, index, progress, status } = view;
    if (!board) throw new Error("render before open");
    last = view;
    board.render();
    renderPanel($("info"), { ...view, elements });
    renderCounts($("counts"), view.counts);
    $("status").textContent = statusText(status, puzzles[index]);
    $("note").className = STATUS_CLASS[status.kind] ?? "";
    $<HTMLButtonElement>("btnUndo").disabled = !view.canUndo;
    $<HTMLButtonElement>("btnReset").disabled = !view.hasBonds && !view.canUndo;
    const solved = puzzles.filter(p => progress.puzzles[p.id] === "solved").length;
    $("score").textContent = `Solved ${solved} of ${puzzles.length}`;
    renderPuzzleList($<HTMLOListElement>("puzzles"), puzzles, progress, index, handlers.onOpen);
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

  return { open, render, say, showSolution };
}
