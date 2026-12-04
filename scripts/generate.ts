// Searches for a grid layout of a Molecule that makes a puzzle with exactly
// one solution, and prints it as an entry for src/puzzle/puzzles.ts.
//
//   node scripts/generate.ts "CH3-C C=O C-OH" [tries] [maxRows] [maxCols] [seed]
//
// Bonds are written between labelled Atoms: a label is the Element, then its
// hydrogens and then its halogens, as in a formula (CH3, CF3, CHBrCl), with
// `:` and a name to tell Atoms with the
// same label apart (CH2:a, CH2:b); `-` `=` `#` are the Bond order. The search
// is findLayout in src/puzzle/generate.ts.
import { findLayout } from "../src/puzzle/generate.ts";
import { difficulty, countSlots } from "../src/puzzle/difficulty.ts";

// Arguments left out are findLayout's defaults, such as a Grid of at most 6
// rows by 5 columns, as every Puzzle's (decision 0019).
const [spec, ...numbers] = process.argv.slice(2);
const [tries, maxRows, maxCols, seed] = numbers.map(Number);
if (!spec) { console.error("usage: node scripts/generate.ts \"<bonds>\" [tries] [maxRows] [maxCols] [seed]"); process.exit(1); }

let layout: ReturnType<typeof findLayout>;
try {
  layout = findLayout(spec, { tries, maxRows, maxCols, seed });
} catch (e) {
  if (!(e instanceof Error) || !e.message.startsWith("can't read ")) throw e;
  console.error(e.message);
  process.exit(1);
}
if (!layout) { console.error("no unique layout found"); process.exit(2); }

const { rows, cols, atoms, solution } = layout;
const slots = countSlots(layout);
// Each Atom by its label as in a formula, CH₂ or CHBrCl, and every point as
// wide as the longest label, as in the spec's drawings: a shorter one, or ·
// for no Atom, is padded.
const count = (symbol: string, n: number) => (n ? symbol + (n > 1 ? "₀₁₂₃₄₅₆₇₈₉"[n] : "") : "");
const label = ([el, , , h, halogens = []]: (typeof atoms)[number]) =>
  el + count("H", h) + [...new Set(halogens)].map(x => count(x, halogens.filter(y => y === x).length)).join("");
const width = Math.max(...atoms.map(a => label(a).length));
const grid = Array.from({ length: rows }, (): string[] => Array(cols).fill("·"));
for (const a of atoms) grid[a[1]][a[2]] = label(a);
console.log(grid.map(row => ("  // " + row.map(p => p.padEnd(width)).join(" ")).trimEnd()).join("\n"));
console.log(`  rows: ${rows}, cols: ${cols}, // difficulty ${difficulty(layout)}: ${slots} Slots, ${slots - solution.length} empty`);
console.log(`  atoms: [${atoms.map(a => JSON.stringify(a)).join(",")}],`);
console.log(`  solution: [${solution.map(x => `[${x}]`).join(",")}],`);
