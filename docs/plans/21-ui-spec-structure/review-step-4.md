# Review of plan 21, step 4 and Stage 1

Commits reviewed:

- Step 4: `c43c89d` "docs: a map of the page in the UI spec, and how the spec is ordered", compared with its parent `b972c37`.
- Stage 1 as a whole: the spec at `c43c89d`, compared with `10eb00b`. The spec changed in `77c81f3`, `2cde8fc`, `b972c37` and `c43c89d`.

## Findings

No must fix.

1. **should fix** `docs/spec/ui.md:7`: The sentence says that the rules in the column Names "say their names", where "their" means the parts. Most of these rules name something inside the part:
   - Panel.05 names only the Elements of the key. The panel has no name.
   - Board.05 names only the counts line, not the status box.
   - Solution.02 names the drawing and its Atoms and Bonds, not the solution view.

   "These are their parts" and "their names" also use "their" for two different things. The plan's Design says it better: "which rules give its screen-reader names". For example: "The table shows the parts of each view. The last column has the rules that say what a screen reader calls the things in that part."

2. **should fix** `docs/spec/ui.md:12`: The map says that Layout is for both views and says "where the parts are". Layout.01 (line 71) only places the Board and the panel, which are on the play view. Where the card of the solution view goes is in Solution.01 (line 290). Only "The page never scrolls sideways" is about both views. A reader who follows the map to find the layout of the solution view doesn't find it, and the Layout section has no link to Solution.01. The map can say "Where the Board and the panel are on a wide and on a narrow screen", and the solution view's row can say that its layout is in Solution.01.

3. **note** `docs/spec/ui.md:11`: The map lists Page and Layout as parts of both views. The page contains the views, so it isn't a part of them, and Layout is a topic. Only the Header is a part that both views share. The descriptions in these rows are right, so this is only about the words "These are their parts" and the value "Both".

4. **note** `docs/spec/narratives.md:7` and `:9`: The tags [List] and [Solution] matched the headings `### List` and `### Solution` of `ui.md` before Stage 1. These headings are now "Puzzles list" and "Solution view". The tags are still right as names of features, but the file doesn't say that they are features. The file already has a TODO to adapt it, so this can wait for that.

5. **note** `docs/spec/ui.md:17`: The code gives the panel more screen-reader names than the spec does. In `src/ui/panel.ts:63-66`, ‹ is "Previous puzzle", › is "Next puzzle", and the group around them is "Puzzle". No rule says this, so the map is right to list only Panel.05. This gap is older than the plan, and the plan adds no rules. It could go in the backlog.

## What was checked

- **Links:** `check-links.sh`, run in a separate worktree, prints no wrong link. It counts 31 rules and 52 links.
- **Text of step 4:** The sorted diff of `ui.md` against the parent shows only the map, its intro sentence and two blank lines. The Design allows both.
- **The map:**
  - Every section of `ui.md` is in it, in the order of the file.
  - Apart from findings 1 to 3, each description fits its rules and `src/ui/`.
  - The Names column misses no rule. The `aria-label`, `aria-labelledby` and `role` attributes in `src/ui/` were compared with the rules. Only the names in finding 5 have no rule.
  - It uses the domain terms Player, Puzzle, Board, Bond and Molecule as the spec does.
- **`docs/spec/README.md`:** The new text is true for all three files. Each feature in `puzzle.md` and `storage.md` has a section with its rules. In `ui.md`, Input.03 is in the section of the panel, as the example says. The text covers what step 4 asks for, and says "part of the page" where the plan says "view and component".
- **Stage 1, reading order:** `ui.md` was read from top to bottom.
  - No "above", "below" or "next" points at text that moved away. "The table below" in Messages.01 is still directly followed by its table. The other uses are about places on the screen.
  - The Header's pointer to its example and the Panel's pointer to Page.01 are right.
  - Apart from the map, no heading or link misleads.
- **Stage 1, text:** The sorted diff against `10eb00b` shows only headings, changed anchors, blank lines and the new text that the Design allows.
- **Other docs:** `docs/architecture.md` and the root `README.md` still describe the spec and the two views correctly. Decision 0044 matches the result.
- **Scope:** Step 4 changes only two files, both in `docs/spec/`. It makes no choice that needs a new decision.
- **Not repeated:** `npm run check` was not run again, as asked. The step has no tests commit, so there were no new tests to see fail. The Markdown was read as source, not rendered. The rules moved in step 3 were not compared one by one, as another reviewer does that.

## Outcome

1. Fixed in 1492495: the text says that the last column has the rules that say what a screen reader calls the things in that section.
2. Fixed in 1492495: the row of Layout is about the Board and the panel. The row of the solution view says that it has its own layout.
3. Fixed in 1492495: the table shows the sections of the file instead of parts. The first three are about the whole page.
4. Kept: the tags are the names of features and are still right. The TODO in `narratives.md` covers the rest.
5. Fixed in 1492495: the names of ‹, › and their group are in the backlog.
