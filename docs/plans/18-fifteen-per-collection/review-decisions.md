# Review of the decisions at the end of plan 18

Commits reviewed: `docs/decisions.md` at `5d5403c`, with plan 18, the spec and the code.

## Findings

No must fix.

1. **should fix** `docs/decisions.md:542` [0039](../../decisions.md#0039) says that Building blocks of life comes before Medicine cabinet, though its hardest Puzzle is harder. That is now false: 52 against 55. It also says that no measure gives the order of the Collections. By the hardest Puzzle the order is now 24, 32, 52, 52, 55, 57 and 69, which matches. The note on 0039 covers neither.
2. **should fix** `docs/decisions.md:549` The reasons in 0039 against ordering by the easiest or the hardest Puzzle no longer hold. [0042](../../decisions.md#0042) doesn't weigh that order again.
3. **should fix** `README.md:5`, `:22` How large a Collection should be is only in the plan. It binds later batches and has no decision.
4. **note** `docs/decisions.md:513` [0038](../../decisions.md#0038) says that with 100 Puzzles the limit for look-alikes may have to grow. There are now 101, and nobody measured again.
5. **note** `docs/decisions.md:255` [0019](../../decisions.md#0019) says that nine Puzzles use all of the 6 by 5 Grid. There are now 16.
6. **note** `docs/plans/README.md:34` Molecules such as Cytosine and Testosterone got no layout with seeds 1 to 3. Only the plan folder records this.

## Checked and found right

- 0042's numbers, its place in the index and its match with the spec and the code.
- The return of three removed Puzzles is consistent with [0032](../../decisions.md#0032) and [0033](../../decisions.md#0033).
- Decisions 0015, 0021, 0027, 0037, 0040 and 0041 aren't made wrong by this plan.
- The spec shows the new count and order. The backlog item on more Puzzles is gone.

## Outcome

The fixes are in 737a17b.

1. Fixed. The note on 0039 says both.
2. Fixed. 0042 weighs the order by the hardest Puzzle.
3. Fixed. [Decision 0043](../../decisions.md#0043) records the size.
4. Fixed. The backlog has an item.
5. Fixed. The sentence is dated to plan 09.
6. Fixed. The backlog has an item.
