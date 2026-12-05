# Review of the decisions of plan 17, round 2

Commits reviewed: 22ad09a (docs: fix the findings of the review of the decisions of plan 17), against the Outcome of `review-decisions.md` in 192c712.

Checked and right: outcomes 2 to 7, 9 and 10 do what they say, and outcome 4 is in 8795543. The notes on 0003, 0027 and 0033 use the right form. 0039's "Building blocks of life comes before Medicine cabinet, though its hardest Puzzle is harder" is true, and so is the "Sugars 3" alternative. The new test checks the new rule of Puzzle.01. The places of Ascorbic acid's two Bonds across the empty rows match `puzzles.ts`. The new sentences keep to one comma.

## Findings

1. **should fix**, docs/plans/17-collections/README.md:80: "The cost is a Board of 6 rows for 12 Atoms, which is taller on a phone" isn't a cost against seed 1, which is 6×3 and also has 6 rows. Seed 2 is one column wider. On a 390 px phone 6×3 shows at full size and 6×4 is scaled down by about a quarter. The real cost is 24 Grid points for 12 Atoms, two empty rows, and smaller Atoms and targets on a phone.
2. **should fix**, docs/decisions.md:546: the reason against ordering the Collections by their hardest or easiest Puzzle is "today's order would change, and with it most of the numbers". No Player has seen these numbers, and 0039 renumbers the Puzzles anyway. A true reason: by the easiest Puzzle, Kitchen and fruit goes last and three Collections tie at 11. By the hardest, In the lab goes before the tutorial.
3. **note**, docs/decisions.md:539: "So a new Puzzle renumbers the Puzzles of every later Collection" mostly repeats line 533. The new idea, that the numbers run through all the Collections, could join line 533.
4. **note**, docs/spec/puzzle.md:9: in "Each of them has a difficulty of at most 25", "them" can be read as the Puzzles that teach what a new one needs.
5. **note**, docs/decisions.md:524-551: no decision says why the cap is 25 or what it costs.
6. **note**, docs/plans/17-collections/README.md:187 and src/puzzle/puzzles.ts:1-6: neither has the new cap, though the plan quotes Puzzle.01 and says the top comment of `puzzles.ts` gives its rules.
7. **note**, docs/plans/17-collections/README.md:80: Lactic acid's "CH₃ 0,0 to OH 1,0" counts from 0, while the places of Ascorbic acid count from 1, as `docs/spec/README.md:48` says.

## Outcome

1. Fixed in 9bee59f: the cost is a Grid of 24 points for 12 Atoms with two empty rows, and Atoms drawn about a quarter smaller on a phone.
2. Fixed in 9bee59f: the alternative's reason is that by the easiest Puzzle, Kitchen and fruit goes last and three Collections tie, and by the hardest, In the lab goes before the tutorial.
3. Fixed in 9bee59f: the two bullets are one.
4. Fixed in 9bee59f: "Every Puzzle of Everyday molecules has a difficulty of at most 25".
5. Fixed in 9bee59f: 0039's Why says why there is a cap, and its Cost says the number is a judgement and what it keeps out.
6. Fixed in 9bee59f: the plan's Design and the top comment of `puzzles.ts` have the cap.
7. Fixed in 9bee59f: Lactic acid's Slot is CH₃ 1,1 to OH 2,1.

While checking these fixes, the test of the same report took 4.9 to 5.2 s alone, against vitest's limit of 5 s. Fixed in 9fa5203: it uses Kojic acid and has 20 s, as it runs the script twice.
