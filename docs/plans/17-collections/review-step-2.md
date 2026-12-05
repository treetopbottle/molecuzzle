# Review of step 2 of plan 17: The Puzzles in Collections

Commits reviewed: 7780d61 (test: the Puzzles in Collections, with Everyday molecules first (Puzzle.01, Puzzle.11)) and ebf24ae (feat: the Puzzles in Collections, with nine new Puzzles in Everyday molecules).

Checked: `CHROMIUM_PATH=/usr/bin/chromium npm run check` at ebf24ae passes 535 unit, 46 end-to-end and 13 screenshot tests. At 7780d61, in a separate worktree, 25 unit tests, 36 end-to-end tests and 10 screenshot tests fail, as the step expects. None of the 36 existing entries of `puzzles.ts` changed, and the nine new ones match `everyday-report.md`, with the plan's facts. Puzzle.01, Puzzle.11, the seven tables, the README, `docs/architecture.md` and the narrative with `narrative.spec.ts` follow the plan. The seven changed screenshots show the right Puzzle, number and "of 45".

## Findings

1. **must fix**, tests/e2e/phone.spec.ts:42: the loop `[[15, "Glucose's, the widest"], [36, "Prostaglandin E2's, with the most Atoms"]]` wasn't renumbered. Puzzle 15 is now Malic acid and Puzzle 36 is Sucralose, so the two tests of the solution view on a phone open the wrong Puzzles and still pass. They should be 34 and 45.
2. **should fix**, tests/unit/puzzle/candidates-script.test.ts:119-133: the test of the layout a candidate keeps no longer checks that difficulty comes before the Grid's points. Ascorbic acid was the only case where the hardest layout has more points, and it was dropped. Aconitic acid gives seed 3 whichever key comes first, and Kojic acid ties on both. Add a Molecule that isn't a Puzzle and whose hardest seed has the larger Grid.
3. **should fix**, docs/spec/puzzle.md:222: the rule for After still says "the Puzzle that the candidate would go after by its difficulty, such as '41 Abscisic acid'". The script counts the Puzzles with difficulty ≤ d and names the Puzzle at that number (`scripts/candidates.ts:129`). Since the list isn't in order of difficulty, Halothane would go before Puzzle 1 by the rule, but gets "2 Ethylene", as the example at puzzle.md:359 says. The rule and its example say two different things.
4. **should fix**, docs/spec/ui.md:35 and :44: Page.02's example names Puzzle 13, but the old Puzzle 2 was Acetic acid, now Puzzle 5. The end-to-end tests use Puzzle 5 (`tests/e2e/global-progress.spec.ts:9-11`, `:102`, `:112`), but `tests/unit/app.test.ts:192` uses index 12, Puzzle 13. Make them name the same Puzzle, Puzzle 5 as Design says.
5. **note**, scripts/candidates.ts:128: the comment "The Puzzles are in order of difficulty, so it goes after the last of those that aren't harder" is no longer true.
6. **note**, tests/unit/puzzle/candidates-script.test.ts:28-57: Ethanol is now "already Puzzle 1", so the example prints only one entry. No test checks a report with two ok entries. Step 4's Acetaldehyde brings one back.
7. **note**, candidates-script.test.ts:145-152: the look-alike test still covers what it did. Aconitic acid has 12 Atoms, isn't a Puzzle, and Achilleic acid is another name of it.
8. **note**, docs/spec/ui.md:231: List.01's example "clicks 'Puzzle 13'" kept its number. Glutamic acid was Puzzle 13 and is now 20. The example names no Molecule and its tests agree, so it is harmless, but it is an exception to Design's rule.

## Outcome

1. Fixed in 539d6ae: the loop opens Puzzles 34 and 45.
2. Fixed in 539d6ae: Ethyl maltol (16/15, 19/16 and 16/15) keeps seed 2, the hardest, though its Grid has more points than seed 1's.
3. Fixed in 539d6ae: After is the number n of the Puzzles whose difficulty is at most the candidate's, and the name of Puzzle n, such as "2 Ethylene". Step 4 gives it its meaning in a Collection.
4. Fixed in 539d6ae: Page.02's example opens Puzzle 5, Acetic acid, and `app.test.ts` does too.
5. Fixed in 539d6ae: the comment says what the script counts.
6. Kept: step 4 adds Acetaldehyde to the example, which brings back a second entry.
7. Kept: nothing to fix.
8. Kept: the example names no Molecule, so its number stays, and its tests agree.
