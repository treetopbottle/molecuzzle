# Review of steps 3 and 4 of plan 17, round 2

Commits reviewed: f24a692 (style: .collection reuses the colour and size of .legend, and List.03 links Puzzle.11 where it names the Collections) and 56604ce (test: fix the findings of the review of step 4 of plan 17).

Checked: at 56604ce, in a separate worktree, `CHROMIUM_PATH=/usr/bin/chromium npm run check` passes 541 unit, 47 end-to-end and 13 screenshot tests, so `.legend, .collection` gives the same pixels. The later `.collection` rule keeps the weight and margin. List.03 links Puzzle.11 after "Each Collection". The After bullet still matches `afterIn` in every case, and the new example lines are right. The trimming test guards the trim, as " Medicine cabinet " untrimmed would stop the script.

## Findings

1. **should fix**, scripts/candidates.ts:10: the comment is still wrapped unevenly. Line 10 is 134 characters and line 11 is 27, while the lines around them are about 72 to 81. Outcome 5 of review-step-4.md says it is wrapped evenly, which isn't true.
2. **should fix**, docs/spec/puzzle.md:362: "So Halothane is first in Medicine cabinet" starts with "So". The examples in `docs/spec/` use Given, When, Then and And, as in "And so they are look-alikes" (puzzle.md:347).
3. **note**, docs/spec/puzzle.md:222: "If the candidate would go before all of them" refers to the Collection's Puzzles, two sentences back. "Before all the Puzzles of that Collection" would be clearer.
4. **note**, docs/spec/puzzle.md:222: in "That order is chosen by hand", it isn't clear which order "that" means. "The order of Everyday molecules is chosen by hand" would be specific.

## Outcome

1. Fixed in adc4943: the lines of the comment are 74 to 79 characters, and the last is short.
2. Fixed in adc4943: "And so Halothane is first in Medicine cabinet".
3. Fixed in adc4943: "before all the Puzzles of that Collection".
4. Fixed in adc4943: "The order of Everyday molecules is chosen by hand."
