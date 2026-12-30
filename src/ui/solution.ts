// The solution page's words: its heading, and a card with the Puzzle's
// number, difficulty, name, formula and fact, and the buttons back to the
// Board and to the next Puzzle. "Next puzzle →" carries data-open, as on
// the Puzzle page: whoever owns the page listens for clicks on it.
import type { View } from "./api.ts";
import { formulaNodes } from "./panel.ts";

/** Fills the heading and the card of the solution page for the Puzzle of the view. */
export function renderSolution(title: HTMLElement, card: HTMLElement,
  { puzzles, index, difficulty }: Pick<View, "puzzles" | "index" | "difficulty">): void {
  const doc = card.ownerDocument, puzzle = puzzles[index];
  const add = <K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text = "") => {
    const e = doc.createElement(tag);
    if (className) e.className = className;
    e.textContent = text;
    return e;
  };
  title.textContent = `The solution of Puzzle ${index + 1}`;
  const formula = add("p", "legend");
  formula.append(...formulaNodes(doc, puzzle.formula));
  const back = add("button", "", "← Back to my board");
  back.id = "btnBack";
  const actions = add("div", "actions");
  actions.append(back);
  if (index < puzzles.length - 1) {
    const next = add("button", "primary", "Next puzzle →");
    next.dataset.open = String(index + 1);
    actions.append(next);
  }
  card.replaceChildren(
    add("p", "legend", `Puzzle ${index + 1} · Difficulty ${difficulty}`),
    add("h2", "", puzzle.name),
    formula,
    add("p", "legend", puzzle.fact),
    add("p", "", "Your board is kept as you left it."),
    actions,
  );
}
