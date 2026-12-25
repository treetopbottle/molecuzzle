// The title part of the Puzzle page: the open Puzzle's Collection and
// difficulty, whether it is solved, what it teaches, and the mystery molecule or
// its name, formula and fact. "Next puzzle →" carries data-open, the index of
// the Puzzle it opens: whoever owns the page listens for clicks on it.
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
    <div class="about">
      <p id="difficulty" class="legend"></p>
      <span id="badge" class="badge"></span>
    </div>
    <p id="new" class="legend" hidden></p>
    <div class="mystery">
      <div class="eyebrow">Mystery molecule</div>
      <h1 id="title" tabindex="-1"></h1>
    </div>
    <div id="formula" class="legend"></div>
    <p id="fact" class="legend" hidden></p>
    <button id="nextPuzzle" class="primary" hidden>Next puzzle →</button>`;
}

/** Fills the panel, the first time from nothing, after that in place, so what has focus keeps it. */
export function renderPanel(panel: HTMLElement,
  { puzzles, collections, index, progress, status, difficulty }: Pick<View, "puzzles" | "collections" | "index" | "progress" | "status" | "difficulty">): void {
  if (!panel.querySelector(".about")) build(panel);
  const $ = (id: string) => find(panel, `#${id}`);
  const puzzle = puzzles[index], last = index === puzzles.length - 1, solved = status.kind === "solved";

  $("difficulty").textContent = `${collectionOf(collections, index)} · Difficulty ${difficulty}`;
  $("new").textContent = puzzle.teaches ? `New: ${puzzle.teaches}` : "";
  $("new").hidden = !puzzle.teaches;
  const state = progress.puzzles[puzzle.id];
  $("badge").textContent = BADGES[state] ?? "Unsolved";
  $("badge").className = `badge ${state ?? ""}`;

  $("title").textContent = solved ? puzzle.name : "?";
  if (solved) $("formula").replaceChildren(...formulaNodes(panel.ownerDocument, puzzle.formula));
  else $("formula").textContent = "Bond every atom to find out what it is.";
  $("fact").textContent = puzzle.fact;
  $("fact").hidden = !solved;
  $("nextPuzzle").dataset.open = String(index + 1);
  $("nextPuzzle").hidden = !solved || last;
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
