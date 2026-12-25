// The list of puzzles, by Collection: a heading per Collection, and under it
// one button per puzzle, with ✓ if solved. A button has only its number, or also
// a picture of the Puzzle's Board (List.04).
import type { BoardModel, CollectionInfo, GlobalProgressView, PuzzleInfo } from "./api.ts";
import { createBoard } from "./board.ts";

/** The heading of a Collection: its name and its range of difficulty (List.03). */
const heading = (c: CollectionInfo) =>
  `${c.name} (difficulty ${c.easiest === c.hardest ? c.easiest : `${c.easiest}–${c.hardest}`})`;

/**
 * current is the index of the open puzzle. The buttons are numbered on across
 * the Collections. With boardOf, which gives a Puzzle's Board, they have
 * pictures. Without it they have only numbers.
 */
export function renderPuzzleList(group: HTMLElement, puzzles: Pick<PuzzleInfo, "id" | "name">[], collections: CollectionInfo[],
  progress: GlobalProgressView, current: number, onPick: (index: number) => void, boardOf?: (index: number) => BoardModel): void {
  const doc = group.ownerDocument;
  let first = 0;
  group.replaceChildren(...collections.flatMap((c, k) => {
    const h2 = doc.createElement("h2");
    h2.className = "collection";
    h2.id = `collection-${k + 1}`;
    h2.textContent = heading(c);
    const list = doc.createElement("ol");
    list.className = boardOf ? "puzzle-list pictures" : "puzzle-list";
    list.setAttribute("aria-labelledby", h2.id);
    list.append(...puzzles.slice(first, first + c.size).map((p, j) => {
      const i = first + j, solved = progress.puzzles[p.id] === "solved";
      const li = doc.createElement("li");
      const button = doc.createElement("button");
      button.type = "button";
      const number = `${i + 1}${solved ? " ✓" : ""}`;
      if (boardOf) {
        const svg = doc.createElementNS("http://www.w3.org/2000/svg", "svg"), label = doc.createElement("span");
        createBoard(svg, boardOf(i), { picture: true });
        label.className = "label";
        label.textContent = solved ? `${number} ${p.name}` : number;
        button.append(svg, label);
      } else button.textContent = number;
      button.setAttribute("aria-label", `Puzzle ${i + 1}${solved ? `: ${p.name}, solved` : ""}`);
      if (solved) button.title = p.name;
      if (i === current) button.setAttribute("aria-current", "true");
      button.addEventListener("click", () => onPick(i));
      li.append(button);
      return li;
    }));
    first += c.size;
    return [h2, list];
  }));
}
