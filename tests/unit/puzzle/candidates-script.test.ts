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

const EXAMPLE = ["Acetic acid\tCC(=O)O", "Benzene\tC1=CC=CC=C1", "Halothane\tFC(F)(F)C(Cl)Br", "Ethanol\tCCO"];

describe("Generate.07 and Generate.08 the candidates script", () => {
  test("Generate.08 the spec's example: its table, and the entries of the two that are ok", () => {
    const { stdout, status } = run(EXAMPLE);
    expect(status).toBe(0);
    expect(stdout).toBe([
      "| Molecule | Formula | Atoms | Result | Grid | Slots | Difficulty | Most points shared | Seed | After |",
      "|---|---|---|---|---|---|---|---|---|---|",
      "| Acetic acid | C2H4O2 | 4 | already Puzzle 2 |  |  |  |  |  |  |",
      "| Benzene | C6H6 | 6 | no layout |  |  |  |  |  |  |",
      "| Halothane | C2HBrClF3 | 2 | ok | 2×1 | 1 | 1 | 2, Glycine | 1 | first |",
      "| Ethanol | C2H6O | 3 | ok | 3×1 | 2 | 2 | 3, Glycerol | 1 | 1 Acetonitrile |",
      "",
      "### Halothane",
      "",
      "```text",
      "CF₃",
      "CHBrCl",
      "```",
      "",
      "```ts",
      "  {",
      '    id: "halothane", name: "Halothane", formula: "C2HBrClF3",',
      '    fact: "",',
      "    rows: 2, cols: 1,",
      '    atoms: [["C",0,0,0,["F","F","F"]],["C",1,0,1,["Br","Cl"]]],',
      "    solution: [[0,1,1]],",
      "  },",
      "```",
      "",
      "### Ethanol",
      "",
      "```text",
      "CH₃",
      "CH₂",
      "OH",
      "```",
      "",
      "```ts",
      "  {",
      '    id: "ethanol", name: "Ethanol", formula: "C2H6O",',
      '    fact: "",',
      "    rows: 3, cols: 1,",
      '    atoms: [["C",0,0,3],["C",1,0,2],["O",2,0,1]],',
      "    solution: [[0,1,1],[1,2,1]],",
      "  },",
      "```",
      "",
    ].join("\n"));
  });

  test("Generate.07 on stderr, a line for each candidate whose searches are done", () => {
    const { stderr } = run(EXAMPLE);
    expect(stderr.trim().split("\n").map(l => l.split(":")[0]).sort()).toEqual(["line 2, Benzene", "line 3, Halothane", "line 4, Ethanol"]);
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
    const { stdout } = run(["# Alcohols", "", "Ethanol\tCCO", "   ", "ethanol\tOCC"]);
    expect(table(stdout).map(r => r.split(" | ").slice(0, 4).join(" | "))).toEqual([
      "| Ethanol | C2H6O | 3 | ok",
      "| ethanol | C2H6O | 3 | the id of line 3",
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

  test("Generate.07 the spaces around a name and a SMILES are trimmed", () => {
    const { stdout } = run(["  Ethanol \t CCO \r"]);
    expect(table(stdout).map(r => r.split(" | ").slice(0, 4).join(" | "))).toEqual(["| Ethanol | C2H6O | 3 | ok"]);
  });

  test("Generate.07 seeds that aren't a whole number from 1 stop the script with status 1", () => {
    for (const seeds of ["0", "two"]) {
      const { stderr, status } = run(["Ethanol\tCCO"], seeds);
      expect(status).toBe(1);
      expect(stderr).toContain("usage: node scripts/candidates.ts <file> [seeds]");
    }
  });

  test("Generate.07 the same file and seeds give the same report", () => {
    const lines = ["Ascorbic acid\tOCC(O)C1OC(=O)C(O)=C1O", ...EXAMPLE];
    expect(run(lines).stdout).toBe(run(lines).stdout);
  });

  test("Generate.07 with 1 seed, a candidate is a look-alike of an earlier one: Ascorbic acid and Vitamin C", () => {
    const lines = ["Ascorbic acid\tOCC(O)C1OC(=O)C(O)=C1O", "Vitamin C\tOCC(O)C1OC(=O)C(O)=C1O"];
    const one = table(run(lines, "1").stdout).map(r => r.split(" | ")[3]);
    expect(one).toEqual(["ok", "look-alike of Ascorbic acid, 12 points"]);
    // With 3 seeds, Vitamin C keeps a layout of another seed, unlike Ascorbic acid's.
    const three = table(run(lines).stdout).map(r => r.split(" | ")[3]);
    expect(three).toEqual(["ok", "ok"]);
  });

  test("Generate.07 the id of an earlier line: Ethanol and ethanol, also if the earlier SMILES can't be read", () => {
    const { stdout } = run(["Ethanol\tCC~O", "ethanol\tCCO"]);
    expect(table(stdout).map(r => r.split(" | ")[3])).toEqual(["character ~ at 3", "the id of line 1"]);
  });

  test("Generate.07 the id keeps a to z and digits, with one - for other characters between them", () => {
    const { stdout } = run(["1,4-Benzoquinone\tC1=CC(=O)C=CC1=O", "(+)-Glycine\tC(C(=O)O)N", "α-β\tCCO"]);
    expect(table(stdout).map(r => r.split(" | ")[3])).toEqual(["already Puzzle 7", "already Puzzle 3", "no id"]);
  });

  test("Generate.08 an isomer of a Puzzle gets a note: Methyl formate has the formula of Acetic acid", () => {
    const { stdout } = run(["Methyl formate\tCOC=O"]);
    expect(table(stdout).map(r => r.split(" | ")[3])).toEqual(["ok, the formula of Acetic acid"]);
  });
});
