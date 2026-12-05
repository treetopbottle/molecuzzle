# Review of step 2 of plan 16: How alike two layouts are

Commits reviewed:

- dfadb7b, test: Generate.06 and Puzzle.10, how alike two layouts are (the (a) commit)
- 3bf09c7, feat: sharedPoints and lookAlike measure how alike two layouts are

Everything ran in a worktree of its own, with node_modules symlinked from the main checkout. The uncommitted step 4 work in the main checkout wasn't reviewed.

## Checks

- **Tests fail at dfadb7b for the right reason:** yes. Only `tests/unit/puzzle/alike.test.ts` and `tests/unit/puzzle/look-alikes.test.ts` fail. Both fail with "Cannot find module '../../../src/puzzle/alike.ts'". The other 20 files pass, with 440 tests.
- **Checks at 3bf09c7:** `npm run typecheck` is clean. `npm test` passes: 22 files, 465 tests. `npm run build` writes dist/index.html at 59.1 kB.
- **e2e and screenshots:** skipped. The step changes no game code: alike.ts is not in api.ts and the game doesn't import it.
- **The code matches the spec:**
  - `sharedPoints` was checked against a naive count, with all 8 turns and flips and every shift from -15 to 15. Both give the same count for all 1296 ordered pairs of the 36 Puzzles.
  - Counting only the shifts where two Atoms of the same need overlap gives the same answer. A shift with no such pair shares 0 points.
  - The need is `room()`, which is the valence minus the hydrogens and halogens.
  - `lookAlike` is exactly the rule in the spec: `shared > n/2 && (shared >= 10 || shared >= n-1)`. The code adds nothing more.
- **The limit for each size:** worked out from `lookAlike` for n from 2 to 30, it is 1, 1, 2, 3, 4, 5, 6, 7, 8 for n from 2 to 10. It is 9 for n from 11 to 19, then 10, 10, 11, 11, 12, 12 and so on. This matches the spec except at n = 2 (first finding).
- **Performance:** measured on Node v26.13.1, the only Node on this machine.
  - 100 random layouts of 24 Atoms on 6 by 5, with needs drawn from the Puzzles' Atoms: 4950 pairs take 1.2 to 1.3 s.
  - Worst case, with every Atom of the same need: 2.3 s for 24 or 30 Atoms.
  - The 630 pairs of the 36 Puzzles take 0.05 s.
  - So "about 4 s" is a safe upper bound, and the 20 s timeout leaves plenty of room.
- **The spec text matches the plan and decision 0038:** yes, except for the findings below. Puzzle.10's text is word for word the one in the plan. The Puzzle numbers (1, 2, 4, 15, 21, 31, 33) and the Morpholine points (NH at 1,1 and O at 3,2) match puzzles.ts.
- **The tests:** they use the values of the spec's examples, written as literals: 9, 2, 10, all 6, and all points. The limit table `[n, k, alike]` is written by hand from the spec's limit sentence. None of the expected values is computed by the code under test.

## Findings

1. **should fix**: docs/spec/puzzle.md:162 and docs/decisions.md:499. Both say the limit is "2 less than those Atoms up to 10 Atoms". At 2 Atoms the code's rule gives a limit of 1, not 0. The rule requires sharing more than half, so sharing 1 of 2 points is not a look-alike. Candidates of 2 Atoms can happen in step 4, such as `C=O` or `CC`, because findLayout needs only one Bond. The rule in words and the code agree, but the limit sentence derived from them is wrong. It could say "from 3 to 10 Atoms", or say what happens at 2. The limit test in tests/unit/puzzle/alike.test.ts:63-71 starts at 4, so it doesn't cover this.

2. **should fix**: tests/unit/puzzle/alike.test.ts:8-9 and 25-32. The spec says `sharedPoints` turns and flips "in all 8 ways" (docs/spec/puzzle.md:162). The only turn the tests apply on purpose is `turnAndFlip`, which swaps rows and columns. A weaker version that keeps only the identity and the 4 ways that swap rows and columns passes every test:
   - It still gives 9, 2 and 10 for Glucose/Sucrose, Acetonitrile/Acetic acid and Cystine/Glutathione.
   - It still passes the turnAndFlip test and the limit table.
   - It drops the turn by a half and the flips along a row or a column.
   - A test that each of the 8 turns and flips of one Puzzle shares all its points with it would cover the rule.

3. **should fix**: docs/spec/puzzle.md:276. The example says "a 1,4-Dioxane on the points of Morpholine, which isn't a Puzzle." The nearest noun is Morpholine, which is a Puzzle, so a reader can take "which" the wrong way. It also breaks CONTRIBUTING's rule to put important information in its own sentence. The plan has it as a sentence of its own: "1,4-Dioxane isn't a Puzzle."

4. **note**: docs/spec/puzzle.md:162. "The need is the valence minus the hydrogens and halogens ([Valence.01](#valence))." Valence.01 also subtracts the bond count, because it is the need while the Player plays. The plan cites decision 0036 here. Linking Puzzle.07 or decision 0036 would fit better.

5. **note**: docs/spec/puzzle.md:162. "measures how alike the layouts of two Puzzles are". In step 4, scripts/candidates.ts uses it on candidate layouts that are not Puzzles yet. "two layouts" would be more exact.

6. **note**: docs/spec/puzzle.md:145. "Then they share 10 points, which isn't more than half of Glutathione's 20 Atoms" uses a "which" clause for the key fact. It is minor in a Given/Then example.

7. **note**: tests/unit/puzzle/look-alikes.test.ts:16-21 repeats tests/unit/puzzle/alike.test.ts:34-39, the Cystine and Glutathione example. This is acceptable because the example belongs to both rules.

8. **note**: Puzzle.10 passes, but six pairs of the 36 Puzzles sit exactly at the limit, with no margin:

   | Pair | Shared | Atoms in the larger |
   |---|---|---|
   | Acetonitrile / Acetic acid | 2 | 4 |
   | Acetic acid / Glycine | 3 | 5 |
   | Glycine / Glycerol | 4 | 6 |
   | Morpholine / Cyclohexene | 4 | 6 |
   | Glycerol / Serine | 5 | 7 |
   | Cystine / Glutathione | 10 | 20 |

   If any of these is laid out again, the test may fail. This is information, not a defect.

9. **note**: docs/decisions.md:499-515, Cost. In the timing run of 100 random layouts of 24 Atoms, 13 of the 4950 pairs were look-alikes by chance. That is more than the runs on the 36 Puzzles suggest. As a rough figure, a new 24-Atom layout would be rejected by chance about once in 4 against 99 such Puzzles. The decision already says the numbers come from 36 Puzzles and the limit may have to grow, so this only puts a number on that cost.

No must-fix findings.

## Outcome

1. Fixed in 9cd0940. The spec, decision 0038 and the plan say that the limit is 1 at 2 Atoms, and 2 less than the Atoms from 3 to 10 Atoms. The limit test starts at 2 Atoms.
2. Fixed in 9cd0940. A test turns and flips Glucose in each of the 8 ways, and each shares all its points with it. It fails with only the identity and the 4 ways that swap rows and columns.
3. Fixed in 9cd0940. The example says "1,4-Dioxane isn't a Puzzle." in its own sentence.
4. Fixed in 9cd0940. The need links Puzzle.07 and decision 0036.
5. Fixed in 9cd0940. `sharedPoints` "measures how alike two layouts are".
6. Fixed in 9cd0940. The example of Puzzle.10 says the key fact in a line of its own.
7. Kept. The example belongs to both rules, and `look-alikes.test.ts` has the test of Puzzle.10's example.
8. Kept. It is information. A Puzzle laid out again has to pass Puzzle.10 like any new one.
9. Kept. Decision 0038 already says that the limit may have to grow with 100 Puzzles. Step 4's timing run and later batches will show how often a large layout is rejected by chance.
