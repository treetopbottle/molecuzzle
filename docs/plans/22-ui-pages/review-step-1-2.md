# Review of plan 22, step 1, round 2

Commit reviewed, on `ui-redesign`: `053eb8b` fix: Mark a Puzzle solved in the same write that removes its Puzzle Progress

## Findings

No must-fix or should-fix findings. Both findings of round 1 are fixed.

1. **note** `src/app.ts:55`: no committed test covers a Puzzle that opens as solved without a mark, from an entry with the solution's Bonds and an empty `puzzles`. The code handles it correctly. I checked it with a temporary test in my worktree. The gap is older than this commit, but the line that handles the case is new. A small test next to "the entry of a solved Puzzle, as an older build saved it" would cover it.

## Checked and fine

**Finding 1 of round 1, the rule ids.** Both tests now name Page.03 instead of Page.02. What they check didn't change.

**Finding 2 of round 1, the two writes.** Solving now does one `store.update`, which adds the mark and removes the entry.

**The new test fails without the fix.** With the old `src/app.ts` and the new tests, only the new test fails and the other 20 in `app.test.ts` pass. It fails for the right reason: it gets two writes, and the first has no mark and no entry.

**Marking still happens in every case.**
- `update()` did the marking before. It is called only by `keep()` and `open()`, and both save through `withEntry()` first. So no path lost the mark.
- My temporary test opened a solved entry without a mark, both as the first Puzzle at the start and later through `onOpen`. Each time the Puzzle was marked solved, the entry was removed in a single write, and the UI was given the mark.
- `entry(p)` reads the Global Progress from before the marking. That is harmless, as it returns null for a solved Board before it looks at the mark.
- If the Puzzle already has the mark, `markSolved` returns the same Global Progress, so solving again works as before.

**Nothing else changed.** The commit touches only `src/app.ts` and `tests/unit/app.test.ts`. The test helper `start()` now also records the writes, which doesn't affect the other tests. The new comment on `withEntry()` is true.

**The checks at this commit.** The type check and all 829 unit tests pass. I didn't run the end-to-end or screenshot tests, as you asked. My worktree is removed, and the repository has no uncommitted changes.

## Outcome

1. Fixed in 35d6222: a test covers a solved entry of a Puzzle that is not marked solved.
