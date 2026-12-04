# Review of the backlog items of 2026-12-04

Commits reviewed, oldest first (HEAD~6..HEAD~2 at dd32a01):

- 4bee96c feat!: a shown solution isn't saved (decision 0031)
- 5e8e074 refactor: delete the removed Puzzles (decision 0032 supersedes 0022)
- 909be81 feat: making an empty Slot weaker wraps to a triple Bond
- 6e2c4c2 refactor: remove Valence.03, the count of Atoms with too few or too many Bonds (decision 0025 amended)
- 15b5fc2 feat: Puzzles need no loops (decision 0033 supersedes 0024)

These commits have no plan, so they were checked against the spec, the decisions and the code. The two docs commits after them (edb0b96, dd32a01) were only checked for findings they already fix. The `file:line` references are at 15b5fc2 unless stated.

## Checks

- I ran the README's Development commands at 15b5fc2 in a separate worktree, with `CHROMIUM_PATH=/usr/bin/chromium` and Podman. All of them pass:
  - `npm install`
  - `npm run typecheck`
  - `npm run build`
  - `npm test`: 311 passed
  - `npm run test:e2e`: 40 passed
  - `npm run test:screenshots`: 10 passed
  - `npm run check`
- Each touched rule id has a test, and the expected results match the spec's examples. The rule ids are GlobalProgress.03/.05/.06, Puzzle.03, Help.01, Bond.05, Bond.06, Input.01, Panel.04, Puzzle.05, Puzzle.09, Check.02, Board.05 and Generate.01. The new GlobalProgress.05 example matches its e2e test.
- The new tests fail against the parent code. I checked this by running each commit's tests on its parent's code. 4bee96c: 14 tests fail. 909be81: 4 fail (Bond.05, two for Bond.06, Panel.04).
- Storage v5 to v6 is consistent across the spec, schema and code:
  - GlobalProgress.03 names `molecuzzle-v6`, and so does `STORAGE_KEY`.
  - The schema and `isEntry` both need only `bonds` and `undo`.
  - The schemas.md example has no `revealed`, and a test checks that v5 isn't read.
  - No `molecuzzle-v5` or `revealed` entry field is left in src, tests, scripts or the spec.
- Weaker wraps: the crossing check runs for an empty Slot in both directions (Bond.05). An empty Slot made weaker gets a triple Bond whatever its Atoms have (Bond.06). A done Puzzle still blocks changes (Bond.10). The panel text, the panel test and the 5 screenshots were all updated together.
- Show solution not being saved: `keep()` skips saving only while `game.revealed` is true. Opening another Puzzle doesn't touch the entry of the one being left. Undo back to no Bonds and Reset end the shown state, and that end is saved. I found no path that saves a shown solution.
- Nothing is left of Puzzle.06, Puzzle.08, Valence.03, `removed.ts` or loops in src, tests or scripts, or in the spec. What remains is in decisions that are marked superseded or amended, and in the items below.

## Findings

1. **should fix**: docs/decisions.md:291 and docs/decisions.md:296. Decision 0023 isn't marked as partly superseded by 0032. Its Cost still says the removed Puzzles "are kept in `removed.ts` in the new format … so that one could be moved back as it is". Its header ("Amended (2026-11-22): the removed Puzzles have new layouts too") also points to Puzzles that are now deleted. 0023 is still Accepted, so it no longer matches the code. 5e8e074 updated 0022 but missed 0023.

2. **should fix** (already fixed at HEAD by dd32a01): docs/spec/puzzle.md:24. 6e2c4c2 put "The Bonds used of a Puzzle Progress are counted in the same way." in front of "This is half of what its Atoms need together." "This" now reads as the Bonds used, which is wrong: only the Bond Budget is half of what the Atoms need. dd32a01 removed that sentence.

3. **note**: docs/decisions.md:318. The Cost of 0025 still says the rules and the status keep the counts of Atoms with too few and too many Bonds ("[Valence.03](spec/puzzle.md#valence), [Check.02](spec/puzzle.md#check)") for a later hint. The 2026-12-04 amendment in the header (line 313) says the opposite. This follows the house pattern of fixing the header and not the body. But the amendment gives no why or cost of its own for removing the counts from the rules. The why ("the UI no longer shows these counts") is only in the commit message.

4. **note**: docs/spec/puzzle.md:217, docs/spec/ui.md:86. No decision records the weaker-wraps choice (909be81). Before, "Making an empty Slot weaker does nothing". Now a right-click, Backspace, Delete or `-` on an empty Slot makes a triple Bond. That choice has a cost: a stray right-click adds 3 to the Bonds used. It also has alternatives: keep the no-op, or make a single Bond. Review.md asks for a decision when a choice isn't obvious.

5. **note**: docs/decisions.md:384 and docs/decisions.md:213. 0031's Cost and 0016's header give the key change only as "the entry changes format" or "dropped the field `revealed`". But 0016's own rule moves the key only when a field "changes its name, meaning or format". The schema (docs/spec/schemas/global-progress.schema.json:23) and `isEntry` allow extra fields, so a v5 entry would load under v6. The real reasons are not recorded:
   - A v5 entry with `"revealed": true` and the solution's Bonds would load as a solved Puzzle, which is exactly what 0031 prevents.
   - Older builds on the same origin (GlobalProgress.04) require `revealed`, so they would drop every v6 entry. This is 0017's condition.

6. **note**: docs/decisions.md:395. 0032's Cost says "A Player who solved a removed Puzzle still has its mark and Puzzle Progress under an id the game doesn't know, as before." Under `molecuzzle-v6`, which started one commit earlier, no saved Global Progress can hold a removed Puzzle's id. Those Puzzles were gone before v5. So this cost doesn't apply.

7. **note**: docs/plans/README.md:28. The backlog item on a look-alike test still cites "[decisions 0020 and 0022](../decisions.md#0022)". 0022 is now superseded by 0032, which names this test's risk in its Cost.

8. **note**: process. 4bee96c and 909be81 have rule ids, but each puts the tests and the implementation in one commit. implement-a-step.md asks for a tests commit and then an implementation commit, so "the new tests fail at the tests commit" can't be checked as written. I checked it instead by running each commit's tests on its parent's code (see Checks). They fail for the expected reasons.

## Outcome

1. Fixed in 545fa6d: 0023 is marked partly superseded by 0032.
2. Fixed in dd32a01.
3. Fixed in 545fa6d: 0025's amendment gives its why and cost, and says its Cost's sentence on keeping the counts is out of date.
4. Fixed in 545fa6d: decision 0034 records the choice, and Bond.06 links to it.
5. Fixed in 545fa6d: 0016's header and 0031's Cost give the two reasons for the new key.
6. Fixed in 545fa6d: the sentence is removed from 0032's Cost.
7. Fixed in 545fa6d: the backlog item cites 0020 and 0032.
8. Kept: tests and code in one commit is fine for work done without a plan, as the user decided.
