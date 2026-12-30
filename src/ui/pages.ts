// The pages of the game and their addresses (Page.01). No DOM.

/** A page: the Puzzle page and the solution page are of the Puzzle at index. */
export type Page =
  | { kind: "puzzle" | "solution"; index: number }
  | { kind: "overview" }
  | { kind: "how" };

/** The address of a page, from the # on. */
export function addressOf(page: Page): string {
  switch (page.kind) {
    case "overview": return "#puzzle-overview";
    case "how": return "#instructions";
    default: return `#${page.kind}-${page.index + 1}`;
  }
}

/** The page at an address, in a game with this number of Puzzles, or null if no page has it. */
export function pageAt(address: string, puzzles: number): Page | null {
  if (address === addressOf({ kind: "overview" })) return { kind: "overview" };
  if (address === addressOf({ kind: "how" })) return { kind: "how" };
  const [, kind, number] = /^#(puzzle|solution)-([1-9]\d*)$/.exec(address) ?? [];
  if ((kind !== "puzzle" && kind !== "solution") || Number(number) > puzzles) return null;
  return { kind, index: Number(number) - 1 };
}
