# Review of the decisions of plan 14

## What was reviewed

- **The decisions in `docs/decisions.md` on `main` at f0016b6:**
  - 0035, in full.
  - The decisions it touches or supersedes: 0004 (:91-100), 0015 (:201-210) and 0031 (:378-387).
  - 0008 (:140), 0016 (:215) and 0017 (:230), where they speak of Show solution or the stored key.
- **What I checked them against:**
  - The code: `src/app.ts`, `src/ui/ui.ts`, `board.ts`, `solution.ts`, `index.html`, `style.css` and `tests/unit/puzzle/puzzles.test.ts`.
  - The spec: Help in `docs/spec/puzzle.md:345-357`, GlobalProgress.05 and GlobalProgress.07 in `storage.md`, and Page.01, Input and Solution in `ui.md`.
  - The plan and its five reviews.
- **Commit 37ead83** (step 5): `docs/architecture.md`, checked against `src/`.
- **Commit f0016b6:** the new backlog item in `docs/plans/README.md`.

`npm run typecheck` passes on `main`. `npm test` passes: 19 files, 321 tests. I didn't run the end-to-end or screenshot tests, because no code changed since the review of step 4.

**Where the decisions match the code and the spec:**
- **Nothing records that the solution was seen:** `app.ts:29` stores nothing.
- **Show solution doesn't ask first:** `ui.ts:62`.
- **The view isn't in the browser's history:** no `pushState` or `popstate` in `src/`.
- **0008's "the one Show solution shows":** still true. `puzzles.test.ts:84` checks `createGame(p, { bonds: p.solution }).order` against the solver, and the Glue draws that same game.
- **0016's key history and 0017's Why:** still right. The key stays `molecuzzle-v6`, and no entry changes its meaning.

**The choices you asked about:**
- **The drawing as a second game made by the Glue:** no decision needed. The UI can't work out the Slots itself, because of 0011 and 0028. `createGame` is the Puzzle's only way to turn Bonds into a `BoardModel`. `architecture.md:27` records it.
- **Escape:** obvious, and in the spec (Solution.03). No decision needed.
- **Leaving the view out of the browser's history:** 0035 covers it, but see findings 1 and 2.
- **Keeping `molecuzzle-v6`:** follows from 0016, but see note 6.

## Findings

1. **should fix**: `docs/decisions.md:427` and `docs/spec/ui.md:233-236`. Only decision 0035 and the plan (`docs/plans/14-solution-screen/README.md:23`) say that the solution view isn't in the browser's history.
   - The spec doesn't say what the browser's Back does on the solution view. Solution.03 names only "← Back to my board" and Escape.
   - The review's Decisions check says a decision gives the why, and the spec gives the what.
   - Add the behaviour to the spec. For example, in Solution.03 or Solution.06: "The solution view has no entry in the browser's history, so the browser's Back leaves the page."
   - 0035 can then point to that rule.

2. **should fix**: `docs/decisions.md:429`, `:434` and `:440`. The reasons on the browser's history don't quite hold.
   - **The Alternative (`:440`):** "That needs an address for the view." But an entry in the history needs no new address. `history.pushState` with the same URL, or a hash such as `#solution`, adds one. A hash also works when the built file opens from disk ([0006](#0006)). The real cost of that alternative is different:
     - Back, Escape and "Next puzzle →" all have to keep the history in step, for example with `history.back()`.
     - After a reload on the view, an extra entry stays, and Back then seems to do nothing.
   - **The Why (`:429`):** it says the same thing about addresses ("the page has no addresses yet").
   - **The Cost (`:434`):** it says "On a phone, the back gesture …". But the browser's Back button on a computer also leaves the game.
   - Fix the Why, the Cost and the Alternative so they give the real trade-off.

3. **should fix**: `docs/decisions.md:381`. Decision 0031 is marked "Superseded by [0035]", but part of it still holds.
   - **What 0035 replaced:** the rule that nothing is saved while the solution counts as shown.
   - **What still holds:** Global Progress has no field `revealed`. The key `molecuzzle-v6` comes from dropping that field. The cost that older builds drop entries without `revealed` is still true.
   - **Who relies on it:** 0016's status line (`:215`) and the plan (`docs/plans/14-solution-screen/README.md:24`) both give 0031 as the reason for v6. They also say that a shown solution was never saved.
   - By the rule at `docs/decisions.md:5`, this should be "Partly superseded by [0035](#0035)". It should say what goes (the rule on saving while the solution shows) and what stays (no `revealed` field, the key v6).

4. **should fix**: `docs/decisions.md:427` and `:436`. "Nothing records that the solution was seen" has no matching alternative.
   - **The plan relies on it:** the plan's Left out (`docs/plans/14-solution-screen/README.md:22`) points to 0035 for leaving out a mark such as the prototype's chip "Solution shown".
   - **0035 doesn't weigh it:** no alternative is a lasting mark that the solution was seen, with its cost. Before, 0004's Alternatives weighed a "Solution seen" mark, but 0004 is now fully superseded.
   - **The first alternative is unclear:** "Keep the mark of [0004]" means the status `revealed` until Reset. But 0004 itself had no mark, and it rejected a "Solution seen" mark. So a reader can take "the mark of 0004" to be the mark that 0004 turned down.
   - Name the status `revealed` in that alternative. Add the lasting mark as an alternative of its own. 0004's reasons fit it: one more thing to show and store, and a mark that stays on a Puzzle the Player solved later.

5. **should fix**: `docs/decisions.md:430-434`. The Cost leaves out the main cost of a separate view.
   - The Player can't see the solution and their own Board at the same time. To "fix their Board from it" (the Why, `:429`), the Player switches back and forth and remembers the solution between the two views.
   - Before, the solution was on the Board, and Undo brought the Player's work back.
   - The plan left out the prototype's small picture of the Player's Board, and that is now in the backlog (f0016b6). So this is a real cost of this choice.

6. **note**: `docs/decisions.md:427-440`. 0035 says nothing about Global Progress or its key.
   - The plan says why the key stays `molecuzzle-v6` (`docs/plans/14-solution-screen/README.md:24`): a shown solution was never saved, so every entry still means the same ([0016](#0016)).
   - That reason goes with the plan unless a decision keeps it. 0017's Why (`:230`, "The key stays ([0016](#0016))") is a precedent.
   - One sentence in 0035 would do. This follows from 0016, so it doesn't need a decision of its own.

7. **note**: `docs/spec/puzzle.md:345-348` and `docs/spec/README.md:11`. Help stays in `puzzle.md`, but no code in the Puzzle component carries it out.
   - The Glue is the only place that makes sure of it: `app.ts:29` doesn't touch the game. Its tests are in `tests/unit/app.test.ts:107-137`.
   - That bends [0011](#0011) (one spec file per component, and the Glue "has no spec"). It also contradicts `docs/spec/README.md:11` ("`app.ts` … has no features of its own").
   - Only the plan gives the reason (`docs/plans/14-solution-screen/README.md:26`). Finish-a-plan asks to move choices that outlive the plan.
   - A status sentence on 0011, or a sentence in 0035, would keep it. GlobalProgress.05 already sets the pattern of a rule that is tested in `app.test.ts`.

8. **note**: `docs/decisions.md:429`. The Why says "a stuck Player can look at the answer without losing their own work". But under 0031 the work wasn't lost either:
   - Undo brought it back.
   - A reload showed the Board as it was before Show solution.

   The Alternative at `:437` says this correctly ("It replaces the Player's work until they Undo"). Say what is gained: the Player's Board isn't replaced, and nothing has to be undone.

9. **note**: `docs/decisions.md:429` and `:431`. Two sentences have two commas, and CONTRIBUTING allows one:
   - "Show solution needs no question, because it no longer changes the Board, and going back takes one click."
   - "Before, a Reset or a reload after Show solution allowed that too ([0031](#0031)), so little is lost."

10. **note**: `docs/architecture.md:33` and `:45` (37ead83). Two small gaps against the code:
    - **The play view:** "The play view has the Board and the panel" leaves out the box with the status line and the counts. That box is in `#play` (`src/ui/index.html:18-21`) and in Page.01.
    - **The diagram label:** `solution.ts` is "the card of the solution view". But it also sets the heading (`src/ui/solution.ts:86`), as the text at `:33` says.

    Everything else in the commit matches the code:
    - Line 27 is right about the second game. `app.ts:29` makes it, it is solved, and the open game doesn't change.
    - The two modes of `board.ts`:
      - The drawing has no Grid points, nothing for an empty Slot, no listeners and no `tabindex` (`board.ts:46-55`).
      - The Player's Board gives its clicks and keys to `onChange`.
    - The arrow `solution --> panel` is the import of `formulaNodes`.

11. **note**: `docs/plans/README.md:46` (f0016b6). The backlog item is right and complete against the plan's Left out (`docs/plans/14-solution-screen/README.md:19-20`). The rest of the Left out is covered elsewhere: decision 0035 covers the mark and the browser's history, and the key needs nothing.
    - The overview of all Puzzles, with "← All puzzles", would add a third view. Then the browser's Back matters more, and 0035 says "no addresses yet".
    - The item could point to [0035](../decisions.md#0035), so that whoever picks it up looks at that choice again.

12. **note**: `docs/plans/14-solution-screen/README.md:192`. Step 5 has no `[DONE]` and no link to its review, and the plan is still "Active".
    - Keeping it Active is right by finish-a-plan, which sets Done only after this review and the checkpoint.
    - But the text of step 5 ("`Status: Done` in the plan and the table") reads as if step 5 sets Done itself. When the plan is closed, mark step 5 done and link this review.

## Outcome

1. Fixed in 36b3c29: Solution.06 says that the solution view has no entry in the browser's history, so Back leaves the page. An end-to-end test checks that `history.length` stays the same. 0035 points to Solution.06.
2. Fixed in 36b3c29: 0035's Why, Cost and Alternative give the real trade-off: an entry must be kept in step by every way back, and one left after a reload makes Back seem to do nothing. The Cost names the browser's Back on any screen.
3. Fixed in 36b3c29: 0031 is partly superseded. Its status line says what goes and what stays.
4. Fixed in 36b3c29: the first alternative names the status `revealed`, and a lasting mark is an alternative of its own.
5. Fixed in 36b3c29: the Cost says that the Player can't see the solution and their Board at once.
6. Fixed in 36b3c29: 0035 says that Global Progress and its key stay, and why.
7. Fixed in 36b3c29: 0035 says why Help stays in the Puzzle's spec while the Glue carries it out and `app.test.ts` tests it.
8. Fixed in 36b3c29: the Why says that the Board stays as it is, with nothing to undo.
9. Fixed in 36b3c29: both sentences are split.
10. Fixed in 36b3c29: the play view names the box with the status line and the counts, and the label of `solution.ts` names the heading.
11. Fixed in 36b3c29: the backlog item points to 0035.
12. Fixed: step 5 is marked done with a link to this review, and the plan is Done.
