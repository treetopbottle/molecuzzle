// The menu, which every page has: the texts of its buttons, which one is
// marked, and which are disabled. Their widths are in style.css, so that they
// stay in the same spot when a text changes (Menu.03).
import type { Page } from "./pages.ts";

/** The page that shows, the index of the open Puzzle, and the number of Puzzles. */
export interface MenuState {
  page: Page;
  index: number;
  count: number;
}

export function renderMenu(menu: HTMLElement, { page, index, count }: MenuState): void {
  const button = (id: string) => {
    const found = menu.querySelector<HTMLButtonElement>(`#${id}`);
    if (!found) throw new Error(`no #${id} in the menu`);
    return found;
  };
  const playing = page.kind === "puzzle";
  button("goPuzzle").textContent = `Puzzle ${index + 1}`;
  if (playing) button("goPuzzle").setAttribute("aria-current", "page");
  else button("goPuzzle").removeAttribute("aria-current");

  button("goPrevious").disabled = !playing || index === 0;
  button("goNext").disabled = !playing || index === count - 1;
  button("goSolution").disabled = page.kind === "overview" || page.kind === "how";
}
