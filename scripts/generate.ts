// Searches for a grid layout of a Molecule that makes a puzzle with exactly
// one solution, and prints it as an entry for src/puzzle/puzzles.ts.
//
//   node scripts/generate.ts "CH3-C C=O C-OH" [tries] [maxRows] [maxCols] [seed]
//
// Bonds are written between labelled Atoms. A label is the Element, then its
// hydrogens and then its halogens, as in a formula (CH3, CF3, CHBrCl). A `:`
// and a name tell Atoms with the same label apart (CH2:a, CH2:b). `-` `=` `#`
// are the Bond order. The search is findLayout in src/puzzle/generate.ts, and
// the text is made by scripts/layout-text.ts.
import { findLayout } from "../src/puzzle/generate.ts";
import { difficulty, countSlots } from "../src/puzzle/difficulty.ts";
import { drawing, fields } from "./layout-text.ts";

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

const slots = countSlots(layout);
const [size, ...lines] = fields(layout);
console.log(drawing(layout).map(row => `  // ${row}`).join("\n"));
console.log(`  ${size} // difficulty ${difficulty(layout)}: ${slots} Slots, ${slots - layout.solution.length} empty`);
for (const line of lines) console.log(`  ${line}`);
