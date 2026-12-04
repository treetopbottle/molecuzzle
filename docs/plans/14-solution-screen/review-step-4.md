# Review of step 4 of plan 14

Commits reviewed:
- cb3133c fix: comments wrapped and split, a test title that says where Show solution goes, and the Serine test independent of the order of its solution (review of step 3 of plan 14)
- 97ffd22 test: no status revealed, and a solved game comes from the Bonds of the solution instead of Show solution (plan 14, step 4)
- 61af57a refactor: the game has no status revealed and no Show solution of its own, and every change is kept (plan 14, step 4)

Checks at 61af57a:
- `npm run typecheck` passes.
- `npm test` passes: 19 files, 321 tests.
- `CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e` passes: 46 tests.
- `npm run test:screenshots` passes with podman 6.2.1: 11 tests. The working tree stayed clean, so no screenshot changed.

Tests commit, in a separate `git worktree` of 97ffd22 under the scratchpad, with the main `node_modules` symlinked in. I have removed the worktree since, and `git worktree list` shows only the main one.
- `tsc` fails with one error: `tests/unit/ui/messages.test.ts(18,3): error TS2578: Unused '@ts-expect-error' directive.`
- `vitest` has 1 failing test and 320 passing. The failing test is "Messages.01 there is no status revealed, so no text for it", with `expected 'Here is Serine. Reset and build it yo…' to be undefined`.
- The author said this would happen. The other rewritten tests pass at the tests commit, because they check behaviour that already held (note 4).

Fixes in cb3133c, checked against the Outcome in `docs/plans/14-solution-screen/review-step-3.md`:
- Finding 2: the plan's step 4 now says that step 3 already did `check.spec.ts:54`.
- Finding 3: the title at `tests/unit/app.test.ts:91` now says that Show solution goes to the UI.
- Finding 5: the comment at `src/ui/api.ts:53-56` is wrapped again at about 80 characters.
- Finding 6: `tests/e2e/check.spec.ts:167` filters out `[0, 2, …]`, which is NH₂ 1,1 to CH 2,1 (Serine's atoms 0 and 2). It no longer depends on the order of the solution.
- Finding 7: `src/ui/board.ts:3-4` is now two sentences.

## Findings

No must fix and no should fix.

1. **note**: `tests/unit/ui/messages.test.ts:17-19`: the new Messages.01 test checks two things, and neither is a strong guard.
   - **The type check covers only the Puzzle's `Status`.** The `@ts-expect-error` fails on the `status` helper at `:6`, which is typed with `Status` from `src/puzzle/api.ts`. `Status` in `src/ui/api.ts:10` could keep `"revealed"` and tsc would still pass, because a wider UI type still accepts the Puzzle's status in `app.ts`. No test pins down that the UI's `Status` lost `revealed`.
   - **The run-time half tests a detail of the code, not the spec.** It expects `statusText` to fall off its `switch` and return `undefined`, although its signature says it returns `string`. If someone adds a `default:` branch, the test fails and the spec is unchanged.

   The test does fail at the tests commit, as the step intends. It could stay as it is, or keep only the type-level check.

2. **note**: `src/ui/ui.ts:13`: `STATUS_CLASS` is typed `Partial<Record<string, string>>`. That is why tsc could not have caught a leftover `revealed: "good"` in this step, or a misspelt key. With `Partial<Record<Status["kind"], string>>`, tsc would check the keys against the UI's `Status`. The type was there before this step.

3. **note**: These places outside `docs/plans/` still name `revealed` or a Show solution on the game. All of them are intended:
   - `tests/unit/storage/global-progress.test.ts:39` has `"revealed":false` inside an old `molecuzzle-v5` entry, to test that the old key isn't read (GlobalProgress.03).
   - `tests/unit/storage/global-progress.test.ts:97` has `"ammonia":"revealed"` as an unknown value that counts as empty (GlobalProgress.03).
   - `tests/unit/ui/messages.test.ts:17-19` is the test of note 1.
   - In `docs/decisions.md`, the superseded decisions 0004 (`:92-96`), 0015 (`:204-208`, whose status line says that since 0035 there is no shown solution to keep) and 0031 (`:379-387`) name them. So does 0035 (`:429`, `:436`), when it explains what it replaces.
   - Decision 0008 (`docs/decisions.md:140`) says the solver test checks "that it is the one Show solution shows". That still holds, because the solution view draws `createGame(p, { bonds: p.solution })`, and `tests/unit/puzzle/puzzles.test.ts:84` checks its `order` against the solver.
   - `prototypes/` still has `revealed` throughout, but it is outside the spec and out of scope.

   No code in `src/`, no spec file in `docs/spec/` (the schemas too), no file in `scripts/` and no README says `revealed`, "Here is <name>. Reset and build it yourself…" or "Show the solution?". The places in `src/` that still say `showSolution` are the UI's `Ui.showSolution` and the Glue's `onShowSolution`, as the Design says.

4. **note**: The tests commit rewrote these tests, and they already pass at 97ffd22. Each one now makes a solved game with `createGame(p, { bonds: p.solution })` or `build(game)` instead of `showSolution()`, so it no longer depends on the code that step 4 removes:
   - `tests/unit/puzzle/game.test.ts:20`, `:93`, `:230` (Bond.10) and `:251` (Bond.11)
   - `tests/unit/puzzle/puzzles.test.ts:84`
   - `tests/unit/draw.test.ts:8`
   - `tests/unit/ui/ui.test.ts:170` and `:181`

   This is right for a step that removes behaviour nobody can reach any more. Mention it so nobody expects them to fail.

5. **note**: `docs/architecture.md` is step 5's job. It says nothing about `revealed`, Show solution or `showSolution`. It doesn't have `solution.ts` yet, in the UI's text (`:28-33`) or in its diagram (`:35-55`). It also doesn't say that the Board has two modes, the Player's Board and the drawing of the solution. Those are the two changes the Design asks for there.

Everything else matches the plan's Design and the spec rules of step 4:
- `Game` lost `showSolution()` and `revealed`, and `Status` lost `{ kind: "revealed" }` (`src/puzzle/api.ts`). `done()` is true only when the status is solved (`src/puzzle/game.ts:68`).
- `commit`, `undo` and `reset` no longer track whether the solution was shown, and `createGame` keeps its arguments. The doc comments of `createGame` and `saved()` lost their sentences about a shown solution.
- `ui/api.ts`'s `Status` lost `revealed`. `messages.ts` has no `revealed` text, and `STATUS_CLASS` lost `revealed`.
- `app.ts`'s `keep()` saves always, and its comment says so.
- Bond.10 is tested on a solved Puzzle Progress, both when it is built (`game.test.ts:218`) and when it starts solved (`:230`). That test also covers what the solution view relies on: a game made from the solution's Bonds is solved and can't be changed.
- Bond.11 and Puzzle.01 now use `createGame(p, { bonds: p.solution })`. Help.01 and Help.02 are tested only in `tests/unit/app.test.ts`, as the plan says.
- The Messages.01 example and its table match `statusText`. The status line is green only for solved, and `check.spec.ts` checks that.
- Panel.02 and Panel.03 lost only their case of a shown solution, so their other tests stay. The removed ui test was tagged List.02 too. List.02 is still covered by `tests/unit/ui/ui.test.ts:191`, `tests/e2e/check.spec.ts:25` and `:72`, and `tests/e2e/puzzle.spec.ts:49`.
- The implementation commit changes only the six `src/` files that step 4 names. Storage's code, `scripts/` and `prototypes/` are unchanged. The step needs no new decision, because decision 0035 already covers removing `revealed`.
- The commit types fit. `test:` only touches tests. `refactor:` removes behaviour that step 3 had already made unreachable, so the built page doesn't change.

## Outcome

1. Fixed in 0dfe567: the test checks only types. It has one `@ts-expect-error` on the game's `Status` and one on the `Status` that `statusText` takes, which is the UI's.
2. Fixed in 0dfe567: `STATUS_CLASS` is a `Partial<Record<Status["kind"], string>>`.
3. Kept: each place is intended, as the note says.
4. Kept: these tests no longer depend on the removed code, and pass for that reason.
5. Kept: step 5 changes `docs/architecture.md`.
