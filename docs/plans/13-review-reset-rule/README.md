# Review of GlobalProgress.07, Reset's own storage rule

Commit reviewed: 26db9dd ("docs: give Reset its own storage rule, GlobalProgress.07"). It has no plan and does the backlog item "Reset should get its own spec rule, not be mentioned in GlobalProgress.05-06".

## Checks

- **Commands.** At 26db9dd, with a clean tree: `npm run typecheck` is clean, `npm test` passes 311 of 311 tests in 18 files, and `CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e` passes 40 of 40. I skipped the screenshot tests because no UI code changed.
- **Nothing lost.**
  - The old GlobalProgress.05 sentence "Reset removes the saved Puzzle Progress" is now the first sentence of GlobalProgress.07.
  - The old GlobalProgress.06 part "but not the solved mark" is now the third sentence.
  - The sentence about Show solution is new.
  - The old .06 example's Reset part is now the first .07 example. The second .07 example is new.
  - The backlog item is removed from `docs/plans/README.md`.
- **Nothing said twice across files.**
  - Bond.09 says what Reset does to the game (Bonds and undo history).
  - Bond.10 says only that Reset still works while the Puzzle is done.
  - Help.01 says when a shown solution ends.
  - Input.03 and Input.05 cover the button, when it is disabled and the confirm text.
  - Page.02 covers what the Player sees after a Reset.
  - GlobalProgress.07 is the only rule that covers storage.
  - Inside storage.md there is one repeat (finding 4).
- **Against the code.**
  - `onReset` calls `game.reset()`. That sets `order` to empty, `history` to [] and `revealed` to false. It returns true whenever there were Bonds or something to undo, which is always the case after Show solution.
  - Then `keep()` runs. `revealed` is now false, so it calls `store.update(withEntry)`. `saved()` is null, so `withEntry` drops the entry, and it drops `puzzleProgress` too when no entries are left.
  - `markSolved` is never undone, so the mark stays.
  - So the claim that Reset also removes what was saved before Show solution is correct.
  - JSON and atom indexes, checked against `src/puzzle/puzzles.ts`:
    - In Acetic acid, CH₃ 2,1 is atom 1 and C 2,2 is atom 2, so `[[1,2,1]]` with undo `[[]]` is right.
    - The solved Acetonitrile Bonds `[[0,1,1],[1,2,3]]` are right.
    - After a Reset, both results (with and without the solved mark) match `withEntry`.
- **Decision links.**
  - 0015 now sits on the saving sentence of GlobalProgress.05, and it fits there.
  - 0017 on GlobalProgress.06 fits.
  - 0017 on the mark sentence of GlobalProgress.07 is what review 12 accepted.
  - 0015 is no longer linked from the Reset rule (finding 2).
- **Tests.**
  - I compared all 60 rule ids in puzzle.md, storage.md and ui.md with the ids at the start of the test names, including `describe` names. Every id is covered.
  - GlobalProgress.07 starts the name of `tests/unit/app.test.ts:149`. That test checks that Reset removes the entry and leaves no `puzzleProgress`.
  - `app.test.ts:135` covers Show solution, then Reset, then removal (see finding 5).
  - `app.test.ts:157` and `tests/e2e/global-progress.spec.ts:93` cover a Reset of a solved Puzzle: only the mark is stored and the view still shows the mark.
- **Style.** I checked the new and changed sentences against CONTRIBUTING.md.

## Findings

1. **should fix**, `docs/spec/storage.md:20`: "This also removes what was saved before Show solution" doesn't say who does what. "This" points back at a whole sentence, which is the pattern CONTRIBUTING.md warns against ("Reset removes the Bonds", not "which removes what was kept"). "what was saved" is also vague. Better: "Reset also removes the Bonds and undo history that the game saved before Show solution."

2. **should fix**, `docs/spec/storage.md:20`: GlobalProgress.07 doesn't link decision 0015. 0015 is the decision that Reset ends what is kept, for every Puzzle in progress. Its why ("Reset is how a Player starts again, so both end what is kept") and its cost ("Reset can't be undone, so it asks first") belong to this rule. Before the commit, the link was on the Reset sentence of GlobalProgress.05. The commit moved it to the saving sentence, so the Reset rule now links only 0017, and 0017 covers only solved Puzzles ("only Reset removes it"). Add 0015 to the first sentence of GlobalProgress.07. Keeping it on GlobalProgress.05 is fine too.

3. **should fix**, `docs/spec/storage.md:76`: the first GlobalProgress.07 example starts at "Given Puzzle 1, Acetonitrile, solved". Its Then gives the exact stored JSON, but the Given doesn't say what else is stored. Before the split it went on from "Given a new browser". The second .07 example does pin its starting state with "And the browser stores {...}". Use "Given a new browser" again, or add `And the browser stores {"puzzles":{"acetonitrile":"solved"},"current":"acetonitrile","puzzleProgress":{"acetonitrile":{"bonds":[[0,1,1],[1,2,3]],"undo":[]}}}`.

4. **note**, `docs/spec/storage.md:20`: "A Puzzle that is marked solved stays marked solved" repeats GlobalProgress.01 at `docs/spec/storage.md:11` ("The mark is never removed."). The old GlobalProgress.06 repeated it too, so this isn't new. It could instead say that Reset doesn't change the mark ([GlobalProgress.01](#global-progress)), or be left out.

5. **note**, `tests/unit/app.test.ts:143-145`: in the Reset part of this test, nothing checks that the entry from before Show solution is stored just before `onReset()`. It is there, because the second `onUndo` ended the shown solution and so `onChange(1, 1)` is saved. The test fails if Reset doesn't save, so it does test the rule. Still, one `expect(store.saved.puzzleProgress).toEqual({ "acetic-acid": { bonds: [[1, 2, 1]], undo: [[]] } })` after `onSolve()` would make it match the "And the browser stores" line of the second .07 example.

6. **note**, `docs/spec/storage.md:18`, `docs/spec/storage.md:20`: GlobalProgress.07 now says outright that Reset removes what was saved before Show solution. An Undo back to no Bonds does the same: it ends the shown solution (Help.01), and the save that follows removes the entry (`app.test.ts:139-140`). Both follow from GlobalProgress.05 and Help.01, but only the Reset case is written down. A reader of GlobalProgress.05 ("What it saved before Show solution stays") could take that to hold for Undo. This is fine to keep as it is.

## Outcome

1. Fixed in e10d188: "Reset also removes the Bonds and undo history that the game saved before Show solution."
2. Fixed in e10d188: the first sentence of GlobalProgress.07 links decision 0015. GlobalProgress.05 keeps its link too.
3. Fixed in e10d188: the example starts from a new browser again.
4. Fixed in e10d188: "Reset doesn't remove the solved mark", so it no longer repeats GlobalProgress.01.
5. Fixed in e10d188: the test checks the stored entry before Reset.
6. Kept: an Undo back to no Bonds follows from Help.01 and GlobalProgress.05, as the finding says.
