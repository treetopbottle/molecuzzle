// scripts/candidates.ts, run as the developer runs it, on a file in a
// temporary folder. Each file has Molecules of at most 12 Atoms, whose
// searches take under 0.5 s each.
import { afterAll, describe, expect, test } from "vitest";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("../../../scripts/candidates.ts", import.meta.url));
const folder = mkdtempSync(join(tmpdir(), "candidates-"));
afterAll(() => rmSync(folder, { recursive: true, force: true }));

let files = 0;
/** Runs the script on a file with these lines, and the other arguments. */
function run(lines: string[], ...args: string[]) {
  const file = join(folder, `candidates-${++files}.tsv`);
  writeFileSync(file, lines.join("\n") + "\n");
  return spawnSync(process.execPath, [script, file, ...args], { encoding: "utf8" });
}
/** The rows of the report's table, after its header and the line under it. */
const table = (stdout: string) => stdout.split("\n").filter(l => l.startsWith("| ")).slice(1);

const EXAMPLE = ["Acetic acid\tCC(=O)O", "Benzene\tC1=CC=CC=C1", "Halothane\tFC(F)(F)C(Cl)Br\tMedicine cabinet", "Ethanol\tCCO", "Acetaldehyde\tCC=O\tEveryday molecules"];

describe("Generate.07 and Generate.08 the candidates script", () => {
  test("Generate.08 the spec's example: its table, and the entries of the two that are ok, indented to fit in a Collection", () => {
    const { stdout, status } = run(EXAMPLE);
    expect(status).toBe(0);
    expect(stdout).toBe([
      "| Molecule | Formula | Atoms | Result | Grid | Slots | Difficulty | Most points shared | Seed | After |",
      "|---|---|---|---|---|---|---|---|---|---|",
      "| Acetic acid | C2H4O2 | 4 | already Puzzle 5 |  |  |  |  |  |  |",
      "| Benzene | C6H6 | 6 | no layout |  |  |  |  |  |  |",
      "| Halothane | C2HBrClF3 | 2 | ok | 2×1 | 1 | 1 | 2, Lactic acid | 1 | first in Medicine cabinet |",
      "| Ethanol | C2H6O | 3 | already Puzzle 1 |  |  |  |  |  |  |",
      "| Acetaldehyde | C2H4O | 3 | ok | 3×1 | 2 | 2 | 3, Menthol | 1 | by what it teaches |",
      "",
      "### Halothane",
      "",
      "```text",
      "CF₃",
      "CHBrCl",
      "```",
      "",
      "```ts",
      "      {",
      '        id: "halothane", name: "Halothane", formula: "C2HBrClF3",',
      '        fact: "",',
      "        rows: 2, cols: 1,",
      '        atoms: [["C",0,0,0,["F","F","F"]],["C",1,0,1,["Br","Cl"]]],',
      "        solution: [[0,1,1]],",
      "      },",
      "```",
      "",
      "### Acetaldehyde",
      "",
      "```text",
      "CH₃",
      "CH",
      "O",
      "```",
      "",
      "```ts",
      "      {",
      '        id: "acetaldehyde", name: "Acetaldehyde", formula: "C2H4O",',
      '        fact: "",',
      "        rows: 3, cols: 1,",
      '        atoms: [["C",0,0,3],["C",1,0,1],["O",2,0,0]],',
      "        solution: [[0,1,1],[1,2,2]],",
      "      },",
      "```",
      "",
    ].join("\n"));
  });

  test("Generate.08 a candidate in Medicine cabinet whose difficulty is from 12 to 20 goes after Puzzle 28, Fluorouracil", () => {
    // Kojic acid's SMILES from PubChem: 10 Atoms, difficulty 16.
    const { stdout } = run(["Kojic acid\tC1=C(OC=C(C1=O)O)CO\tMedicine cabinet"]);
    expect(table(stdout).map(r => { const cells = r.split(" | "); return [cells[0], cells[6], cells[9]].join(" | "); })).toEqual(["| Kojic acid | 16 | 28 Fluorouracil |"]);
  });

  test("Generate.08 a line with no Collection has an empty After", () => {
    const { stdout } = run(["Acetaldehyde\tCC=O"]);
    expect(table(stdout)[0]).toMatch(/^\| Acetaldehyde \| C2H4O \| 3 \| ok \| .* \| 1 \|  \|$/);
  });

  test("Generate.07 a line with an unknown Collection, or with three tabs, stops the script with status 1, and names the line", () => {
    for (const bad of ["Acetaldehyde\tCC=O\tKitchen", "Acetaldehyde\tCC=O\tSugars\textra"]) {
      const { stdout, stderr, status } = run(["Ethanol\tCCO", "", bad]);
      expect(status).toBe(1);
      expect(stdout).toBe("");
      expect(stderr).toContain("line 3");
      expect(stderr).toContain("usage: node scripts/candidates.ts <file> [seeds]");
    }
  });

  test("Generate.07 on stderr, a line for each candidate whose searches are done", () => {
    const { stderr } = run(EXAMPLE);
    expect(stderr.trim().split("\n").map(l => l.split(":")[0]).sort()).toEqual(["line 2, Benzene", "line 3, Halothane", "line 5, Acetaldehyde"]);
  });

  test("Generate.08 a SMILES that can't be read gives its reason, with Formula and Atoms empty", () => {
    const { stdout, status } = run(["Benzene\tc1ccccc1", "Methane\tC"]);
    expect(status).toBe(0);
    expect(table(stdout)).toEqual([
      "| Benzene |  |  | aromatic atom c |  |  |  |  |  |  |",
      "| Methane |  |  | one Atom on the Grid |  |  |  |  |  |  |",
    ]);
  });

  test("Generate.07 blank lines and lines with # are skipped, and counted", () => {
    const { stdout } = run(["# Aldehydes", "", "Acetaldehyde\tCC=O", "   ", "acetaldehyde\tO=CC"]);
    expect(table(stdout).map(r => r.split(" | ").slice(0, 4).join(" | "))).toEqual([
      "| Acetaldehyde | C2H4O | 3 | ok",
      "| acetaldehyde | C2H4O | 3 | the id of line 3",
    ]);
  });

  test("Generate.07 a line with no tab stops the script with status 1, and names the line", () => {
    const { stdout, stderr, status } = run(["Ethanol\tCCO", "", "Methanol CO"]);
    expect(status).toBe(1);
    expect(stdout).toBe("");
    expect(stderr).toContain("line 3");
    expect(stderr).toContain("usage: node scripts/candidates.ts <file> [seeds]");
  });

  test("Generate.07 with no file the script prints how to use it and stops with status 1, and so with a file it can't read", () => {
    const none = spawnSync(process.execPath, [script], { encoding: "utf8" });
    expect(none.status).toBe(1);
    expect(none.stderr).toContain("usage: node scripts/candidates.ts <file> [seeds]");
    const missing = spawnSync(process.execPath, [script, join(folder, "missing.tsv")], { encoding: "utf8" });
    expect(missing.status).toBe(1);
    expect(missing.stderr).toContain("usage: node scripts/candidates.ts <file> [seeds]");
  });

  test("Generate.07 the spaces around a name, a SMILES and a Collection are trimmed", () => {
    const { stdout } = run(["  Acetaldehyde \t CC=O \r", " Kojic acid\tC1=C(OC=C(C1=O)O)CO \t Medicine cabinet \r"]);
    expect(table(stdout).map(r => { const cells = r.split(" | "); return [...cells.slice(0, 4), cells[9]].join(" | "); })).toEqual([
      "| Acetaldehyde | C2H4O | 3 | ok |  |",
      "| Kojic acid | C6H6O4 | 10 | ok | 28 Fluorouracil |",
    ]);
  });

  test("Generate.07 seeds that aren't a whole number from 1 stop the script with status 1", () => {
    for (const seeds of ["0", "two", "1.0", "0x2", "1e0"]) {
      const { stderr, status } = run(["Ethanol\tCCO"], seeds);
      expect(status).toBe(1);
      expect(stderr).toContain("usage: node scripts/candidates.ts <file> [seeds]");
    }
  });

  test("Generate.07 the same file and seeds give the same report", () => {
    const lines = ["Kojic acid\tC1=C(OC=C(C1=O)O)CO", ...EXAMPLE];
    const [first, second] = [run(lines), run(lines)];
    expect(first.status).toBe(0);
    expect(table(first.stdout)).toHaveLength(6);
    expect(second.stdout).toBe(first.stdout);
  }, 20_000); // two runs, each starting its workers

  // Their SMILES from PubChem. The difficulty and the points of the Grid of
  // each seed's layout, from findLayout: Ethyl maltol 16/15, 19/16 and 16/15.
  // Aconitic acid 26/20, 23/20 and 26/16. Kojic acid 16/18, 16/16 and 16/16.
  test("Generate.07 a candidate keeps the hardest layout, then the one with fewer points, then the lower seed", () => {
    const { stdout } = run([
      "Ethyl maltol\tCCC1=C(C(=O)C=CO1)O",
      "Aconitic acid\tC(C(=CC(=O)O)C(=O)O)C(=O)O",
      "Kojic acid\tC1=C(OC=C(C1=O)O)CO",
    ]);
    // Grid, Difficulty and Seed
    expect(table(stdout).map(r => { const cells = r.split(" | "); return [cells[0], cells[4], cells[6], cells[8]].join(" "); })).toEqual([
      "| Ethyl maltol 4×4 19 2",
      "| Aconitic acid 4×4 26 3",
      "| Kojic acid 4×4 16 2",
    ]);
  });

  test("Generate.07 with 3 seeds, every layout of Ethanal is a look-alike of Acetaldehyde's", () => {
    const { stdout } = run(["Acetaldehyde\tCC=O", "Ethanal\tO=CC"]);
    expect(table(stdout).map(r => r.split(" | ")[3])).toEqual(["ok", "look-alike of Acetaldehyde, 3 points"]);
  });

  test("Generate.08 a | in a name is written as \\|", () => {
    const { stdout } = run(["Acet|aldehyde\tCC=O"]);
    expect(table(stdout)[0]).toMatch(/^\| Acet\\\|aldehyde \| C2H4O \| 3 \| ok \|/);
  });

  test("Generate.07 with 1 seed, a candidate is a look-alike of an earlier one: Aconitic acid and Achilleic acid, another name of it", () => {
    const lines = ["Aconitic acid\tC(C(=CC(=O)O)C(=O)O)C(=O)O", "Achilleic acid\tC(C(=CC(=O)O)C(=O)O)C(=O)O"];
    const one = table(run(lines, "1").stdout).map(r => r.split(" | ")[3]);
    expect(one).toEqual(["ok", "look-alike of Aconitic acid, 12 points"]);
    // With 3 seeds, Achilleic acid keeps a layout of another seed, unlike Aconitic acid's.
    const three = table(run(lines).stdout).map(r => r.split(" | ")[3]);
    expect(three).toEqual(["ok", "ok"]);
  }, 20_000); // two runs, each starting its workers

  test("Generate.07 the id of an earlier line: Acetaldehyde and acetaldehyde, also if the earlier SMILES can't be read", () => {
    const { stdout } = run(["Acetaldehyde\tCC~O", "acetaldehyde\tCC=O"]);
    expect(table(stdout).map(r => r.split(" | ")[3])).toEqual(["character ~ at 3", "the id of line 1"]);
  });

  test("Generate.07 the id keeps a to z and digits, with one - for other characters between them", () => {
    const { stdout } = run(["1,4-Benzoquinone\tC1=CC(=O)C=CC1=O", "(+)-Glycine\tC(C(=O)O)N", "α-β\tCCO"]);
    expect(table(stdout).map(r => r.split(" | ")[3])).toEqual(["already Puzzle 40", "already Puzzle 18", "no id"]);
  });

  test("Generate.08 an isomer of a Puzzle gets a note: Methyl formate has the formula of Acetic acid", () => {
    const { stdout } = run(["Methyl formate\tCOC=O"]);
    expect(table(stdout).map(r => r.split(" | ")[3])).toEqual(["ok, the formula of Acetic acid"]);
  });

  test("Generate.08 the note isn't added to no id, already Puzzle or the id of line", () => {
    const { stdout } = run(["()\tCOC=O", "Acetic acid\tCC(=O)O", "Methyl formate\tCOC=O", "methyl formate\tCOC=O"]);
    expect(table(stdout).map(r => r.split(" | ")[3])).toEqual(["no id", "already Puzzle 5", "ok, the formula of Acetic acid", "the id of line 3"]);
  });
});
