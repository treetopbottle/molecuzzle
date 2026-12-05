// Turns candidate Molecules into Puzzles: reads a file of names and SMILES,
// searches each for a layout with several seeds, checks that the layout is
// unlike the Puzzles and prints a report in Markdown (Generate.07, Generate.08).
//
//   node scripts/candidates.ts <file> [seeds]
//
// Each line of the file is a name, a tab and a SMILES from PubChem (decision
// 0040). Blank lines and lines that start with # are skipped. Each candidate
// gets a layout from findLayout for each seed from 1 to `seeds`, 3 if it is
// left out. It keeps the hardest layout that isn't a look-alike of a Puzzle or
// of an earlier candidate.
//
// The report is a table with a row per candidate: its formula, its result, and
// for a candidate that is ok its Grid, difficulty, the Puzzle or earlier
// candidate it shares the most points with and where it would go in the list. After it comes a drawing and an entry
// for src/puzzle/puzzles.ts per candidate that is ok, with a fact to fill in.
//
// The searches run in parallel, one worker thread per processor. This file is
// also the worker.
import { readFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { Worker, isMainThread, parentPort } from "node:worker_threads";
import { findLayout } from "../src/puzzle/generate.ts";
import { readSmiles, SmilesError } from "../src/puzzle/smiles.ts";
import { alikeBy, sharedPoints } from "../src/puzzle/alike.ts";
import { countSlots, difficulty } from "../src/puzzle/difficulty.ts";
import { PUZZLES } from "../src/puzzle/puzzles.ts";
import { drawing, fields } from "./layout-text.ts";

type Layout = NonNullable<ReturnType<typeof findLayout>>;
type Search = { candidate: number; seed: number; bonds: string };
type Found = { candidate: number; seed: number; layout: Layout | null };

function usage(problem?: string): never {
  if (problem) console.error(problem);
  console.error("usage: node scripts/candidates.ts <file> [seeds]");
  process.exit(1);
}

/** The id of a name: its letters a to z and digits in lower case, with one - for each run of other characters between them. */
const idOf = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

type Candidate = {
  line: number; name: string; smiles: string;
  read?: ReturnType<typeof readSmiles>;
  result?: string;
  layouts: { seed: number; layout: Layout }[];
};

async function main() {
  const [file, seedsArg] = process.argv.slice(2);
  if (!file) usage();
  if (seedsArg !== undefined && !/^[1-9]\d*$/.test(seedsArg)) usage(`seeds must be a whole number from 1: ${seedsArg}`);
  const seeds = seedsArg === undefined ? 3 : Number(seedsArg);
  let text: string;
  try {
    text = readFileSync(file, "utf8");
  } catch {
    return usage(`can't read ${file}`);
  }

  // The candidates, with the results that come before the searches.
  const candidates: Candidate[] = [];
  const ids = new Map<string, number>(); // the line of each id
  text.split("\n").forEach((raw, i) => {
    const line = i + 1, content = raw.replace(/\r$/, "");
    if (content.trim() === "" || content.startsWith("#")) return;
    const parts = content.split("\t");
    if (parts.length !== 2) usage(`line ${line} doesn't have exactly one tab`);
    const [name, smiles] = parts.map(p => p.trim());
    const c: Candidate = { line, name, smiles, layouts: [] };
    try {
      c.read = readSmiles(smiles);
    } catch (e) {
      if (!(e instanceof SmilesError)) throw e;
      c.result = e.reason;
    }
    const id = idOf(name), puzzle = PUZZLES.findIndex(p => p.id === id), earlier = ids.get(id);
    if (!id) c.result = "no id";
    else if (puzzle >= 0) c.result = `already Puzzle ${puzzle + 1}`;
    else if (earlier !== undefined) c.result = `the id of line ${earlier}`;
    if (id && earlier === undefined) ids.set(id, line);
    candidates.push(c);
  });

  // The searches, in parallel.
  const searches: Search[] = candidates.flatMap((c, candidate) =>
    c.result || !c.read ? [] : Array.from({ length: seeds }, (_, s) => ({ candidate, seed: s + 1, bonds: c.read?.bonds ?? "" })));
  await searchAll(searches, candidates, seeds);

  // The layouts measured, candidate by candidate in the order of the file.
  const others: { name: string; atoms: Layout["atoms"] }[] = PUZZLES.map(p => ({ name: p.name, atoms: p.atoms }));
  const rows: string[][] = [], entries: string[] = [];
  for (const c of candidates) {
    const sameFormula = c.read && PUZZLES.find(p => p.formula === c.read?.formula);
    let result = c.result, kept: { seed: number; layout: Layout } | undefined, most = "";
    if (!result && !c.layouts.length) result = "no layout";
    if (!result) {
      // For each layout, those it shares the most points with: among its look-alikes, and among all.
      const measured = c.layouts.map(l => {
        const shared = others.map(o => {
          const points = sharedPoints(l.layout.atoms, o.atoms);
          return { name: o.name, points, alike: alikeBy(points, Math.max(l.layout.atoms.length, o.atoms.length)) };
        });
        const first = (list: typeof shared) => list.reduce<(typeof shared)[number] | undefined>((b, x) => (!b || x.points > b.points ? x : b), undefined);
        return { ...l, alikeOf: first(shared.filter(x => x.alike)), most: first(shared) };
      });
      const unlike = measured.filter(m => !m.alikeOf);
      if (!unlike.length) {
        const { alikeOf } = measured[0];
        result = `look-alike of ${alikeOf?.name}, ${alikeOf?.points} points`;
      } else {
        const size = (l: Layout) => l.rows * l.cols;
        const best = unlike.reduce((b, m) => {
          const d = difficulty(m.layout) - difficulty(b.layout) || size(b.layout) - size(m.layout);
          return d > 0 ? m : b;
        });
        result = "ok";
        kept = best;
        most = `${best.most?.points}, ${best.most?.name}`;
        others.push({ name: c.name, atoms: best.layout.atoms });
      }
    }
    if (sameFormula && !c.result?.match(/^(no id|already Puzzle|the id of line)/)) result += `, the formula of ${sameFormula.name}`;
    const row = [c.name, c.read?.formula ?? "", String(c.read?.atoms ?? ""), result];
    if (kept) {
      const { seed, layout } = kept, d = difficulty(layout);
      // The Puzzles are in order of difficulty, so it goes after the last of those that aren't harder (Puzzle.01).
      const after = PUZZLES.filter(p => difficulty(p) <= d).length;
      row.push(`${layout.rows}×${layout.cols}`, String(countSlots(layout)), String(d), most, String(seed), after ? `${after} ${PUZZLES[after - 1].name}` : "first");
      entries.push([
        `### ${c.name}`, "",
        "```text", ...drawing(layout), "```", "",
        "```ts",
        "  {",
        `    id: ${JSON.stringify(idOf(c.name))}, name: ${JSON.stringify(c.name)}, formula: ${JSON.stringify(c.read?.formula)},`,
        `    fact: "",`,
        ...fields(layout).map(f => `    ${f}`),
        "  },",
        "```",
      ].join("\n"));
    } else row.push("", "", "", "", "", "");
    rows.push(row);
  }

  const header = ["Molecule", "Formula", "Atoms", "Result", "Grid", "Slots", "Difficulty", "Most points shared", "Seed", "After"];
  console.log([`| ${header.join(" | ")} |`, `|${header.map(() => "---|").join("")}`, ...rows.map(r => `| ${r.map(cell => cell.replaceAll("|", "\\|")).join(" | ")} |`)].join("\n"));
  for (const entry of entries) console.log(`\n${entry}`);
}

/** Runs the searches in worker threads, one per processor but no more than there are searches, and gives each candidate its layouts in the order of the seeds. */
async function searchAll(searches: Search[], candidates: Candidate[], seeds: number) {
  if (!searches.length) return;
  const done = new Map<number, number>(), start = Date.now();
  let next = 0;
  const workers = Array.from({ length: Math.min(availableParallelism(), searches.length) }, () => new Worker(new URL(import.meta.url)));
  await Promise.all(workers.map(worker => new Promise<void>((resolve, reject) => {
    const give = () => (next < searches.length ? worker.postMessage(searches[next++]) : resolve());
    worker.on("message", ({ candidate, seed, layout }: Found) => {
      const c = candidates[candidate];
      if (layout) c.layouts.push({ seed, layout });
      done.set(candidate, (done.get(candidate) ?? 0) + 1);
      if (done.get(candidate) === seeds) {
        c.layouts.sort((a, b) => a.seed - b.seed);
        console.error(`line ${c.line}, ${c.name}: ${c.layouts.length} of ${seeds} seeds gave a layout, after ${((Date.now() - start) / 1000).toFixed(1)} s`);
      }
      give();
    });
    worker.on("error", reject);
    give();
  })));
  await Promise.all(workers.map(w => w.terminate()));
}

if (!isMainThread) {
  parentPort?.on("message", ({ candidate, seed, bonds }: Search) => {
    const layout = findLayout(bonds, { tries: 2000, maxRows: 6, maxCols: 5, seed });
    parentPort?.postMessage({ candidate, seed, layout } satisfies Found);
  });
} else {
  await main();
}
