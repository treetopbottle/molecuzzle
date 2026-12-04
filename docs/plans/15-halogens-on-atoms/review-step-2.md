# Review of step 2 of plan 15: the generator reads halogens

I found nothing that must be fixed. There are two should-fix findings and five notes.

Commits reviewed:
- 5be8ea3 `test: the generator reads halogens in its labels (step 2 of plan 15)`, step 2 (a)
- 7401f30 `feat: the generator reads halogens in its labels (step 2 of plan 15)`, step 2 (b)

## What I ran

All runs were in my own `git worktree` under the scratchpad, with the main checkout's `node_modules` symlinked in. I didn't touch the main working tree, and I removed the worktree afterwards.

- **At 5be8ea3:** `npx vitest run` on `generate.test.ts` and `generate-script.test.ts` gave 6 failed and 32 passed. All six new Generate.01 tests fail for the expected reason. Five of them stop with "can't read …" (Halothane, CHClBr, Fluorouracil, Trichloroisocyanuric acid and Halomon). The script test of Halothane exits with status 1. The four new Generate.02 cases pass, as you said they would (known point 1).
- **At 7401f30:**
  - `npm run typecheck` is clean.
  - `npm test` passes all 339 tests in 19 files.
  - `CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e` passes all 46 tests.
  - I didn't run the screenshot tests, as agreed. Step 2 touches no UI.
- **The plan's table, at 7401f30:** `node scripts/generate.ts "<bonds>" 2000 6 5 <seed>` gives the table's numbers for all six Puzzles. I also ran the three fast ones.

| Molecule | Grid | Atoms | Slots | Difficulty | Time |
|---|---|---|---|---|---|
| Fluorouracil | 3×4 | 8 | 9 | 11 | |
| Trichloroisocyanuric acid | 4×3 | 9 | 11 | 15 | |
| Halomon | 4×3 | 10 | 13 | 21 | |
| Pipobroman | 6×4 | 14 | 18 | 26 | 0.6 s |
| Idoxuridine | 6×4 | 16 | 22 | 32 | 2.2 s |
| Sucralose, seed 3 | 6×5 | 20 | 29 | 45 | 18 s |

So the plan's "stop" condition is not triggered.

## Findings

1. **should fix**: the generator accepts a halogen written more than once, against the spec. `src/puzzle/generate.ts:43`
   - The spec says "A count from 2 to 9 follows a symbol that is there more than once" (`docs/spec/puzzle.md:146`).
   - The halogen part of the pattern is `((?:(?:Br|Cl|F|I)[2-9]?)*)`, so a halogen symbol may repeat. At 7401f30:
     - `CF2F-CH3` prints a layout with `["C",0,1,0,["F","F","F"]]`, drawn `CF₃`.
     - `CClBrCl-CH3` reads as `["Br","Cl","Cl"]`.
     - `CFF-CH3` is read too, and then stops with "no unique layout found".
   - For hydrogens the same mistake is refused: `CHH-CH3` gives "can't read CHH-CH3".
   - So the code accepts more than the spec says. Either refuse a repeated halogen symbol with a Generate.02 test, or say in the spec that it is accepted.

2. **should fix**: the "difficulty 1" in the Halothane example is not tested. `tests/unit/puzzle/generate-script.test.ts:28`
   - The spec example says the script prints "… solution: [[0,1,1]] and difficulty 1" (`docs/spec/puzzle.md:155`).
   - `findLayout` returns no difficulty, so `generate.test.ts:14` can't check it.
   - The script test of Halothane checks only the `atoms:` line and the drawing. The Acetonitrile script test above it also checks `rows: 1, cols: 3, // difficulty 2: …`.
   - A line such as `rows: 1, cols: 2, // difficulty 1: 1 Slots, 0 empty` would cover the rest of the example.

3. **note**: the Halothane order changed in (b) (known point 2). `docs/spec/puzzle.md:155`, `docs/plans/15-halogens-on-atoms/README.md:94`
   - Which Atom lands at 0,0 depends only on the random root of the search. The labels don't decide it. So the order could not be worked out by hand from the spec. The run with halogens written as hydrogens can't tell it either, because both Atoms become `CH3`.
   - At (a) the test failed earlier, at "can't read", which hid the wrong guess.
   - Changing the spec, both tests and the plan in 7401f30 is acceptable for an approval test. The commit message and the plan say why, so I would keep it.
   - Side effect: the Puzzle.07 example (`docs/spec/puzzle.md:113`) has CF₃ at 1,1 and CHBrCl at 1,2. The Generate.01 example of the same Molecule now has them the other way round. Each example is correct by itself, but a reader may stop at the difference.

4. **note**: four Generate.02 cases pass at (a). `tests/unit/puzzle/generate.test.ts:94-97` (known point 1)
   - The cases are `CCl4-CH3`, `CH2Cl2-CH3`, `OHF-CH3` and `CH3-CClH2`. At (a) they pass only because the old pattern can't read any halogen.
   - At (b) they guard real behaviour. If `room` ignored the halogens, the first three would be read. If the pattern allowed H after the halogens, the last would be read.
   - So they are worth keeping. The plan (`README.md:94`) explains this only for `CCl4-CH3`, and the commit doesn't name the other three.

5. **note**: a comment still names only the hydrogens. `src/puzzle/generate.ts:150`
   - It reads "Bonds that don't give each Atom its valence, with its hydrogens, never are."
   - Step 2 updated the other comments for halogens but missed this one. It should say "hydrogens and halogens".

6. **note**: the top comment of the script has a leftover line break and long sentences. `scripts/generate.ts:6-10`
   - Line 8 stops short at "`:` and a name to tell Atoms with the", and line 9 goes on with "same label apart". It needs reflowing.
   - The sentence also has more commas than CONTRIBUTING.md's style allows. So does the `findLayout` doc comment (`src/puzzle/generate.ts:21-36`). Both sentences were already long before step 2, and step 2 made them longer.

7. **note**: the plan's timings don't match my runs. `docs/plans/15-halogens-on-atoms/README.md:95`
   - The plan says "The other three take up to 12 s, so step 4 runs them by hand."
   - Through the script, which includes Node's start-up, Pipobroman took 0.6 s and Idoxuridine 2.2 s. Only Sucralose was slow, at 18 s, which is more than the 12 s the plan says.
   - Pipobroman, and perhaps Idoxuridine, could be in `generate.test.ts` beside the other three.

## Checked with no finding

- The code follows the Design.
  - A label is read as the Element, then its hydrogens, then its halogens in any order. The halogens are sorted, and the default sort gives Br, Cl, F, I, which is alphabetical.
  - `room` subtracts both the hydrogens and the halogens.
  - The fifth field is left out when an Atom has no halogens.
  - The script draws the counts in subscript, such as `CHBrCl` and `CBrCl₂`.
- Only `generate.ts` and `scripts/generate.ts` change in the code, as step 2 (b) says.
- No layout can break the schema's limit of 3 halogens: S has a valence of 2, and the room check keeps every Atom at 3 or fewer.
- No new decision is needed.
- Every Generate.01 and Generate.02 example has a test, apart from finding 2.

## Outcome

1. Fixed in `7d19825`: a halogen written twice isn't a label. Generate.01 says that each symbol is written once, and `generate.test.ts` has `CF2F-CH3` and `CClBrCl-CH3`.
2. Fixed in `7d19825`: the script test checks the solution and "difficulty 1".
3. Kept: each example is right by itself. The Puzzle.07 example is a Grid made by hand, and the Generate.01 example is what the script prints.
4. Fixed in `7d19825`: the plan names the other three cases and says why they pass at (a).
5. Fixed in `7d19825`: the comment names the halogens.
6. Fixed in `7d19825`: both comments are reflowed into short sentences.
7. Fixed in `7d19825`: Pipobroman and Idoxuridine are in `generate.test.ts`. Only Sucralose is run by hand in step 4.
