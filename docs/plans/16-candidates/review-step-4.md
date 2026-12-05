# Review of step 4 of plan 16: the candidates script

Commits reviewed:

- 80a595d `test: Generate.07 and Generate.08, the candidates script`. This is the (a) commit. It changes `docs/spec/puzzle.md`, the plan and `tests/unit/puzzle/candidates-script.test.ts`.
- a6d3d10 `feat: scripts/candidates.ts turns candidate Molecules into Puzzles`. It changes `scripts/candidates.ts`, `src/puzzle/alike.ts` (`alikeBy`), `README.md`, `docs/architecture.md` and the plan's timing note.

There are no must-fix findings, two should-fix and several notes. Every check passes. The script does what Generate.07 and Generate.08 say, and nothing more.

## Checks

- **The new tests fail at the tests commit.** In a worktree at 80a595d, with `node_modules` symlinked, on Node v26.13.1, `npm test` gave 1 failed file and 22 passed. Only `candidates-script.test.ts` failed, with 12 of its 13 tests. The reason was the expected one: `Cannot find module '.../scripts/candidates.ts'`, or an empty stdout from that. The 13th test passed, and finding 1 explains why.
- **Commands at a6d3d10:** `npm run typecheck` is clean. `npm test` passes 23 files and 483 tests. `npm run build` writes `dist/index.html` at 59.1 kB. e2e and screenshots were skipped because the step doesn't change the game.
- **Node 22.18 not checked by the reviewer.** Podman is not among the commands the reviewer may run. The plan's note (README.md:187) says this was checked with `node:22.18.0-slim`.
- **Spec against Design.** Generate.07, Generate.08 and the example match the Design:
  - the id, the order of results, the seeds (default 3, 2000 tries, 6 by 5)
  - look-alike naming and ties
  - the layout kept, the formula note (not added to "already Puzzle")
  - the After column, which goes after Puzzles of the same difficulty, as Puzzle.01 and decision 0021 say
  - `fact: ""`, stderr, the exit status and determinism

  The spec adds two things the Design left open: trimming, and checking `seeds`. The plan names both at README.md:184. Worker threads and "the same Molecule from two databases can give two reports" stay in the Design only. That is fine for an implementation detail.
- **Script against spec** (`scripts/candidates.ts`):
  - **Order of results.** The SMILES is read first, then the id results override it (lines 62-71). This gives the spec's order. An earlier line's id counts even if its SMILES can't be read.
  - **Ties.** `others` lists the Puzzles in order, then the ok candidates in file order (82, 111). The reduce at line 95 keeps the first of equal counts. So a tie names the first Puzzle in the list, else the first candidate in the file. The look-alike name is taken among the look-alikes, and Most points shared among all.
  - **Lowest seed.** Each candidate's layouts are sorted by seed (154), so `measured[0]` is the lowest seed's layout.
  - **Layout kept.** Highest difficulty, then fewer points, then the lower seed (104-107).
  - **Entries.** 4-space indent, `fact: ""` and the `id` from `idOf`.
  - **Workers.** `Math.min(availableParallelism(), searches.length)` (146), and none if there are no searches.
  - **Exit.** Status 1 with usage for no file, an unreadable file, bad `seeds` or a line without exactly one tab. Otherwise status 0.
- **Expected values in the tests.** They are the spec's example, byte for byte. They were checked with `node scripts/generate.ts ... 2000 6 5 <seed>` for seeds 1 to 3:
  - **Halothane.** Seed 1 gives 2×1 and seeds 2 and 3 give 1×2. All have difficulty 1 and 2 points, so seed 1 is kept. The drawing and the entry match.
  - **Ethanol.** Seed 1 gives 3×1 and seeds 2 and 3 give 1×3, all with difficulty 2. Seed 1 is kept, and the entry matches.
  - **Benzene.** "no unique layout found" for all three seeds.
  - **"2, Glycine".** Acetic acid's CH₃ and OH are diagonal in `puzzles.ts`. Glycine's OH and NH₂ are next to each other, both with need 1. So Glycine is the first Puzzle that shares 2 points.
  - **"1 Acetonitrile".** Acetonitrile has difficulty 2, so this also tests the "after those of the same difficulty" tie.
  - **Ascorbic acid.** With 1 seed, Vitamin C is "look-alike of Ascorbic acid, 12 points". With 3 seeds it is ok with seed 2: 6×3, difficulty 21.
- **Step 3's request.** `docs/architecture.md:73` now says "Both scripts use `scripts/layout-text.ts` ...". The request from step 3 (finding 2) is met.
- **`alikeBy`.** It is a reasonable addition. `lookAlike` now calls it (`src/puzzle/alike.ts:57-61`), so the rule exists only once. The script uses it to get both the count and the verdict from one `sharedPoints` call per pair. The plan records it (README.md:187).
- **README "New Puzzles" line.** It is right. It names `scripts/candidates.ts`, the file format, PubChem and the report. The old line is kept as "One layout". `README.md:38` ("finding layouts for new Puzzles") still holds.

## Findings

1. **should fix**, `tests/unit/puzzle/candidates-script.test.ts:129-132`. The determinism test "the same file and seeds give the same report" passes at 80a595d, before the script exists: `"" === ""`. It would also pass if the script printed nothing or crashed. It should also check `status` 0 or a non-empty table.

2. **should fix**, `tests/unit/puzzle/candidates-script.test.ts:28-75, 134-141` against `docs/spec/puzzle.md:170`. No test separates the rule for the kept layout from "keep the lowest seed that isn't a look-alike":
   - In the example, all seeds of Halothane and Ethanol tie on difficulty and size.
   - Ascorbic acid keeps seed 1, which is also the hardest (24 against 21 for seed 2).
   - Vitamin C keeps seed 2 because seeds 1 and 3 are look-alikes, and its Seed column isn't checked.
   - So the rule "highest difficulty, then fewer points" is untested. The rule "the name and the count are those of the lowest seed's layout" (puzzle.md:169) is only tested with `seeds` 1.

   Eight small Molecules (Lactic acid, Succinic acid, Threonine, Asparagine, Pyruvic acid, Putrescine, Acetone and Malic acid) all kept seed 1. A test may need more seeds, or a Molecule found with the script itself, where a later seed is harder or uses a smaller Grid.

3. **note**, `docs/spec/puzzle.md:178`. "Most points shared: the most points that this layout shares with a Puzzle or an earlier candidate that is ok, and with which, such as "9, Cystine"." This has two commas outside the quote, and "and with which" is hard to read. `puzzle.md:176` also has two commas: "If a Puzzle has the same formula, a note follows it, such as ...".

4. **note**, `docs/spec/puzzle.md:182`. "The drawing and the lines `rows`, `atoms` and `solution` are as `scripts/generate.ts` prints them". This is not quite exact. The report's drawing has no `  // ` before each row, and the `rows` line has no difficulty comment. The example shows this.

5. **note**, `scripts/candidates.ts:43-44`. `Number(seedsArg)` accepts "0x2", "1e0", "1.0" and " 2", each with status 0. The spec says "a whole number from 1". `/^[1-9]\d*$/` would match the spec exactly. Extra arguments after `seeds` are ignored without a word.

6. **note**, `scripts/candidates.ts:115, 137`. A name with `|` breaks the Markdown table: "A|B" gives a row with an extra cell. Escaping it as `\|` or rejecting it would do.

7. **note**, `scripts/candidates.ts:114` and `docs/spec/puzzle.md:176`. The formula note is added to every result except "already Puzzle". That includes "no id" and "the id of line <n>": a run gave "no id, the formula of Acetic acid". This matches the spec and the Design. The note adds nothing to those two results, so the spec could exclude them as well.

8. **note**, `scripts/candidates.ts:1-9`. README.md:77 says "See the comment at the top of that file". The comment doesn't say what `seeds` is or that it defaults to 3. It doesn't say what the report holds either. Compare `scripts/generate.ts:1-10`.

9. **note**, `src/puzzle/alike.ts:61`. `alikeBy(shared, n)` takes two bare numbers, which are easy to swap. It has no test of its own, but it is the body of `lookAlike`, so `alike.test.ts` covers it. The plan's note records it.

## Outcome

1. Fixed in 2ba4e61. The test checks status 0 and the 5 rows of the table, and then that the second report is the same.
2. Fixed in 2ba4e61. A test runs Ascorbic acid, Aconitic acid and Kojic acid with their SMILES from PubChem. They keep seed 2 as it is the hardest, seed 3 as it has fewer points than seed 1, and seed 2 as it ties with seed 3. A test with 3 seeds gives Alcohol, `OCC`, as a look-alike of Ethanol. A file whose seeds are look-alikes of different Puzzles with different counts wasn't found among small Molecules, so the rule of the lowest seed's name is only tested where every seed gives the same layout.
3. Fixed in 2ba4e61. Both sentences are split.
4. Fixed in 2ba4e61. The spec says that the drawing has no `//` and the line `rows` no difficulty.
5. Fixed in 2ba4e61. `seeds` must match `^[1-9][0-9]*$`, and the test also tries "1.0", "0x2" and "1e0". Extra arguments are still ignored, as `scripts/generate.ts` does.
6. Fixed in 2ba4e61. A `|` in a cell is written as `\|`, as the spec now says, with a test.
7. Fixed in 2ba4e61. The note isn't added to "no id" or "the id of line <n>" either, with a test.
8. Fixed in 2ba4e61. The comment says what `seeds` is, its default, which layout is kept and what the report holds.
9. Kept. It is the body of `lookAlike`, so its tests cover it, and the plan records it.
