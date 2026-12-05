# Review of plan 16, round 2

Commits reviewed:
- 39b9ad4 (docs: fix the findings of the review of plan 16). It changes `docs/plans/16-candidates/README.md`, decision 0037 in `docs/decisions.md` and the look-alike backlog item in `docs/plans/README.md`.
- a05d4f5 (the Outcome).

I read the files at HEAD, against `src/` and `scripts/` as plan 15 left them. I did not change the repo. To test the claims I wrote throwaway scripts in the scratchpad: a SMILES reader that follows the plan's rules, a `sharedPoints` that follows Generate.06, and the id rule. I ran them with the real `findLayout`, `difficulty` and `PUZZLES`.

**What I confirmed:**
- **First-round findings 1 to 18:** each is addressed in the text as the Outcome says. The exceptions are finding 2, which is only partly closed (finding 2 below), and the new problems listed below.
- **Rule ids:** every rule id from Generate.04 to Generate.08 has a step. Generate.04 and 05 are in step 1, 06 in step 2, and 07 and 08 in step 4. Each of steps 1, 2 and 4 is split into (a) and (b). Steps 3 and 5 have no rule ids and aren't split, which is right. Step 4 is still the largest step, but it is reviewable now that the move into `layout-text.ts` has its own step.
- **The four Bonds examples and Formic acid:**
  - Acetic acid, Cyclohexene, Alanine and Halothane come out exactly as in the table.
  - `[H]C(=O)O` gives `CH:1=O:2 CH:1-OH:3`, with formula CH2O2. This only works if the implicit hydrogens count the `[H]` as a Bond, as SMILES does. The example makes that clear.
- **The reason examples:** every one gives the stated reason under the stated order:
  - The text checks: `c1ccccc1`, `[NH4+]`, `CP`, `CCO.O`, `C~C` (at 2), `C)C` (at 2), `C(C`, `C[CH`, `C1CC` and `C=1CC-1`.
  - The Atom checks: `ClCl` gives Cl 1, `C=Cl` gives Cl 2 and `[H][H]` gives H 1. In `C=Cl`, C 1 passes first and the halogen check comes before the valence check. `CS(=O)(=O)C` gives S 2 with 6 Bonds. `C[CH]C` gives C 2 with 3 Bonds.
  - `C`, `O` and `ClC(Cl)(Cl)Cl` all reach "one Atom on the Grid".
  - The places match the counting rules: character places from 1, and Atom places that count halogens and `[H]`.
- **The id rule:** it gives `limonene`, `tocopherol` and `1-4-benzoquinone`. It reproduces the ids of all 36 Puzzles in `src/puzzle/puzzles.ts`, with 0 mismatches.
- **The four-line spec example:**
  - Acetic acid gives "already Puzzle 2".
  - Benzene gives no layout on seeds 1 to 3.
  - Halothane gives difficulty 1 on every seed, at 2×1 or 1×2. The tie keeps seed 1. Acetonitrile's difficulty is 2, so Halothane's After is "first".
  - Ethanol gives difficulty 2, so its After is "1 Acetonitrile".
  - Halothane's Bonds `CF3:1-CHBrCl:2` at 3×3, seed 1, give exactly Generate.01's layout.
- **Ascorbic acid:** `OCC(O)C1OC(=O)C(O)=C1O` has 12 Grid Atoms, formula C6H8O6. It has a layout on every seed:
  - seed 1: 4×5, difficulty 24
  - seed 2: 6×3, difficulty 21
  - seed 3: 4×5, difficulty 24

  Each search takes about 0.4 s.
- **Methyl formate:** `COC=O` is C2H4O2 and gets a layout, so it gets the isomer note.
- **Shared points:** Glucose and Sucrose share 9, Acetonitrile and Acetic acid share 2, and Cystine and Glutathione share 10. Among the 630 pairs, Cystine and Glutathione are the only pair over 9.
- **The look-alike rule and "Most points shared":** they fit together. Line 100 picks the layout. Line 103 picks the name for one layout. The Grid-to-After columns are empty for a look-alike, so the name appears only in the result.
- **Decision 0037:** it has why, cost and alternatives, and the why bullets give reasons, not the what. The new alternatives match the costs that the first review pointed at.

## Findings

1. **must fix**: `docs/plans/16-candidates/README.md:159`, with the rule at `:100`. The Vitamin C test can't pass under the plan's own rules.
   - **The rule:** line 100 measures each layout against "every earlier candidate that is ok". That means the earlier candidate's *kept* layout, not its layout from the same seed.
   - **Ascorbic acid keeps seed 1.** Seeds 1 and 3 both have difficulty 24 on a 4×5 Grid, so the lower seed wins.
   - **Vitamin C's layouts against that one layout:**
     - seed 1 shares 12 points
     - seed 2 shares 6
     - seed 3 shares 10
   - **The result:** seed 2 isn't a look-alike. Against the Puzzles it shares at most 7, with Abscisic acid. So by line 101 Vitamin C is "ok", with seed 2 at difficulty 21. It isn't "look-alike of Ascorbic acid".
   - **Why the plan's reasoning fails:** the sentence "Every seed gives both the same layout, so they share all 12 points" compares seed to seed, which line 100 doesn't do.
   - **Fixes:** run this test with `seeds` 1, which gives "look-alike of Ascorbic acid, 12 points". Or change line 100 to compare with every layout of an earlier ok candidate.

2. **should fix**: `docs/plans/16-candidates/README.md:73-75`. The Atom checks still let two kinds of SMILES through to `findLayout`'s throw. That throw is what first-round finding 2 wanted to keep out of the worker.
   - **A halogen or `[H]` with no Bond, such as `F`, `Cl` or `[H]`.** Line 73 speaks of "its one Bond", so taken literally it doesn't apply. The valence checks pass. Line 76's "one Atom on the Grid" doesn't apply either, because there are zero Atoms on the Grid. The Bonds are then empty, and `findLayout("")` throws "can't read ".
   - **A halogen with two Bonds, such as `CCl(C)C`.** This fits both line 73 and line 74, so the reason the test expects isn't fixed.
   - **The hydrogens in the check for too many Bonds.** "The hydrogens of an Atom count as Bonds here" sits only in the bullet for too few Bonds (line 75). If the check for too many doesn't count them, `[NH3]C` passes. It then gives `NH3:1-CH3:2`, an Atom with no room, and `findLayout` throws "can't read NH3:1-CH3:2" (Generate.02).
   - **Suggested wording:** "a halogen or an H that doesn't have exactly one Bond, a single one to an Atom of the Grid". Also say that the hydrogens count in both valence checks.

3. **note**: `docs/plans/16-candidates/README.md:63`. "An Element the game doesn't have, in brackets or not" doesn't say which letters outside brackets are read as Elements.
   - **The risk:** a reader that matches two letters greedily turns Wikipedia's caffeine, `Cn1cnc2...`, into "Element Cn" (copernicium) instead of "aromatic atom n". `CSc1ccccc1` would give "Element Sc".
   - **The fix:** say that outside brackets only `Cl` and `Br` are two letters. Any other capital letter is one Element. Also say whether a letter that is no Element, such as `X`, gives "Element X" or "character X at <n>".

4. **note**: `docs/plans/16-candidates/README.md:100`. "The layout that shares the fewest points" doesn't settle a tie between layouts. Two seeds can both share 10, with different Puzzles. Then the name in the result is open. Line 101's rule for ok results ends at "the lower seed". The same tie-break would close this.

5. **note**: `docs/plans/16-candidates/README.md:94-98`. Two cases are left open:
   - Line 94 says that if `readSmiles` throws, "the result is the error's reason". Then step 2 never runs. So it is unclear whether a later line with the same id gets "the id of line <n>".
   - "Line <n>" doesn't say whether blank lines and `#` lines are counted. Both matter for the exact table that step 4 tests.

6. **note**: `docs/plans/16-candidates/README.md:133`. The plan doesn't say whether `fields(layout)` includes an indent.
   - **The clash:** `scripts/generate.ts` prints `  rows:` with 2 spaces. The entry at lines 124-130 and `puzzles.ts` use 4 spaces inside `{`.
   - **The fix:** say whether `fields` gives no indent, so that each script adds its own, or 2 spaces, with `candidates.ts` adding 2 more.

7. **note**: `docs/decisions.md:492`. One reason against putting the files in `scripts/` doesn't hold.
   - **The reason:** "But they would import `elements.ts` from there".
   - **Why it doesn't hold:** decision 0028 says scripts import any file, and `scripts/generate.ts` already imports `src/puzzle/generate.ts` and `difficulty.ts`.
   - **The real reason:** the second half of the sentence, that a test of the Puzzles may use `sharedPoints` later. The same applies to the "because they use `elements.ts`" at `docs/decisions.md:486`.

8. **note**: `docs/plans/README.md:34`. "Large layouts also often share 9 by chance" doesn't support the next sentence. A count of 9 is within decision 0020's limit, where only more than 9 is a look-alike. The plan, at `docs/plans/16-candidates/README.md:22`, says "9 or more", and Pantetheine reaches 11. The backlog item should say that too.

9. **note**: Style, against CONTRIBUTING.md, in the new text of `docs/plans/16-candidates/README.md`:
   - **Line 69:** "a ring with another Bond sign at each end" is unclear. "A different Bond sign at each end" says what is meant.
   - **Line 103:** "Where the script names the one a layout shares the most points with, it names one of the highest count" is hard to read.
   - **Line 105:** "Step 4 then goes through the candidates" means item 4 of the list above. It reads like the plan's Step 4.
   - **Line 22:** "Layouts of Pantetheine, 18 Atoms, share…" puts information between commas.

## Outcome

All in 49b37c1.

1. Fixed. The Vitamin C test runs with `seeds` 1, and the plan says why 3 seeds would make it ok.
2. Fixed. The halogen check says "doesn't have exactly one Bond, a single one to an Atom of the Grid", with `CCl(C)C` and `F` as examples. It comes before the valence checks. In both valence checks the hydrogens and halogens count, with `[NH3]C` as an example.
3. Fixed. Outside brackets only `Cl` and `Br` are two letters. A capital letter that is no Element gives "Element X".
4. Fixed. Of two look-alike layouts that share as few points, the lower seed is reported.
5. Fixed. The id is worked out before the SMILES is read, so an unreadable line still claims its id. Lines are numbered from 1, counting blank lines and `#` lines.
6. Fixed. `drawing` and `fields` have no indent. `generate.ts` adds 2 spaces and `candidates.ts` adds 4.
7. Fixed. Decision 0037 gives the later test of the Puzzles as the reason, in the cost and in the alternative.
8. Fixed. The backlog item says "9 or more" and names Pantetheine's 11.
9. Fixed. All four sentences are reworded.
