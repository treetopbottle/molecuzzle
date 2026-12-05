// A layout as text, for scripts/generate.ts and scripts/candidates.ts: its
// drawing, and its lines for an entry of src/puzzle/puzzles.ts. Neither has
// an indent, so each script adds its own.
import type { Puzzle } from "../src/puzzle/api.ts";

type Layout = Pick<Puzzle, "rows" | "cols" | "atoms" | "solution">;

// Each Atom by its label as in a formula, CH₂ or CHBrCl, and every point as
// wide as the longest label, as in the spec's drawings: a shorter one, or ·
// for no Atom, is padded.
const count = (symbol: string, n: number) => (n ? symbol + (n > 1 ? "₀₁₂₃₄₅₆₇₈₉"[n] : "") : "");
const label = ([el, , , h, halogens = []]: Layout["atoms"][number]) =>
  el + count("H", h) + [...new Set(halogens)].map(x => count(x, halogens.filter(y => y === x).length)).join("");

/** The rows of the drawing of the layout. */
export function drawing({ rows, cols, atoms }: Layout): string[] {
  const width = Math.max(...atoms.map(a => label(a).length));
  const grid = Array.from({ length: rows }, (): string[] => Array(cols).fill("·"));
  for (const a of atoms) grid[a[1]][a[2]] = label(a);
  return grid.map(row => row.map(p => p.padEnd(width)).join(" ").trimEnd());
}

/** The lines `rows`, `atoms` and `solution` of an entry, with no comment. */
export function fields({ rows, cols, atoms, solution }: Layout): string[] {
  return [
    `rows: ${rows}, cols: ${cols},`,
    `atoms: [${atoms.map(a => JSON.stringify(a)).join(",")}],`,
    `solution: [${solution.map(x => `[${x}]`).join(",")}],`,
  ];
}
