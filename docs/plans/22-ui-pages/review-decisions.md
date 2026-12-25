# Review of plan 22: decisions, step 10 and the last fixes

Commits reviewed, on `ui-redesign`:

- `ffc2f93` test: A low screen, a very narrow screen, and the place of the key
- `34fa398` fix: The Board stays large enough on a low screen, and a long name fits a narrow one
- `df3179a` docs: The architecture of the four pages, and the UI spec is no longer being rewritten
- Decisions 0044 and 0045, and their notes on older decisions, as they are at `df3179a`

There is no must-fix finding. Line numbers are those at `df3179a`. Four commits for step 9 (`f001648` to `915deeb`) came in during the review. I didn't look at them.

## Findings

1. **should fix** `docs/decisions.md:578` (0041) and `:345` (0027): this plan made parts of both untrue, and neither has a note about it.
   - 0041 gives as a reason that the Puzzles list is at the bottom of the panel, below the rules and the actions. The list and the rules are now on pages of their own. The reason still holds in a new form: the headings of the Collections are on another page.
   - 0041's cost says that the line on what is new pushes the rules, the actions and the list down. It now pushes the Board and its buttons down.
   - 0027 says that the difficulty is under "Puzzle <n> of <N>" in the panel. That text is gone, as the number is in the menu (Panel.01).
   - Other decisions have a "Since ..." note for such changes. One line on each would do.

2. **should fix** `docs/decisions.md`, after 0045: no decision covers the design of the menu.
   - A button that turns into a way back, only when the Player came from the Puzzle page, isn't an obvious choice (Menu.02). The same goes for the fixed spots and the menu at the bottom of a phone (Menu.03, Layout.01).
   - Decision 0045 covers only the history side, with Menu.04. The spec says what the menu does, but the cost and the alternatives are written nowhere. One cost is that the menu always takes room on a phone. One alternative is a separate back button.

3. **should fix** `docs/architecture.md:70-87`: the UI diagram misses two imports.
   - `ui.ts:9` and `menu.ts:5` both import the type `Page` from `pages.ts`.
   - Line 13 says that the diagrams leave out types taken from `api.ts`. These come from `pages.ts`, so that exception doesn't cover them.
   - Either add `uijs --> pages` and `menu --> pages`, or import `Page` from `api.ts`, which already exports it.

4. **note** `src/puzzle/api.ts:22`, `src/puzzle/difficulty.ts:3` and `docs/spec/schemas/puzzle.schema.json:13`: they still say "the panel shows". The spec and the architecture now call this the title part of the Puzzle page. `panel.ts` keeps its name, so its own comments are less confusing.

5. **note** `docs/plans/README.md`, the three backlog items on "the Puzzles list": they describe the old page.
   - "Clicking the open Puzzle in the Puzzles list opens it again" looks out of date. The click now goes from the overview to the Puzzle page, and leaving that page already stops the pulse (`ui.ts`, `open`).
   - In "The Puzzles list keeps focus", the click now moves focus to the heading of the Puzzle page. The buttons are still rebuilt, but only while the overview shows.
   - The plan left these items out of its scope on purpose. They need new words or can go.

6. **note** `docs/decisions.md:433` (0035): the text still links to Solution.06 and says that the view is not in the history. The note at its top corrects both, so this is fine as history.

## Checked and fine

- **Decision 0044:** it has the why, the cost and the alternatives. It matches `entry`, `withEntry` and `resume` in `app.ts`, and also Puzzle.03, Page.03, GlobalProgress.06 and GlobalProgress.07. The notes on 0015 and 0017 are right.
- **Decision 0045:** it has all three parts too. It matches `pages.ts`, the `Navigation` in `browser.ts`, Page.01, Page.04 and Menu.04. The note on 0035 is right.
- **Architecture:** apart from finding 3, every arrow in the UI diagram is a real import and no other import is missing. The text on the Glue, `Navigation`, `boardOf`, the four pages and the three modes of `board.ts` matches the code.
- **Names of old parts:** I searched `README.md`, `docs/spec/` and `src/` for "side panel", "Puzzles list", "Show solution", Solution.05 and Solution.06, and found none. "View" in `src/ui/` is the type `View`, not an old part of the page. The note that `ui.md` is being rewritten is gone.
- **The two CSS fixes work:** both new phone tests fail at `ffc2f93`. The low-screen test fails there, and Puzzle 40 is 323 px wide on a 320 px screen. Both pass at `df3179a`.
- **The smaller fixes:** `dvh` and the safe-area insets are gone from `style.css`. The comment on the wide limit is now true according to the step 5 measurements. The unit test now checks that the key comes last in the fourth rule. I read that test and didn't run it.
- **Layout.03 at 390×844 still holds.** I measured the Board, the buttons and the status box together. There is 788 px above the menu:

  | Puzzle | Solved | Unsolved, with the longest status text |
  |---|---|---|
  | 24 | 719 px | 741.5 px |
  | 83 and 100 | 557 px | 580 px |

  The new minimum of 380 px has no effect there, as the limit at that size is 559 px.

## How I ran it

- `phone.spec.ts` and `layout.spec.ts` pass at `df3179a`, all 24 tests. I didn't run the other suites or the screenshot tests, as asked, and I didn't look at the screenshots.
- I worked in my own worktree outside the repository, with a temporary test for the measurements. Both are gone.

## Outcome

1. Fixed in 96102dd.
2. Fixed in 96102dd: decision 0046.
3. Fixed in 96102dd: the diagram has both arrows.
4. Fixed in 96102dd.
5. Kept: the user decides on the backlog. They are asked about these three items.
6. Kept: the notes at the top of 0035 correct it.
