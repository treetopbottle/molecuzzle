# Review of plan 17: Collections in the Puzzles list

Commits reviewed: 8f6f8f0 (`docs/plans/17-collections/README.md`, `docs/plans/README.md`).

Checked and correct: the rule ids Puzzle.11, List.03 and decision 0039 are free, and each has a step. The Collection table's 36 difficulties and old numbers match the spec and `puzzles.ts`. Every Collection after the first never goes down in difficulty, and the one tie (Sucrose before Picrocrocin) keeps the order of decision 0021. The six heading ranges are right. The new numbers in the examples are right. Only `solution.png` changes in step 1, and the six screenshots of step 2 are exactly those that show the list.

## Findings

1. **should fix**: `docs/plans/17-collections/README.md:141`. Decision 0039 is only in the plan and goes into `docs/decisions.md` in step 1(a). `docs/workflow/write-a-plan.md` puts a choice that isn't obvious into `docs/decisions.md` when the plan is written, as plans 14, 15 and 16 did. As it is, 0039 can't be reviewed as a decision with the plan, and another plan could take the number.
2. **should fix**: `docs/plans/17-collections/README.md:19` and `:154`. Only decision 0021 gets a note that 0039 partly supersedes it. Decision 0003 (`docs/decisions.md:86–88`) also needs one. It says the order is easiest first, which is no longer true of the whole list.
3. **should fix**: `docs/plans/17-collections/README.md:114`. The new Puzzle.01 says "A new Puzzle goes after those of its Collection with the same difficulty". That also covers Everyday molecules, which is in the order of what each one teaches. Say where a new Puzzle goes there, or limit the rule to the other Collections. The quoted text also leaves out "Each Puzzle:" and its four bullets. Say that they stay.
4. **should fix**: `docs/plans/17-collections/README.md:156`. Step 1 misses `tests/unit/app.test.ts:50`, which expects `current: "1-4-benzoquinone"` to give index 6. After the reorder it is 5. The search hint doesn't find it.
5. **should fix**: `docs/plans/17-collections/README.md:131`. The reason for `h2` doesn't hold. The `h1` is the Molecule's name or "?", so the Collection headings become parts of it in the outline. The "Puzzles" eyebrow stays a `div` and loses its name, as the `ol aria-label="Puzzles"` goes away. Make "Puzzles" an `h2` styled as the eyebrow and the Collections `h3`, or keep a group named "Puzzles" around them.
6. **should fix**: `docs/plans/17-collections/README.md:139` and `:164`. `docs/architecture.md` is only updated in step 2. Step 1(b) already changes the Puzzle component's `api.ts`, so `docs/architecture.md:76` (the re-exports), `:74` (what the Glue uses `difficulty` for) and `:81` (the label of `puzzles.ts`) become wrong. The Puzzle part belongs in step 1, and the Glue's `AppDeps` and the UI's `View` in step 2.
7. **should fix**: `docs/plans/17-collections/README.md:84`. "Glycerol … is the backbone that sugars and fats are built on" is wrong. Glycerol is the backbone of fats. A true reason: it is a sugar alcohol, the reduced form of glyceraldehyde, the simplest sugar.
8. **note**: `docs/plans/17-collections/README.md:86`. Biotin and Pantothenic acid go in Building blocks of life as vitamins, but Retinol, vitamin A, is in Nature's signals. Glutamic acid (umami), Sucralose (a sweetener) and Domoic acid (a toxin) could also go in two Collections. Add them to the choices with the reason.
9. **note**: `docs/plans/17-collections/README.md:77`. "Puzzles 1 to 5, 29 and 36 keep their numbers" misses Puzzle 28, Sucralose.
10. **note**: `docs/plans/17-collections/README.md:160` and `:163`. The test of List.01 has to change, as `renderPuzzleList` takes the `div` and the Collections. The search for the list by "Puzzles" should also cover the unit tests (`tests/unit/ui/ui.test.ts:193`). The end-to-end helper `openPuzzle` (`tests/e2e/helpers.ts:52`) finds the list by that name too, and almost every end-to-end test uses it.
11. **note**: `docs/plans/17-collections/README.md:117` and `:131`. Each `ol` repeats the Collection's name in `aria-label`. `aria-labelledby` on the heading would keep one source for the text.
12. **note**: `docs/plans/17-collections/README.md:115`. Puzzle.11 doesn't say that a Collection has at least one Puzzle. An empty Collection has no range. Add it to the rule and the test.
13. **note**: `docs/plans/17-collections/README.md:113` and `:154`. Step 1 adds the README term, which says the list shows each Collection under its own heading. The headings only come in step 2.
14. **note**: `docs/plans/17-collections/README.md:143–149`. Decision 0039 doesn't list the alternative of Everyday molecules by difficulty too, which a test could check. It could link decision 0018, whose alternatives named groups or chapters. Its cost could say that a returning Player's ✓ marks end up spread over the Collections.
15. **note**: `docs/plans/17-collections/README.md:30`. Plan 16 prints a Puzzle entry with 4 spaces before each line, for the flat `PUZZLES`. Inside `COLLECTIONS` the entries are one level deeper. Whichever plan is done second also fixes that indent.
16. **note**: `docs/plans/17-collections/README.md:129` and `:137`. The Collection ranges never change while the game runs, yet they come in every `View`. The key comes once through `UiOptions`. The plan could say why it chose `View`.
17. **note**: `docs/plans/17-collections/README.md:153–157`. Step 1 is large, though mostly mechanical. The review of step 1(b) should use `git diff --color-moved` to check that no Puzzle's data changed.
18. **note**: `docs/plans/17-collections/README.md:29`. "Global Progress keeps its key" is under "Left out", but it is an effect of the plan. It fits better in Design.

## Outcome

1. Fixed in 3ba9db4: decision 0039 is in `docs/decisions.md`, and the plan points to it.
2. Fixed in 3ba9db4: decisions 0003 and 0021 each get a note on 0039.
3. Fixed in 3ba9db4: a new Puzzle in Everyday molecules goes after the Puzzles that teach what it needs. "Each Puzzle:" and its four bullets stay.
4. Fixed in 3ba9db4: step 1 names `app.test.ts`, and the search also covers the ids of the Puzzles that move.
5. Fixed in 3ba9db4: "Puzzles" is an `h2` styled as the eyebrow, the list is a group named by it, and the Collections are `h3`.
6. Fixed in 3ba9db4: step 1 updates the Puzzle part of `docs/architecture.md`, and step 2 the Glue and UI parts.
7. Fixed in 3ba9db4: Glycerol is a sugar alcohol, glyceraldehyde with two more hydrogens.
8. Fixed in 3ba9db4: the choices add Retinol, Glutamic acid, Sucralose and Domoic acid, with the reasons.
9. Fixed in 3ba9db4: Puzzle 28 is named.
10. Fixed in 3ba9db4: the List.01 test changes, and the search names `ui.test.ts` and `openPuzzle`.
11. Fixed in 3ba9db4: each `ol` has `aria-labelledby` with its heading.
12. Fixed in 3ba9db4: Puzzle.11 and its test say that every Collection has a Puzzle.
13. Fixed in 3ba9db4: the README term no longer says how the list shows Collections.
14. Fixed in 3ba9db4: decision 0039 has the alternative of Everyday molecules by difficulty, links 0018 and names the spread ✓ marks as a cost.
15. Fixed in 3ba9db4: the note on plan 16 also names the indent.
16. Fixed in 3ba9db4: the Design says why the Collections come in the `View`.
17. Fixed in 3ba9db4: step 1 says its review uses `git diff --color-moved`.
18. Fixed in 3ba9db4: the paragraph on Global Progress is in Design.
