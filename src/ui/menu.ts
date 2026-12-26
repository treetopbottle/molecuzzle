// The menu, which every page has: the texts of its buttons, which one is
// marked, which are disabled, and which one is turned into a way back. Their
// widths are in style.css, so that they stay in the same spot when a text
// changes (Menu.03).
import type { Page } from "./pages.ts";

/** The button that opens each page, and its name. The Puzzle page's own button has the number of the Puzzle. */
const OPENS = {
  overview: { id: "goOverview", name: "Puzzle overview" },
  solution: { id: "goSolution", name: "Solution" },
  how: { id: "goHow", name: "How to play" },
} as const;

/** The page that shows, the index of the open Puzzle, the number of Puzzles, and whether the page's button is a way back (Menu.02). */
export interface MenuState {
  page: Page;
  index: number;
  count: number;
  turned: boolean;
}

export function renderMenu(menu: HTMLElement, { page, index, count, turned }: MenuState): void {
  const button = (id: string) => {
    const found = menu.querySelector<HTMLButtonElement>(`#${id}`);
    if (!found) throw new Error(`no #${id} in the menu`);
    return found;
  };
  const playing = page.kind === "puzzle";
  const puzzle = `Puzzle ${index + 1}`;
  button("goPuzzle").textContent = puzzle;
  if (playing) button("goPuzzle").setAttribute("aria-current", "page");
  else button("goPuzzle").removeAttribute("aria-current");

  button("goPrevious").disabled = !playing || index === 0;
  button("goNext").disabled = !playing || index === count - 1;
  for (const [kind, { id, name }] of Object.entries(OPENS)) {
    const own = kind === page.kind, back = own && turned;
    button(id).textContent = back ? `← ${puzzle}` : name;
    if (back) button(id).setAttribute("aria-label", `Back to: ${puzzle}`);
    else button(id).removeAttribute("aria-label");
    button(id).classList.toggle("turned", back);
    button(id).disabled = own && !turned;
  }
  if (page.kind === "overview" || page.kind === "how") button("goSolution").disabled = true;
}
