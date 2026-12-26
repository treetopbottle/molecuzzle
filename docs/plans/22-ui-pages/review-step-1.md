# Review of plan 22, step 1: Solved Puzzles

Commits reviewed, on `ui-redesign`:

- `1ed1583` test: Solved Puzzles open with their solution, and stay empty after a Reset
- `3f8d425` feat: Solved Puzzles open with their solution, and stay empty after a Reset

## Findings

No must-fix findings. The behaviour matches the spec and decision 0044.

1. **should fix** `tests/unit/app.test.ts:163` and `:259`: two tests name the wrong rule. "GlobalProgress.05, Page.02 showing the solution saves nothing new, and the Puzzle opens again as it was" and "Page.02, GlobalProgress.05 opening a Puzzle goes on where it was left…" check that a Puzzle opens with its saved Puzzle Progress. That is now Page.03. Page.02 is now about which page an address opens. The tests commit moved this id in the solved-Puzzle tests, but not in these two. As a result, no unit test named Page.03 covers its first sentence, an unsolved Puzzle that opens with its saved Puzzle Progress. The expected results are right and only the names need to change.

2. **note** `src/app.ts:59` (`keep`) and `:86-87` (`update`): solving a Puzzle for the first time writes to the store twice. The first write removes the entry. The second write, in `update()`, adds the solved mark. Between them, the stored Global Progress has neither. The same happens in `open()` for a solved entry without a mark. Both writes run in the same task, so only a crash exactly between them loses the solve. Before this commit the first write still held the solved Bonds, so that crash lost nothing. GlobalProgress.06 describes marking and removing together. Doing both in one `store.update` would remove the gap. I found no wrong end state from the order.

## Checked and fine

**The tests at the tests commit.** I ran them in my own worktree, which is now removed.
- 6 unit tests in `app.test.ts` and 3 end-to-end tests in `global-progress.spec.ts` fail.
- They fail for the right reasons: the solved entry is still stored, the entry with no Bonds is missing after Reset or Undo, or the Board is empty instead of showing the solution.
- For the end-to-end tests I ran only `global-progress.spec.ts` at this commit.

**The checks at the feat commit.** The type check passes, and so do all 828 unit tests and all 51 end-to-end tests. I did not run the screenshot tests again.

**The tests catch mistakes.** I broke `app.ts` in five ways in the worktree, and each one made at least one unit test fail:
- `resume()` without `wasReset`
- `wasReset` that ignores the undo history
- `resume()` without the check for the solved mark
- `entry()` without the null for a solved Board
- `entry()` that always saves an entry with no Bonds

**Edge cases, by reading the code:**
- **Solving again:** the entry is removed and the mark stays.
- **A solved entry without a mark:** it opens as solved, gets the mark, and the entry is removed.
- **Invalid entries:** `!resumed.saved() && !wasReset` is true only for no entry or an entry that `createGame` rejects. A valid entry with Bonds or undo history never gives a null `saved()`. An entry that doesn't fit the schema is dropped by Storage, so the Puzzle opens with its solution.
- **An invalid entry of a Puzzle that isn't marked solved:** it still opens with no Bonds, and the entry is removed.
- **Entries of the current release:** a solved entry opens as solved and is removed when its Puzzle opens. A Puzzle that was solved and reset before this change has no entry, so it opens with its solution. Decision 0044 lists that as a cost.
- **Undo on a solved Board:** it does nothing.
- **Undo back to no Bonds on a Puzzle marked solved:** it saves the entry with no Bonds.
- **Reset on a Puzzle marked solved:** it saves that same entry. Reset on an empty Board does nothing, and the entry is already there.

**Rule ids.** Puzzle.03, Page.03, GlobalProgress.01 and GlobalProgress.05–07 each have a test, and the expected stored values match the examples in `storage.md`. Finding 1 is about names only.

**Scope.** The code changes only `src/app.ts` and one comment in `src/storage/api.ts`. No interface, schema or storage key changed, as the plan's Design says. Decision 0044 covers the choices.

**Comments.** The changed comments are true. The comments on `saved()` and `createGame` in `src/puzzle/` still hold, as those functions didn't change.

## Outcome

1. Fixed in 053eb8b: the two tests now name Page.03.
2. Fixed in 053eb8b: the solved mark is saved in the same write that removes the entry. A new test checks that solving writes once.
