# Review of plan 21, steps 5 to 7

Commits reviewed:

- Step 5: `38109aa` "docs: Board.01 and Board.04 as lists, with a table of the colours"
- Step 6: `917e75e` "docs: Panel.01 as a list"
- Step 7: `e0f64c8` "docs: Input.02 as a table of keys for both views"
- The fixes for the review of step 4: `1492495` "docs: fix the findings of the review of step 4 and Stage 1 of plan 21"

Line numbers are those of `e0f64c8`.

## Findings

No must fix. No fact was lost and no meaning changed in the four rules.

1. **should fix** `docs/spec/ui.md:121` and `:128`: The table of Input.02 has two ways to show that a key has no action, and its intro doesn't explain the difference. The intro says that a key has "–" on a view if no rule gives it an action there. No rule gives Ctrl+Z an action on the solution view, so by that sentence its cell should be "–". But the cell says "Does nothing". The cell is right: the plan asks for it, and the test at `tests/unit/ui/ui.test.ts:262` checks it. The intro has to say what "–" means next to it. For example: "“–” means that the spec doesn't say what the key does on that view."

2. **note** `docs/spec/ui.md:126-127`: "Works as a click on the Slot" doesn't say which Slot. The only hint is in the row of Tab. The code acts on the Slot that has focus (`src/ui/board.ts:77-80`). "Works as a click on the Slot that has focus" would be clear without the other row. The old text didn't name a Slot at all, so this isn't a changed meaning.

3. **note** `docs/spec/ui.md:229`: "Under these" now starts a bullet of its own. "These" are the number and the solved mark, which are in the two bullets before it. In the old paragraph they were in the sentences just before. "Under the number and the solved mark is …" would stand on its own.

4. **note** `docs/spec/ui.md:115-119`, `:227` and `:229`: Placeholders such as `<Element>`, `<place>`, `<n>` and `<Collection>` are plain text, not code. By the Markdown rules they are HTML tags, so a renderer such as GitHub's is expected to hide them. `"Puzzle <n> of <N>"` would then show as "Puzzle of". This comes from the Markdown rules and wasn't checked in a renderer. The notation is older than the plan and is used in all of `ui.md`, so it isn't a fault of these steps. It could go in the backlog.

5. **note** `docs/spec/ui.md:9-19`, commit `1492495`: The plan's Checks say that the number of links may only grow. This commit lowers it from 52 to 47, and step 7 brings it to 49. The lost links are the repeated links to the two views in the first column of the map. All links to rules are still there, so nothing has to change in the spec. The outcome of the review of step 4 doesn't mention it.

## What was checked

- **Board.01, sentence by sentence:**
  - All facts are there. The nine colours in the table are those of the old text, including white for H.
  - They fit `src/ui/theme.ts:51-59` and the tests at `tests/unit/ui/board.test.ts:39` and `:90`.
  - The order of the small balls, their lines and their sizes fit `src/ui/board.ts`.
  - The sentence that links to the table of valences is new. It is only a pointer, and that table has all nine Elements.
- **Board.04:** All facts are there. "The name doesn't say what the Atom needs" moved to before the hydrogens and halogens, and its meaning is the same. The names and the joining with commas and "and" fit `countsOf` in `src/ui/board.ts:21-27`.
- **Panel.01:** All facts are there. The new first line, "The panel shows which Puzzle is open", only introduces the list. The order fits `src/ui/panel.ts:63-69` and `panel-mystery.png`.
- **Input.02:**
  - All keys and actions of the old text are there and fit `src/ui/board.ts:77-80` and `src/ui/ui.ts:63-67`.
  - The column for the solution view adds no new fact. Tab comes from Solution.02 and Escape from Solution.03. Ctrl+Z comes from the example at `ui.md:337-348`, which names Input.02.
- **Examples in step 5:** Board.05 is gone from the examples of `board.png` and `board-glucose.png`. Neither screenshot shows the counts line. The names of the screenshot tests already had only Board.01 and Board.02. Board.05 still has its own example.
- **Markdown:** It was read as source, as no renderer was at hand.
  - The nested bullets have the right indent.
  - Each table has a blank line before and after it, so it ends the list and a new list starts after it. Messages.01 already does the same.
- **Style:** Apart from findings 1 to 3, the rules read better than before and follow the docs style.
- **Fixes in `1492495`:** They solve findings 1, 2, 3 and 5 of the review of step 4, as its Outcome says. Finding 4 was kept, with a reason. The names in the new backlog item fit `src/ui/panel.ts:63-66`.
- **Links:** `check-links.sh`, run in a separate worktree on `e0f64c8`, prints no wrong link. It counts 31 rules and 49 links.
- **Scope:** Steps 5 to 7 change only `docs/spec/ui.md`, and only the rules and examples that the plan names. `1492495` changes only `docs/spec/ui.md` and `docs/plans/README.md`. No choice needs a new decision.
- **Not repeated:** `npm run check` was not run again, as asked. The steps have no tests commits, so there were no new tests to see fail.

## Outcome

1. Fixed in 64d602e: "–" means that the spec doesn't say what the key does on that view.
2. Fixed in 64d602e: the table says "the Slot that has focus".
3. Fixed in 64d602e: the bullet starts with "Under the number and the solved mark".
4. Fixed in 64d602e: it is in the backlog.
5. Kept: the lost links were repeated links to the two views. No link to a rule is lost.
