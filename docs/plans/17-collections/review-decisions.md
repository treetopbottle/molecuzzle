# Review of the decisions of plan 17

Commits reviewed: the plan's commits up to 7688a96. Decision 0039, its notes on 0003 and 0021, and the decisions it touches (0003, 0018, 0021, 0027, 0032, 0033, 0040) and the index, against the code and the spec.

Checked and right: 0039 keeps its why, cost and alternatives, says why and not what, and matches `COLLECTIONS`, `PUZZLES` as its `flatMap`, and the ranges worked out in `src/app.ts` and `src/ui/puzzle-list.ts`. The note on 0021 is right. Bringing back Ethanol, Ethylene and Lactic acid fits 0032. The renumbering of 0040 is noted and the index matches. After's "by what it teaches", the heading ids and `CollectionInfo` in every `View` need no decision of their own. The plan's Design still says what was done.

## Findings

1. **should fix**, docs/decisions.md:524: nothing says why the Collections are in their order, or where a new one goes. The order isn't by the easiest Puzzle, the hardest or the mean difficulty: Building blocks of life comes before Medicine cabinet. Why In the lab comes second is unexplained too.
2. **should fix**, docs/decisions.md:346-347: decision 0027 has no note on 0039, and its reasons are now partly false. Its Why says the difficulty "never falls along the list", but it falls at every Collection boundary and inside Everyday molecules. Its Cost says "The list doesn't show it", but List.03 shows each Collection's range.
3. **should fix**, docs/decisions.md:533 and :538-544: 0039 keeps one number per Puzzle across the list. Its alternatives don't name numbering within each Collection, such as "Sugars 3", which would limit renumbering to one Collection.
4. **should fix**, docs/plans/17-collections/README.md:287: step 4 isn't marked `[DONE]` and doesn't link `review-step-4.md`.
5. **note**, docs/decisions.md:413: the cost of 0033 says Puzzles with no empty Slot "come first in the list". Since 0039 they come first in their Collection, and the tutorial has such Puzzles on purpose.
6. **note**, docs/decisions.md:88: the note on 0003 says "Since [0039] …", while the header asks for "Partly superseded by NNNN" when a later decision changes part of one. 0021's note does use it.
7. **note**, docs/decisions.md:527: "A Collection of about 20" isn't set anywhere else. Today's hold 3 to 11 Puzzles.
8. **note**, docs/plans/17-collections/README.md:80: the user's choice of Ascorbic acid's seed-2 layout is recorded, but its cost isn't: the Board is 6 rows tall for 12 Atoms, and two Bonds cross both empty rows.
9. **note**, docs/plans/17-collections/README.md:56-60: the cap of 25 for Everyday molecules lives only in the plan.
10. **note**, docs/plans/17-collections/README.md:294: step 5 says "Set `Status: Done`", but `docs/workflow/finish-a-plan.md:5` asks for `Done (<date>)`.

## Outcome

1. Fixed in 22ad09a: 0039's cost says the order of the Collections is chosen by hand, with the tutorial first and In the lab second, and that no rule gives the rest. Its alternatives name an order by the hardest or the easiest Puzzle.
2. Fixed in 22ad09a: 0027 has a note on 0039.
3. Fixed in 22ad09a: 0039's cost names one number through all the Collections, and its alternatives name numbers within each Collection.
4. Fixed in 8795543, after the commit this review read: step 4 is `[DONE]` and links its reviews.
5. Fixed in 22ad09a: 0033 has a note on 0039.
6. Fixed in 22ad09a: the note on 0003 says "Partly superseded by 0039 too".
7. Fixed in 22ad09a: the number of Puzzles in a Collection is dropped.
8. Fixed in 22ad09a: the plan names the cost of the 6 rows and the Bonds that cross both empty rows.
9. Fixed in 22ad09a: Puzzle.01 says each Puzzle of Everyday molecules has a difficulty of at most 25, and `puzzles.test.ts` checks it.
10. Fixed in 22ad09a: step 5 says `Done (<date>)`.
