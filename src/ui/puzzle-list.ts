// The list of puzzles, by Collection: a heading per Collection, and under it
// one button per puzzle, with ✓ if solved.
import type { CollectionInfo, GlobalProgressView, PuzzleInfo } from "./api.ts";

/** The heading of a Collection: its name and its range of difficulty (List.03). */
const heading = (c: CollectionInfo) =>
  `${c.name} (difficulty ${c.easiest === c.hardest ? c.easiest : `${c.easiest}–${c.hardest}`})`;

/** current is the index of the open puzzle. The buttons are numbered on across the Collections. */
export function renderPuzzleList(group: HTMLElement, puzzles: Pick<PuzzleInfo, "id" | "name">[], collections: CollectionInfo[],
  progress: GlobalProgressView, current: number, onPick: (index: number) => void): void {
  const doc = group.ownerDocument;
  let first = 0;
  group.replaceChildren(...collections.flatMap((c, k) => {
    const h3 = doc.createElement("h3");
    h3.className = "collection";
    h3.id = `collection-${k + 1}`;
    h3.textContent = heading(c);
    const list = doc.createElement("ol");
    list.className = "puzzle-list";
    list.setAttribute("aria-labelledby", h3.id);
    list.append(...puzzles.slice(first, first + c.size).map((p, j) => {
      const i = first + j, solved = progress.puzzles[p.id] === "solved";
      const li = doc.createElement("li");
      const button = doc.createElement("button");
      button.type = "button";
      button.textContent = `${i + 1}${solved ? " ✓" : ""}`;
      button.setAttribute("aria-label", `Puzzle ${i + 1}${solved ? `: ${p.name}, solved` : ""}`);
      if (solved) button.title = p.name;
      if (i === current) button.setAttribute("aria-current", "true");
      button.addEventListener("click", () => onPick(i));
      li.append(button);
      return li;
    }));
    first += c.size;
    return [h3, list];
  }));
}
