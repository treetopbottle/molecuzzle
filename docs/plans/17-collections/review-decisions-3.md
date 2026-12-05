# Review of the decisions of plan 17, round 3

Commits reviewed: 9bee59f (docs: fix the findings of the second review of the decisions of plan 17) and 9fa5203 (test: the test of the same report uses Kojic acid and has time for two runs), against the Outcome of `review-decisions-2.md` in 7c2c1c2.

Checked and right: all seven outcomes do what they say. On a 390 px phone a 6×3 Board is drawn at full size and a 6×4 one at about 0.77 (`src/ui/board.ts:9`, `:52-54`, `src/ui/style.css`). The alternative on the order of the Collections is true of the spec's tables. Lactic acid's Slot CH₃ 1,1 to OH 2,1 is right. The test of the same report still uses a candidate whose seeds give different layouts, and it takes 4.2 s in the run of the whole file, so the 20 s limit is needed.

## Findings

1. **note**, tests/unit/puzzle/candidates-script.test.ts:189: the test of Aconitic acid and Achilleic acid also runs the script twice. It took 3.3 s against vitest's limit of 5 s, so it may time out too.
2. **note**, docs/spec/puzzle.md:9 and docs/plans/17-collections/README.md:187: in "so that it stays a tutorial", "it" grammatically means the Puzzle, but the Collection is meant.
3. **note**, docs/decisions.md:537: "It keeps out a Molecule … unless another seed gives an easier one" puts the condition after the result.
4. **note**, src/puzzle/puzzles.ts:4: the new text adds a semicolon. CONTRIBUTING.md asks for a full stop.

## Outcome

1. Fixed in b141218: that test has 20 s too.
2. Fixed in b141218: "so that the Collection stays a tutorial", in the spec and the plan.
3. Fixed in b141218: "If no seed gives an easier layout, it keeps out a Molecule that teaches something new."
4. Fixed in b141218: the semicolon is a full stop.
