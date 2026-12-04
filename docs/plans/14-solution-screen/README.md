# 14: Show solution opens a view of its own

Status: Done (2026-12-04)

Asked by the user, not from the backlog. Show solution now puts the solution on the Player's Board, and from then on a built Molecule only counts as `revealed` until the Board is empty again. Instead, Show solution opens a separate solution view, as in "Solution: shown" of `prototypes/ui-redesign.html`. It opens at once, without asking first. It shows the solution and the Molecule's name, formula and fact. The Player's Board stays as it was. "← Back to my board" goes back to it, and the Player can go on from there. If the Player then builds the Molecule, the Puzzle is solved as usual ([decision 0035](../../decisions.md#0035)). The status `revealed` and its rules go away.

The page then has two views, the play view and the solution view. "Screen" stays the word for the Player's device, as in [Layout.01](../../spec/ui.md#layout).

## Scope

Covers:

- Puzzle: Help.01 and Help.02 (rewritten), Bond.10 (no shown solution)
- Storage: GlobalProgress.05 and GlobalProgress.07 (their clauses on a shown solution go)
- UI: Page.01 (two views), Board.01 (grid points), Input.02 (Ctrl+Z and Cmd+Z only on the play view), Input.03 (Show solution opens the solution view), Input.04 (goes: Show solution no longer asks first), Messages.01 (no `revealed`), Panel.02 and Panel.03 (no shown solution), and a new feature Solution with Solution.01 to Solution.06
- The narrative, and a new screenshot `solution.png`

Left out:

- The rest of the redesign in the prototype: the overview of all Puzzles, the app bar with "← All puzzles", the folding "How to play" and the new layout of the panel.
- The prototype's small picture of the Player's Board on the solution view. The solution view says in words that the Board is kept.
- A mark for Puzzles whose solution the Player has seen, such as the prototype's chip "Solution shown". Nothing records that the solution was seen ([decision 0035](../../decisions.md#0035)).
- The browser's back button and the address: the solution view is not an entry in the browser's history ([decision 0035](../../decisions.md#0035)). Escape and "← Back to my board" go back.
- Global Progress: what it stores and its key `molecuzzle-v6` stay the same. Since [decision 0031](../../decisions.md#0031), a shown solution was never saved, so every saved entry still means the same ([decision 0016](../../decisions.md#0016)).

Help stays in `puzzle.md`, although the solution view is in `ui.md`. Help is the rule of the game on what seeing the solution does to solving. Its tests are in `app.test.ts`, as for GlobalProgress.05, because the Glue makes sure that the solution view leaves the game alone.

## Spec changes

Step 1 makes these changes to the spec, in the words below. Rules that are not named stay as they are.

### puzzle.md

- Bond.10 becomes: "Done (Bond.10): While the Puzzle Progress is solved, changes don't change Bonds. Reset still works. Solving removes the undo history."
- Help.01 becomes: "Show solution (Help.01): Show solution shows the solution of the Puzzle in a view of its own ([Solution.01](ui.md#solution)). It changes nothing in the Puzzle Progress. Its Bonds, its undo history and its status stay as they were ([decision 0035](../decisions.md#0035))."
- Help.02 becomes: "Afterwards (Help.02): After the Player has seen the solution, building the Molecule solves the Puzzle as usual ([Check.04](#check))."
- The example of Help.01 and Help.02 becomes:

  ```
  Given Puzzle 8, Serine, with a Bond NH₂ 1,1 to CH 2,1
  When the solution is shown
  Then the Puzzle Progress still has only that Bond, the same undo history, and the status open
  When the Player builds Serine
  Then the status is solved
  ```

### storage.md

- GlobalProgress.05 loses its second paragraph, on a shown solution. Its example "a shown solution isn't saved" becomes:

  ```
  Given Puzzle 2, Acetic acid, with a Bond CH₃ 2,1 to C 2,2
  When the Player shows the solution and goes back to the Board
  Then the browser still stores {"puzzles":{},"current":"acetic-acid","puzzleProgress":{"acetic-acid":{"bonds":[[1,2,1]],"undo":[[]]}}}
  ```

  Its title becomes "showing the solution saves nothing new".
- GlobalProgress.07 loses the sentence "Reset also removes the Bonds and undo history that the game saved before Show solution ([Help.01](puzzle.md#help))." and the example "Reset removes what was saved before Show solution".

### ui.md

- Page.01's first sentence and list become:

  "The page has a header with "Molecuzzle" and "Solved <k> of <N>", where N is the number of Puzzles ([Puzzle.01](puzzle.md#puzzle)). Below the header is one of two views:
  - the play view, with the Board, a box below the Board with the status line and then the counts line ([Board.05](#board)), and the panel
  - the solution view ([Solution.01](#solution))"

  The text on the order of the panel stays.
- Board.01 gets two sentences before "An empty Slot is drawn as a dotted line.": "Each Grid point has a small dot. An Atom's ball covers its dot."
- Input.02's last sentence becomes: "On the play view, Ctrl+Z and Cmd+Z work as Undo."
- Input.03's last item becomes: "Show solution, which opens the solution view ([Help.01](puzzle.md#help))"
- Input.04, the question "Show the solution?", goes. Its id isn't used again. Input.05, the question of Reset, stays.
- Messages.01: the reference to Help goes. "The texts of solved and revealed are green." becomes "The text of solved is green." The row `revealed` goes from the table.
- Panel.02 and Panel.03: "is solved or shows the solution" becomes "is solved".
- A new section after Panel, `## Solution`, with one feature `### Solution`:
  - View (Solution.01): The solution view has, in order:
    - the heading "The solution of Puzzle <n>"
    - the drawing of the solution ([Solution.02](#solution))
    - a card with "Puzzle <n> · Difficulty <d>", the Molecule's name, its formula with subscripts, its fact, the line "Your board is kept as you left it." and the buttons "← Back to my board" and "Next puzzle →"

    The last Puzzle doesn't have "Next puzzle →". If the screen is wider than 820 px, the card is right of the drawing. Otherwise, the card is below the drawing. The page never scrolls sideways ([Layout.01](#layout)).
  - Drawing (Solution.02): The drawing of the solution has the Atoms and their hydrogens as on the Board ([Board.01](#board)), and the Bonds of the solution. It has no dots on the Grid points and no empty Slots. Nothing on it can be clicked, hovered or reached with Tab. It doesn't pulse. A screen reader says "Solution, <rows> by <cols>" for the drawing. It says each Atom as on the Board ([Board.04](#board)). It says each Bond as "<symbol> <place> to <symbol> <place>: <single, double or triple> bond".
  - Back (Solution.03): "← Back to my board" and Escape show the play view again. The Board, the status line, the counts and the panel are as before Show solution ([Help.01](puzzle.md#help)). The Board doesn't pulse again. Focus goes to Show solution.
  - Next (Solution.04): "Next puzzle →" opens the next Puzzle on the play view, where it was left ([Page.02](#page)). Focus goes to Show solution.
  - Focus (Solution.05): When the solution view opens, the page scrolls to the top and focus goes to "← Back to my board".
  - Reload (Solution.06): The solution view isn't saved. After a reload the page shows the play view ([Page.02](#page)). The solution view has no entry in the browser's history. So the browser's Back leaves the page, as it does on the play view.

  With these examples:
  - (Solution.01, Solution.02) the screenshot `solution.png`: the solution view of Puzzle 8, Serine, at 1280×800.
  - (Solution.01, Solution.03, Solution.05, Input.02):

    ```
    Given Puzzle 8, Serine, with a Bond NH₂ 1,1 to CH 2,1
    When the Player clicks Show solution
    Then the heading is "The solution of Puzzle 8", the card shows "Puzzle 8 · Difficulty 12", "Serine" and C₃H₇NO₃
    And focus is on "← Back to my board"
    When the Player presses Ctrl+Z
    Then nothing changes
    When the Player presses Escape
    Then the Board has only the Bond NH₂ 1,1 to CH 2,1, Undo is enabled, and focus is on Show solution
    ```

  - (Solution.02): Glycine's solution leaves the Slot OH 1,1 to NH₂ 1,2 empty.

    ```
    Given Puzzle 3, Glycine
    When the Player shows the solution
    Then the drawing is "Solution, 3 by 2", with the Bonds "O 1,1 to C 2,1: single bond",
      "N 1,2 to C 2,2: single bond", "C 2,1 to C 2,2: single bond" and "C 2,1 to O 3,1: double bond"
    And it has nothing for O 1,1 to N 1,2, and nothing on it can be reached with Tab
    ```

  - (Solution.04, Solution.06):

    ```
    Given Puzzle 1, Acetonitrile, with the solution view open
    When the Player reloads the page
    Then Puzzle 1 shows on the play view
    When the Player shows the solution again and clicks "Next puzzle →"
    Then Puzzle 2 shows on the play view
    Given Puzzle 30, Prostaglandin E2
    When the Player shows the solution
    Then there is no "Next puzzle →"
    ```

### narratives.md

The sentence on Show solution becomes: "Noor gets stuck, uses Show solution and reads it [Solution]. Back on the board, Noor finds the extra bond on the OH and builds Serine, which marks it solved [Help]."

## Design

Interfaces that change:

- `puzzle/api.ts` and `puzzle/game.ts`: `Game` loses `showSolution()` and `revealed`, and `Status` loses `{ kind: "revealed" }`. `done()` is true only when solved. `commit`, `undo` and `reset` no longer track whether the solution was shown. `createGame` keeps its arguments. A game made with the solution's Bonds, `createGame(puzzle, { bonds: puzzle.solution })`, is solved. The solution view draws it.
- `ui/api.ts`: `Handlers.onSolve` is renamed `onShowSolution`. It comes as soon as the Player clicks Show solution, without a question. Only `onReset` still comes after the Player confirms, so `UiOptions.confirm` stays. `Ui` gets `showSolution(model: BoardModel): void`, which opens the solution view with the drawing of that model. It takes the Puzzle's name, formula, fact, number and difficulty from the last `View` that `render` was given. `Status` loses `revealed`. `BoardModel` stays as it is.
- `app.ts`: `onShowSolution` calls `ui.showSolution(createGame(puzzle, { bonds: puzzle.solution }))` and changes nothing else. `keep()` saves always, without the check on `game.revealed`.
- `ui/board.ts`: `createBoard(svg, game, options)` takes either `{ onChange }`, for the Player's Board as now, or `{ solution: true }`. With `solution: true`:
  - it draws no grid points and nothing for an empty Slot
  - a Slot with a Bond is a `<g class="bond" role="img">`, named as in Solution.02, with its lines and no `.hit` rect, so the `.edge` styles of the cursor and hover don't apply
  - it adds no listeners and no `tabindex`
  - the svg is named "Solution, <rows> by <cols>" and never gets the class `pulse`
- `ui/solution.ts`, new: `renderSolution(title, card, view)` fills the solution view from a `View`. It sets the text of `title`, the heading, and fills `card` with "Puzzle <n> · Difficulty <d>", the name, the formula, the fact, the line and the two buttons. "Next puzzle →" carries `data-open`, as in the panel, and is left out on the last Puzzle. "← Back to my board" has the id `btnBack`. It uses `formulaNodes` from `panel.ts`.
- `ui/index.html`: the current `<main>` gets `id="play"`. After it comes `<main id="solution" hidden>` with `<h2 id="solutionTitle">`, `<div class="stage"><svg id="solutionBoard"></svg></div>` and `<section id="solutionCard" class="card">`.
- `ui/ui.ts`:
  - `showSolution` hides `#play`, shows `#solution`, draws the drawing with `createBoard(..., { solution: true })` and calls `renderSolution`. It removes the class `pulse` from `#board`, so the Board doesn't pulse again when `#play` shows. The Board's own record that it was solved stays, so it doesn't add `pulse` back. Then it scrolls to the top and focuses `#btnBack` without scrolling.
  - A click on Show solution calls `onShowSolution` at once.
  - Back hides `#solution`, shows `#play` and focuses `#btnSolve`.
  - `open()` always shows `#play`. If `#solution` was showing, it focuses `#btnSolve`, so "Next puzzle →" lands on the play view with focus there.
  - The keydown handler does Escape only while `#solution` shows, and Ctrl+Z and Cmd+Z only while it doesn't.
  - A click on a `data-open` button in `#solution` goes to `onOpen`, as in `#info`.
- `ui/messages.ts`: no `revealed` text. `ui.ts`'s `STATUS_CLASS` loses `revealed`.
- `ui/style.css`:
  - `[hidden] { display: none !important; }`, because the `display: grid` of a view would beat the `hidden` attribute.
  - `#play` keeps the grid that `main` has now. `#solution` is a grid of the drawing and a card of 360 px, one column at 820 px or less. Its heading spans both columns.
  - `.card` has the panel's look.
  - It uses only the theme's CSS variables ([decision 0030](../../decisions.md#0030)), so `theme.ts` doesn't change.
- `docs/architecture.md`: `solution.ts` in the UI's diagram and text, and the board's two modes.

Not changed: Storage's code, its schema and its key, `prototypes/`, `scripts/`.

## Steps

Each step also changes the tests that its change breaks, so `npm run check` passes after it. A screenshot is remade in the step that changes it.

1. **The spec, the narrative and decision 0015.** `[DONE]` ([review](review-step-1.md)) No rule ids. Make the changes of [Spec changes](#spec-changes) in `docs/spec/puzzle.md`, `storage.md`, `ui.md` and `narratives.md`. The screenshot `solution.png` follows in step 3. Decision 0015's status line says that since [0035](../../decisions.md#0035) there is no shown solution to keep.
2. **The solution view in the UI.** `[DONE]` ([review](review-step-2.md)) Solution.01, Solution.02, Solution.03, Solution.05, Board.01, Input.02.
   - (a) Tests:
     - `tests/unit/ui/board.test.ts`: the drawing of Glycine's solution (Solution.02): its name, no grid points, nothing for O 1,1 to N 1,2, no `tabindex`, no `.hit`, the Bonds' names, and no `pulse` although the model is solved. The Player's Board has a grid point for each point of the Grid (Board.01).
     - New `tests/unit/ui/solution.test.ts`: the heading, the card in order, the line and the buttons of Serine, all inside the card, and no "Next puzzle →" on Puzzle 30 (Solution.01).
     - `tests/unit/ui/ui.test.ts`: `showSolution` hides `#play` and shows `#solution`, scrolls to the top and focuses "← Back to my board" (Solution.05). Ctrl+Z doesn't call `onUndo` while it shows (Input.02). Escape and "← Back to my board" go back, with focus on Show solution and no `pulse` on a Board that was solved (Solution.03). `open` shows `#play`. The handler is renamed there to `onShowSolution`.
     - `tests/unit/app.test.ts`: its fake `Ui` gets `showSolution`, and `onSolve` is renamed at `:98`, `:122`, `:138` and `:144`. These tests don't change otherwise in this step.
     - End-to-end: the locators of `.stage` become `#play .stage`, in `layout.spec.ts:6`, `phone.spec.ts:48` and `screenshots.spec.ts:25` and `:31`. The second `.stage` would make them fail in Playwright's strict mode.
   - (b) Implementation: `ui/api.ts`, `board.ts`, `solution.ts`, `ui.ts`, `index.html` and `style.css` as in the Design. `app.ts` only renames its handler and still calls `game.showSolution()`, so the built page doesn't change yet.
3. **Show solution opens the solution view, without asking.** `[DONE]` ([review](review-step-3.md)) Help.01, Help.02, Input.03, Input.05, Page.01, Solution.01, Solution.04, Solution.06, GlobalProgress.05, GlobalProgress.07, the narrative.
   - (a) Tests:
     - `tests/unit/app.test.ts`: `onShowSolution` gives `ui.showSolution` a model whose `order` is the solution. It leaves the game's Bonds, undo history, status and Global Progress as they were (Help.01). After it, building Serine marks it solved (Help.02). Reset and Undo are kept as before (GlobalProgress.05, GlobalProgress.07). The tests at `:90`, `:118` and `:135` are rewritten for this.
     - `tests/unit/ui/ui.test.ts:80`: a click on Show solution calls `onShowSolution` at once and asks nothing (Input.03). No test keeps the id Input.04. The test at `:90` of the default `confirm` uses Reset instead (Input.05).
     - End-to-end, `check.spec.ts` (`:54` to `:99`): Show solution opens the solution view at once, with no dialog (Input.03), the Serine example of Solution.01 and Solution.03, and Help.01 and Help.02 on the built page. The play view and the solution view never show at once (Page.01).
     - `global-progress.spec.ts:58`: showing the solution stores nothing new (GlobalProgress.05), and a reload shows the play view (Solution.06). The Acetonitrile example of Solution.04 goes in `check.spec.ts`.
     - `layout.spec.ts`: on a wide screen the card is right of the drawing, on a narrow one below it (Solution.01). `phone.spec.ts`: no sideways scrolling on the solution view.
     - `narrative.spec.ts` as the narrative now reads, and `screenshots.spec.ts` for `solution.png`.
     - The end-to-end tests no longer accept a dialog before Show solution: `check.spec.ts:61`, `:92` and `:101`, `global-progress.spec.ts:62` and `narrative.spec.ts:47`. The dialogs of Reset stay.
   - (b) Implementation: `app.ts`, and the click on Show solution in `ui.ts`, as in the Design. Make `solution.png` and look at it against Solution.01 and Solution.02. Check that the other screenshots don't change. After this step the game never sets `revealed`.
4. **`revealed` goes.** `[DONE]` ([review](review-step-4.md)) Bond.10, Messages.01, Panel.02, Panel.03.
   - (a) Tests:
     - `tests/unit/puzzle/game.test.ts`: the tests that call `showSolution` or read `revealed` (`:29`, `:57`, `:103`, `:241`, `:261`, `:372` to `:445`) become: Bond.10 on a solved Puzzle Progress, and Bond.11 and Puzzle.01 from `createGame(p, { bonds: p.solution })`. The rest go, as Help.01 and Help.02 are tested in `app.test.ts`.
     - `tests/unit/puzzle/puzzles.test.ts:85`: the solution that the solver finds is the order of `createGame(p, { bonds: p.solution })`.
     - `tests/unit/ui/messages.test.ts:15` (no `revealed`, Messages.01) and `tests/unit/ui/ui.test.ts:174` to `:195` (Panel.02 and Panel.03 without a shown solution). `tests/unit/draw.test.ts:10` makes the solution with `createGame`.
     - `check.spec.ts:54`: the status line is green when solved (Messages.01). Step 3 already did this, as the test would fail after it.
     - The other tests of Panel.02 and Panel.03 stay, as their rules only lose a case.
   - (b) Implementation: `puzzle/api.ts`, `game.ts`, `ui/messages.ts`, `ui/ui.ts`, `ui/api.ts` and `app.ts`'s `keep()` as in the Design.
5. **Finish.** `[DONE]` ([review](review-decisions.md)) No rule ids. `docs/architecture.md` as in the Design. `Status: Done` in the plan and the table.
