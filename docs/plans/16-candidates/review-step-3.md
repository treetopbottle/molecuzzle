# Review of step 3 of plan 16: the text of a layout moves

Commit reviewed: cf07771 `refactor: the text of a layout moves into scripts/layout-text.ts`. It adds `scripts/layout-text.ts` and changes `scripts/generate.ts`.

There are no must-fix or should-fix problems, only two notes. All the checks pass, and `scripts/generate.ts` prints exactly the same output, byte for byte, as it did before the commit.

## Checks

- **The Design.** The commit matches it.
  - `drawing(layout): string[]` returns the rows of the drawing with no indent. Each Atom is shown by its label, every point is padded to the width of the longest label, `·` marks a point with no Atom, and each row has `trimEnd`.
  - `fields(layout): string[]` returns the three lines `rows: R, cols: C,`, `atoms: [...]` and `solution: [...]`, with no indent and no comment.
  - `scripts/generate.ts:33-35` puts `  // ` before each drawing row, 2 spaces before each line, and ` // difficulty …` after the `rows` line.
  - The `Layout` type is `Pick<Puzzle, …>` imported through `src/puzzle/api.ts`, which fits decision 0028.
  - The game's interfaces are unchanged.
- **Same output as before.** The old `scripts/generate.ts` (from cf07771^) and the new one gave identical stdout, stderr and exit status on 12 inputs:
  - Halothane: `"CF3-CHBrCl"` with the defaults, and `2000 6 5 7`
  - Acetonitrile: `"CH3-C C#N" 2000 3 3 1`
  - `"CH3-C C=O C-OH" 2000 3 3 1` and `"O:a=O:b" 200 3 3 1`
  - Glycerol (`OH:a-CH2:a …`) with the defaults
  - The 15-Bond caffeine-like Molecule from `tests/unit/puzzle/generate.test.ts:57`, with `200 6 5 1` and `2000 6 5 2`. That gives a 6×5 Grid of 14 Atoms with empty points and labels of different widths.
  - Error cases: no layout (status 2), a spec that can't be read (status 1), no arguments (status 1), and no layout within a 1×1 Grid (status 2).
- **Tests unchanged.** `git diff cf07771^ cf07771 -- tests/` is empty, and `tests/unit/puzzle/generate-script.test.ts` passes.
- **Commands at cf07771** (in a worktree with `node_modules` symlinked):
  - `npm run typecheck`: clean. The tsconfig includes `scripts/`.
  - `npm test`: 22 files, 465 tests, all passed.
  - `npm run build`: `dist/index.html` is 59.1 kB.
- **Skipped:** the e2e and screenshot tests, because this step doesn't change the game.
- **Decisions:** the step is a refactor that follows the Design, so it needs no new decision.
- **Rule ids:** the step has none, so there is no tests commit to check for failing tests.

## Findings

1. **note**, `scripts/layout-text.ts:1`: the header comment says the file is "for scripts/generate.ts and scripts/candidates.ts", but `scripts/candidates.ts` doesn't exist until step 4. This is fine if step 4 lands as planned.
2. **note**, `docs/architecture.md:71` (at cf07771): the list of scripts doesn't mention `scripts/layout-text.ts` yet. Step 4(b) covers `docs/architecture.md`. Step 4's review should check that the line is committed.

## Outcome

1. Kept. Step 4 adds `scripts/candidates.ts` right after this step.
2. Kept for step 4, whose (b) commit adds the line on `scripts/layout-text.ts` to `docs/architecture.md`.
