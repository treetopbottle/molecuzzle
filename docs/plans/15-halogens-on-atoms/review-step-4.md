# Review of step 4 of plan 15: six Puzzles with halogens

Commits reviewed:
- 147de3a: test, six Puzzles with halogens, and the Puzzles after them renumbered. This is step 4 (a), with the spec and the tests.
- 74ad423: feat, six Puzzles with halogens. This is step 4 (b), with `puzzles.ts`, the screenshots and the `app.test.ts` fix.

## Findings

1. **must fix:** `docs/spec/narratives.md:9`. Only the first "Puzzle 8" in the narrative was changed. The paragraph now says "Noor skips ahead to Puzzle 9 … It opens on Puzzle 8 and still shows Serine". So the spec contradicts itself. It also contradicts its test: `tests/e2e/narrative.spec.ts:58-60` says and checks "Puzzle 9 of 36". The plan's Scope says "The narrative: Puzzle 8 becomes Puzzle 9".

2. **should fix:** `src/puzzle/puzzles.ts:139` (Idoxuridine). The fact is accurate. Kaufman showed in 1962 that the eye drops work against herpes keratitis. Idoxuridine is usually called the first antiviral drug. The iodine sits at C5, where thymine has its methyl group. But the new wording drops what the plan's version said next: the plan had "it jams the virus's DNA". "So the virus builds it into its DNA" doesn't say why that harms the virus, so the fact loses its point. A short ending would fix it, such as "… builds it into its DNA, which then doesn't work".

3. **note:** `src/puzzle/puzzles.ts:104` (Halomon). This matches the source I know (Fuller et al., J. Med. Chem. 1992). Halomon comes from the red alga *Portieria hornemannii*. It was tested in the NCI's panel of 60 human tumour cell lines. Brain, kidney (renal) and colon lines were the most sensitive. Its pattern matched no standard agent. Two words go a little further than the source:
   - "60 kinds" stands for 60 cell lines, which come from 9 kinds of cancer.
   - "never seen before" is stronger than "unlike that of any known drug".

   The fact keeps the plan's spirit. Its second sentence has three commas plus a list. The existing facts don't follow the docs style either (some use semicolons), so this is only a note.

4. **note:** `src/puzzle/puzzles.ts:202` (Sucralose). "Most of it passes through the body unchanged" is accurate. About 85 % isn't absorbed, and most of the rest leaves in the urine unchanged. It is more accurate than the plan's "the body hardly takes it up". The rest of the fact is accurate too: about 600 times as sweet, and three Cl in place of three OH. The facts of the other three Puzzles are as in the plan and are accurate: Fluorouracil (it blocks thymidylate synthase), Trichloroisocyanuric acid (it gives off hypochlorous acid) and Pipobroman (polycythaemia vera and thrombocythaemia).

5. **note:** `tests/unit/app.test.ts:59`. This is known point (1). `onOpen(29)` became `onOpen(35)` in the feat commit, because 147de3a missed it. At 147de3a the old line still passes, since index 29 is still Prostaglandin E2 there. It would only fail once the Puzzles go in. A renumbered test inside a (b) commit goes against the (a)/(b) split. The commit message says so, so nothing more is needed.

6. **note:** `tests/e2e/screenshots.spec.ts:90`. The plan said to add the halogen check to "its test with reduced motion". Instead it is a separate test, without reduced motion. That is the better check, because a pulse would only show without reduced motion. But the file runs only in the screenshot container (`scripts/screenshots.sh`). So `npm run test:e2e` doesn't run this test, and neither did I. At 147de3a it would fail because Puzzle 14 is then Biotin, which has no `.halogen`.

7. **note:** `docs/spec/ui.md:88`. The new Halomon example is tagged "Board.01, Board.02, Board.05". The screenshot is of `#play .stage` and has no "Bonds … of …" line, so Board.05 doesn't show in it. The Glucose example above copies the same tag. The test's title at `tests/e2e/screenshots.spec.ts:34` says only "Board.01, Board.02". Also, Puzzle 15 (Glucose) now comes before Puzzle 14 (Halomon) in the examples. This is cosmetic.

8. **note:** `tests/e2e/phone.spec.ts:29,42`. The renumbered phone tests for 15, 29 and the Solution view of 15 already passed at 147de3a. They don't check the Puzzle's name. Puzzle 29 at 147de3a was Mugineic acid, which is also "Board, 6 by 5". So these tests would not catch a wrong number. This weakness was there before this step.

## Checks done

- **Checks at 74ad423**, in my own worktree with the main checkout's `node_modules` symlinked in:
  - `npm run typecheck` is clean.
  - `npm test` passes: 19 files, 375 tests.
  - `CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e` passes: 46 tests.
  - I didn't run the screenshot tests, as agreed.
- **Tests fail at 147de3a for the right reason.**
  - 9 unit tests fail. The causes are a length of 30 instead of 36, a table of 30, Puzzle 15 being N-Acetylglucosamine and not Glucose, and Puzzle 9 being Malic acid (Difficulty 17) and not Serine.
  - 20 end-to-end tests fail. The causes are "of 30" against "of 36", and opening Puzzle 36, which doesn't exist yet.
  - The type check is clean.
- **Generator.** `node scripts/generate.ts "<bonds>" 2000 6 5 <seed>` at 74ad423, with the plan's Bonds and seeds, prints exactly the `atoms` and `solution` in `puzzles.ts` for all six. Sucralose took 12 s. Grid, Atoms, Slots and difficulty match the plan's table:

  | Puzzle | Grid | Atoms | Slots | Difficulty |
  |---|---|---|---|---|
  | Fluorouracil | 3×4 | 8 | 9 | 11 |
  | Trichloroisocyanuric acid | 4×3 | 9 | 11 | 15 |
  | Halomon | 4×3 | 10 | 13 | 21 |
  | Pipobroman | 6×4 | 14 | 18 | 26 |
  | Idoxuridine | 6×4 | 16 | 22 | 32 |
  | Sucralose | 6×5 | 20 | 29 | 45 |

  I also checked each Bond list against the real structure. The H counts add up to the formulas.
- **Decision 0021.** All formulas are in Hill order: C, then H, then the rest alphabetically. Examples are C3Cl3N3O3 and C10H15Br2Cl3. Each new Puzzle comes after those of the same difficulty:
  - 8 Fluorouracil comes after Glycerol and Benzoquinone, all at 11.
  - 14 Halomon comes after Tartaric acid and Glutamic acid, all at 21.
  - 19 Idoxuridine comes after Biotin, both at 32.
  - 10, 16 and 28 sit between neighbours of a lower and a higher difficulty.

  The spec's table and the test of Puzzle.05 agree.
- **Renumbered mentions.** I searched `docs/spec/*.md`, `README.md`, `docs/architecture.md`, `tests/` and `scripts/` at 74ad423. Every spec example, test number and index is updated, except `narratives.md:9` (finding 1). `ui.test.ts:83` `show(8)` and `global-progress.spec.ts:20` `current: 7` don't depend on which Puzzle it is.
- **Screenshots.** I extracted all eight PNGs at 74ad423 and looked at each.
  - In `board-halomon.png`, "Cl" and "Br" fit inside their balls with a little room. The balls are green for Cl and dark red for Br.
  - The Br of CH₂Br at 4,2 sits at the top left, near the Cl of 3,2. They don't overlap, and each ball's line clearly goes to its own Atom.
  - `list.png`, `page-start.png`, `page-solved.png`, `page-phone.png`, `panel-mystery.png` and `panel-solved.png` show 36 buttons and "of 36". `solution.png` shows "Puzzle 9". Nothing else changed.

## Outcome

1. Fixed in `13b08b6`: the narrative opens on Puzzle 9.
2. Fixed in `13b08b6`: Idoxuridine's fact ends "builds it into its DNA, which then doesn't work".
3. Fixed in `13b08b6`: Halomon's fact says "60 lines of human tumour cells" and "No known drug had that pattern", in two sentences. The plan's table of facts now has the facts as they are in the code.
4. Kept: the fact is accurate, as the finding says.
5. Kept: the commit message of `74ad423` says why the test changed in (b).
6. Fixed in `13b08b6`: the plan says the check is a test of its own, without reduced motion. It runs with the screenshots, as `npm run check` does.
7. Fixed in `13b08b6`: Halomon's example is tagged Board.01 and Board.02. Glucose's tag stays as it was before this plan, and the examples keep the order in which they were added.
8. Kept: the phone tests check the Grid's size, which is what Puzzle.04 asks. The weakness was there before this step.
