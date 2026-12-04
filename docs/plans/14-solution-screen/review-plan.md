# Review of plan 14: Show solution opens a screen of its own

Commit reviewed: `fa32787` (docs: plan 14, Show solution opens a screen of its own (decision 0035)). It adds `docs/plans/14-solution-screen/README.md`, decision 0035 and the "Superseded by 0035" marks on 0004 and 0031 in `docs/decisions.md`, and the row in `docs/plans/README.md`.

The examples' facts match `src/puzzle/puzzles.ts`:
- Serine is Puzzle 8, C₃H₇NO₃, difficulty 12, and NH₂ 1,1 to CH 2,1 is a Bond of its solution.
- Acetic acid is 3 by 2, and its three Bond names are right.
- Puzzle 30 is Prostaglandin E2, the last Puzzle.
- Puzzle 1 is Acetonitrile.

The test line references in the plan are right, except for the ones missing below.

## Findings

1. **should fix**: `docs/plans/14-solution-screen/README.md:122`. The Design puts a second `.stage` in `index.html` in step 2. Several e2e tests find `.stage` with a strict Playwright locator: `tests/e2e/layout.spec.ts:6`, `tests/e2e/phone.spec.ts:48` (both through `box()`, which calls `boundingBox()`) and `tests/e2e/screenshots.spec.ts:25` and `:31`. Two matches in the DOM is a strict-mode error, even if one is hidden. So `npm run check` fails after step 2, and step 2 doesn't name these tests. Either don't reuse the class `.stage` on the solution screen, or scope these locators (for example `#play .stage`) and list them in step 2.

2. **should fix**: `docs/plans/14-solution-screen/README.md:136-137` and `:140-142`. These tests break but are not named in the step that breaks them:
   - Step 2 adds `showSolution` to `Ui` and renames `onSolve`. The fake `Ui` in `tests/unit/app.test.ts:35-39` then lacks `showSolution`, so tsc fails. The calls to `ui.handlers.onSolve()` at `tests/unit/app.test.ts:98`, `:122`, `:138` and `:144` fail tsc and throw at runtime. Step 2 names only `ui.test.ts` for the rename. Step 3 rewrites these tests, but step 2 has to touch `app.test.ts` already.
   - Step 3 removes `Game.showSolution`, which `tests/unit/puzzle/puzzles.test.ts:85` calls (the test that a Puzzle's one solution is the one it shows, decision 0008). No step mentions this test.

3. **should fix**: `docs/plans/14-solution-screen/README.md:122,123,125`. The design hides the screens with the `hidden` attribute, but the author CSS beats it. `src/ui/style.css:12` gives `main` `display: grid`, and the Design keeps a grid on `#play` and gives one to `#solution`. Any author `display` rule beats the browser's `[hidden] { display: none }`. So `<main id="solution" hidden>` stays visible, and so does `#play` when it should be hidden. Unit tests in happy-dom only read the attribute, so they would pass. The built page, the screenshots and every `getByRole("button", { name: "Next puzzle →" })` in e2e would break, because there are then two visible buttons with that name. The Design should say how hidden screens stay hidden, for example `[hidden] { display: none }` or `#play:not([hidden])`.

4. **should fix**: `docs/plans/14-solution-screen/README.md:66,123`. After "← Back to my board", a Board that was just solved pulses again.
   - `src/ui/board.ts:96-101` keeps the class `pulse` on the svg while the Puzzle is solved.
   - `src/ui/style.css:64` runs the animation on `.pulse`.
   - A CSS animation starts again when its element goes from `display: none` back to shown. So hiding `#play` and showing it again replays the pulse.

   This goes against Solution.03 ("as before Show solution") and the intent of Board.03. The Design should remove `pulse` when `#play` is hidden or shown again, and a test should check that.

5. **should fix**: `docs/plans/14-solution-screen/README.md:86-94,136`. The Solution.02 example, and the board test in step 2, use Acetic acid to show "no empty Slots". But Acetic acid has exactly 3 Slots and its solution fills all of them: difficulty 3 = 3 + 2 × 0. So the example and the test can't tell a solution Board without empty Slots from one with them. Use a Puzzle whose solution leaves Slots empty, such as Glycine (1 empty Slot) or Serine.

6. **should fix**: `docs/plans/14-solution-screen/README.md:21` and `docs/decisions.md:423-431`. The solution screen is not an entry in the browser's history, and this choice has no decision. On a phone the back gesture is the usual way to leave such a screen, and here it leaves the game. Decision 0035 should give the why, the cost and the alternatives for this, or a separate decision should.

7. **should fix**: `docs/plans/14-solution-screen/README.md:50,57,64`. The spec now uses "screen" for two things. Layout.01 is "Screens (Layout.01): If the screen is wider than 820 px". Solution.01 repeats "If the screen is wider than 820 px" in the same sentence group as "the solution screen" and "the Board's screen". Pick one word for the page's two views, or say "the window" for the width.

8. **should fix**: `docs/plans/14-solution-screen/README.md:138-143`. Some rule ids in step 3 have no test named after them, and part of Solution.01 has no test:
   - Page.01 now has rules of its own: two screens, and the page opens on the Board's screen. No test is named Page.01.
   - Input.03's changed item has no test.
   - Panel.02 has no test.
   - Solution.01's layout rule (card right of the Board above 820 px, below it otherwise) is covered only by `solution.png` at 1280 px. `phone.spec.ts` checks only that the page doesn't scroll sideways. A layout test like `layout.spec.ts` for the solution screen would cover the narrow case.

9. **should fix**: `docs/plans/14-solution-screen/README.md:138-144`. Step 3 is large: 14 rule ids, `game.ts`, `app.ts`, `messages.ts`, `ui.ts` and `api.ts`, about ten test files and a new screenshot. It splits cleanly into two steps:
   - Step 3: `app.ts` calls `ui.showSolution` and the e2e tests for Help.*, Solution.*, Input.04 and GlobalProgress.05/07 and the narrative change. `revealed` is then never set.
   - Step 4: remove `revealed`, `showSolution` and the status text, with `game.test.ts`, `messages.test.ts`, `draw.test.ts` and `puzzles.test.ts`, and Bond.10 and Messages.01.

10. **note**: `docs/plans/14-solution-screen/README.md:65`. Solution.02 calls the drawing "the Board of the solution". But `docs/spec/ui.md:68` defines the Board as "the drawing of the open Puzzle with its Puzzle Progress". Also, "It has no grid points" says what is left out, but Board.01 (`docs/spec/ui.md:72`) never says that the Board draws grid points. Either change the Board's definition and add grid points to Board.01, or give the solution's drawing its own name.

11. **note**: `docs/plans/14-solution-screen/README.md:31-33,141`. Help.01 now describes a UI screen ("on a screen of its own"), and the Puzzle component has no code for it. Its tests move to `app.test.ts`. That fits decision 0011's one spec file per component poorly, since `docs/spec/README.md` says `app.ts` "has no features of its own". There is a precedent: GlobalProgress.05 is also tested in `app.test.ts`. Still, consider moving Help into the new Solution section of `ui.md`, or say why it stays in `puzzle.md`.

12. **note**: `docs/plans/14-solution-screen/README.md:57-63,121-122`. It isn't clear where the line "Your board is kept as you left it." and the two buttons go:
   - Solution.01 lists them after the card, but doesn't say whether they are inside it. In the prototype they are inside the card.
   - The Design's `renderSolution(section, view)` fills "the heading, the card, the line … and the two buttons".
   - But `index.html` gets a fixed `<h2>` and a `<section id="solutionCard">`, so it is unclear which element `section` is, and where the line and the buttons go.

13. **note**: `docs/plans/14-solution-screen/README.md:67,123`. Two focus and scroll gaps:
   - "Next puzzle →" on the solution screen hides the button that has focus, and no rule says where focus goes, so it falls back to the body. Solution.03 and Solution.05 set focus, but Solution.04 doesn't.
   - On a phone, the page may be scrolled down to Show solution when the screen opens. Focusing "← Back to my board" then shows the buttons, but maybe not the heading or the Board. The Design could scroll to the top when the screen opens.

14. **note**: `docs/plans/14-solution-screen/README.md:120`. If the solution's Board keeps the `.edge` group and its `.hit` rect, `src/ui/style.css:50-55` still gives it the pointer cursor and the hover colours. That makes Bonds look clickable, against Solution.02. The Design should say that the solution's Board has no `.hit` rects and no `.edge` hover style.

15. **note**: `docs/decisions.md:204`. Decision 0015 is still "Partly superseded by 0031: … nothing is kept while it is shown", and its Why talks about keeping whether the solution is shown. Now that 0031 is superseded, 0015 could also point to 0035.

16. **note**: `docs/plans/14-solution-screen/README.md:50,51,68,69`. Some rules are said twice:
   - Page.01's "The page opens on the Board's screen" repeats Solution.06.
   - Input.02's "On the Board's screen, Ctrl+Z …" and Solution.05's "Ctrl+Z and Cmd+Z do nothing" say the same thing from two sides.

   CONTRIBUTING asks to leave out what isn't needed.

17. **note**: style, per CONTRIBUTING.
   - `docs/plans/14-solution-screen/README.md:50`: the planned Page.01 sentence "The Board's screen has the Board, with a box below it …, and the panel." has two commas and two ideas. The current bulleted list was clearer.
   - `docs/decisions.md:431`: the first alternative has a colon and two commas.
   - `docs/plans/14-solution-screen/README.md:111`: the new narrative sentence could tag the new feature, `[Solution]`, next to `[Help]`.

18. **note**: `docs/plans/14-solution-screen/README.md:5`. The plan doesn't cover a backlog item, which the review's Plan check asks for. It says that the user asked for it, which is fine.

Decision 0035 otherwise has its why, cost and alternatives, matches the planned spec, and its cost is accurate: since 0031, a reload or Reset after Show solution already let the Player copy the solution and have it marked solved. Keeping the key `molecuzzle-v6` holds under 0016 and 0017, because the stored format and the meaning of each entry don't change.

I didn't run `npm run check`: a plan review doesn't need it, and the breakages above come from reading the tests.

## Outcome

1. Fixed in 26be05c: step 2 changes the `.stage` locators to `#play .stage` and names the four tests.
2. Fixed in 26be05c: step 2 names `app.test.ts` (the fake `Ui` and the renamed handler), and step 4 names `puzzles.test.ts:85`.
3. Fixed in 26be05c: `style.css` gets `[hidden] { display: none !important; }`.
4. Fixed in 26be05c: `showSolution` removes `pulse` from the Board, Solution.03 says the Board doesn't pulse again, and step 2 tests it.
5. Fixed in 26be05c: the Solution.02 example and the board test use Glycine, whose solution leaves O 1,1 to N 1,2 empty.
6. Fixed in 26be05c: decision 0035 gives the why, the cost and an alternative for leaving the view out of the browser's history.
7. Fixed in 26be05c: the page has two views, the play view and the solution view. "Screen" stays the word for the device.
8. Fixed in 26be05c: step 3 names tests for Page.01, Input.03 and the layout of Solution.01 at both widths. Panel.02 and Panel.03 keep their tests, as their rules only lose a case (step 4).
9. Fixed in 26be05c: step 3 is split into step 3 (the Glue opens the view) and step 4 (`revealed` goes).
10. Fixed in 26be05c: it is "the drawing of the solution", and Board.01 gets a sentence on grid points.
11. Kept: Help is the rule of the game on what seeing the solution does to solving, so it stays in `puzzle.md`. The plan's Scope now says why, with GlobalProgress.05 as the precedent for tests in `app.test.ts`.
12. Fixed in 26be05c: the line and the buttons are inside the card. `renderSolution(title, card, view)` fills the heading and the card.
13. Fixed in 26be05c: Solution.04 puts focus on Show solution, and Solution.05 scrolls the page to the top.
14. Fixed in 26be05c: the drawing's Bonds are `.bond` groups with no `.hit` rect, so the `.edge` styles don't apply.
15. Fixed in 26be05c: step 1 points 0015's status line to 0035.
16. Fixed in 26be05c: Page.01 no longer says which view opens, and Solution.05 no longer repeats Ctrl+Z, which is in Input.02.
17. Fixed in 26be05c: Page.01 is a list again, 0035's alternatives are bullets of short sentences, and the narrative tags `[Solution]`.
18. Kept: the plan says that the user asked for it.
