# Review of the implementation of plan 14, round 2

Commits reviewed: 59c2a9b and 3c9d2d3, the fixes of findings 1 and 5 of [review-implementation.md](review-implementation.md). `npm run check` passes at 3e1306f: typecheck, build, 321 unit tests, 46 end-to-end tests and 11 screenshot tests. With `"solution"` removed from the listener loop at `src/ui/ui.ts:51`, the Solution.04 test fails at 59c2a9b and passes at 59c2a9b^. 3c9d2d3 changes no behaviour: `View.done` was always a status of solved, which the panel and `change()` now read. No `done` is left in `src/`, `tests/`, `docs/architecture.md` or `docs/spec/`, and no decision is needed for removing a member that repeated `status()`.

## Findings

1. **note**: `docs/plans/14-solution-screen/README.md:134` still says "`done()` is true only when solved". Plans stay as history (`docs/plans/README.md:3`), and Outcome 5 of review-implementation.md records the removal, so the Design needs no update. `docs/architecture.md` never named `done()`.
2. **note**: The `button()` helper at `tests/unit/ui/ui.test.ts:39` still returns the first button with that text, hidden or not, the trap behind finding 1. 59c2a9b took the narrower fix. The only other click of "Next puzzle →" (`tests/unit/ui/ui.test.ts:187`) means the panel's button, which is shown there, so nothing is wrong today. But a later test on the solution view could fall into the same trap.

No must-fix or should-fix findings.

## Outcome

1. Kept: plans stay as history, and Outcome 5 of review-implementation.md records the removal.
2. Kept: no test is wrong today, and the comment at `tests/unit/ui/ui.test.ts:277` says why the card's button is found by its own selector.
