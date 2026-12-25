// The title part of the Puzzle page: "Mystery molecule" or the Molecule's name,
// the open Puzzle's Collection and difficulty, whether it is solved and what it
// teaches. And what the Player finds out by solving it: the formula, the fact and
// "Next puzzle →". Those are below the Board, so that it stays in its place
// (Layout.03). The button carries data-open, the index of the Puzzle it opens:
// whoever owns the page listens for clicks on it.
import type { View } from "./api.ts";

const BADGES: Partial<Record<string, string>> = { solved: "✓ Solved" };

/** The element the panel built that matches this selector. */
function find<E extends Element = HTMLElement>(panel: HTMLElement, selector: string): E {
  const e = panel.querySelector<E>(selector);
  if (!e) throw new Error(`no ${selector} in the panel`);
  return e;
}

function build(panel: HTMLElement): void {
  panel.innerHTML = `
    <h1 id="title" tabindex="-1"></h1>
    <div class="about">
      <p id="difficulty" class="legend"></p>
      <span id="badge" class="badge"></span>
    </div>
    <p id="new" class="legend" hidden></p>`;
}

/** Fills the panel, the first time from nothing, after that in place, so what has focus keeps it. */
export function renderPanel(panel: HTMLElement,
  { puzzles, collections, index, progress, status, difficulty }: Pick<View, "puzzles" | "collections" | "index" | "progress" | "status" | "difficulty">): void {
  if (!panel.querySelector(".about")) build(panel);
  const $ = (id: string) => find(panel, `#${id}`);
  const puzzle = puzzles[index];

  $("difficulty").textContent = `${collectionOf(collections, index)} · Difficulty ${difficulty}`;
  $("new").textContent = puzzle.teaches ? `New: ${puzzle.teaches}` : "";
  $("new").hidden = !puzzle.teaches;
  const state = progress.puzzles[puzzle.id];
  $("badge").textContent = BADGES[state] ?? "Unsolved";
  $("badge").className = `badge ${state ?? ""}`;

  $("title").textContent = status.kind === "solved" ? puzzle.name : "Mystery molecule";
}

/** Fills the part below the status box, and shows "Next puzzle →", once the Puzzle is solved (Panel.02, Panel.03). */
export function renderFound(found: HTMLElement, next: HTMLElement, { puzzles, index, status }: Pick<View, "puzzles" | "index" | "status">): void {
  const doc = found.ownerDocument, puzzle = puzzles[index], solved = status.kind === "solved";
  const formula = doc.createElement("p"), fact = doc.createElement("p");
  formula.className = "legend";
  formula.append(...formulaNodes(doc, puzzle.formula));
  fact.textContent = solved ? puzzle.fact : "Bond every atom to find out what it is.";
  found.replaceChildren(...solved ? [formula, fact] : [fact]);
  next.dataset.open = String(index + 1);
  next.hidden = !solved || index === puzzles.length - 1;
}

/** The name of the Collection that holds the Puzzle at index: the Collections hold the Puzzles in order. */
function collectionOf(collections: View["collections"], index: number): string {
  let first = 0;
  for (const c of collections) {
    if (index < first + c.size) return c.name;
    first += c.size;
  }
  throw new Error(`no Collection holds Puzzle ${index + 1}`);
}

/** Formula with its numbers as subscripts, as DOM nodes. */
export function formulaNodes(doc: Document, formula: string): Node[] {
  return formula.split(/(\d+)/).filter(Boolean).map(part => {
    if (!/^\d+$/.test(part)) return doc.createTextNode(part);
    const sub = doc.createElement("sub");
    sub.textContent = part;
    return sub;
  });
}
