# 14: Show solution opens a screen of its own

Status: Draft

Asked by the user, not from the backlog. Show solution now puts the solution on the Player's Board, and from then on a built Molecule only counts as `revealed` until the Board is empty again. Instead, Show solution opens a separate solution screen, as in "Solution: shown" of `prototypes/ui-redesign.html`. It shows the solution and the Molecule's name, formula and fact. The Player's Board stays as it was. "← Back to my board" goes back to it, and the Player can go on from there. If the Player then builds the Molecule, the Puzzle is solved as usual ([decision 0035](../../decisions.md#0035)). The status `revealed` and its rules go away.

## Scope

Covers:

- Puzzle: Help.01 and Help.02 (rewritten), Bond.10 (no shown solution)
- Storage: GlobalProgress.05 and GlobalProgress.07 (their clauses on a shown solution go)
- UI: Page.01 (two screens), Input.02 (Ctrl+Z and Cmd+Z only on the Board's screen), Input.03 and Input.04 (Show solution opens the solution screen), Messages.01 (no `revealed`), Panel.02 and Panel.03 (no shown solution), and a new feature Solution with Solution.01 to Solution.06
- The narrative, and a new screenshot `solution.png`

Left out:

- The rest of the redesign in the prototype: the overview of all Puzzles, the app bar with "← All puzzles", the folding "How to play" and the new layout of the panel.
- The prototype's small picture of the Player's Board on the solution screen. The solution screen says in words that the Board is kept.
- A mark for Puzzles whose solution the Player has seen, such as the prototype's chip "Solution shown". Nothing records that the solution was seen ([decision 0035](../../decisions.md#0035)).
- The browser's back button and the address: the solution screen is not a page of its own in the browser's history. Escape and "← Back to my board" go back.
- Global Progress: what it stores and its key `molecuzzle-v6` stay the same. Since [decision 0031](../../decisions.md#0031), a shown solution was never saved, so every saved entry still means the same ([decision 0016](../../decisions.md#0016)).

## Spec changes

Step 1 makes these changes to the spec, in the words below. Rules that are not named stay as they are.

### puzzle.md

- Bond.10 becomes: "Done (Bond.10): While the Puzzle Progress is solved, changes don't change Bonds. Reset still works. Solving removes the undo history."
- Help.01 becomes: "Show solution (Help.01): Show solution shows the solution of the Puzzle on a screen of its own ([Solution.01](ui.md#solution)). It changes nothing in the Puzzle Progress: its Bonds, its undo history and its status stay as they were ([decision 0035](../decisions.md#0035))."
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

- GlobalProgress.05 loses its second paragraph, on a shown solution, and the example "a shown solution isn't saved".
- GlobalProgress.07 loses the sentence "Reset also removes the Bonds and undo history that the game saved before Show solution ([Help.01](puzzle.md#help))." and the example "Reset removes what was saved before Show solution".

### ui.md

- Page.01's first sentence and list become: "The page has a header with "Molecuzzle" and "Solved <k> of <N>", where N is the number of Puzzles ([Puzzle.01](puzzle.md#puzzle)). Below the header is one of two screens. The Board's screen has the Board, with a box below it that has the status line and then the counts line ([Board.05](#board)), and the panel. The solution screen shows the solution ([Solution.01](#solution)). The page opens on the Board's screen." The order of the panel stays.
- Input.02's last sentence becomes: "On the Board's screen, Ctrl+Z and Cmd+Z work as Undo."
- Input.03's last item becomes: "Show solution, which opens the solution screen ([Help.01](puzzle.md#help))"
- Input.04 becomes: "Confirm (Input.04): Show solution asks "Show the solution?". The solution screen opens only after OK."
- Messages.01: the reference to Help goes. "The texts of solved and revealed are green." becomes "The text of solved is green." The row `revealed` goes from the table.
- Panel.02 and Panel.03: "is solved or shows the solution" becomes "is solved".
- A new section after Panel, `## Solution`, with one feature `### Solution`:
  - Screen (Solution.01): The solution screen has, in order:
    - the heading "The solution of Puzzle <n>"
    - the Board of the solution ([Solution.02](#solution))
    - a card with "Puzzle <n> · Difficulty <d>", the Molecule's name, its formula with subscripts and its fact
    - the line "Your board is kept as you left it."
    - "← Back to my board" and "Next puzzle →". The last Puzzle doesn't have "Next puzzle →".

    If the screen is wider than 820 px, the card is right of the Board. Otherwise, the card is below the Board. The page never scrolls sideways ([Layout.01](#layout)).
  - Drawing (Solution.02): The Board of the solution has the Atoms and their hydrogens as in [Board.01](#board), and the Bonds of the solution. It has no grid points and no empty Slots. Nothing on it can be clicked or reached with Tab. It doesn't pulse. A screen reader says "Solution, <rows> by <cols>" for the Board. It says each Atom as on the Board ([Board.04](#board)) and each Bond as "<symbol> <place> to <symbol> <place>: <single, double or triple> bond".
  - Back (Solution.03): "← Back to my board" and Escape show the Board's screen again. The Board, the status line, the counts and the panel are as before Show solution ([Help.01](puzzle.md#help)). Focus goes to Show solution.
  - Next (Solution.04): "Next puzzle →" opens the next Puzzle on the Board's screen, where it was left ([Page.02](#page)).
  - Keys (Solution.05): When the solution screen opens, focus goes to "← Back to my board". While the solution screen shows, Ctrl+Z and Cmd+Z do nothing.
  - Reload (Solution.06): The solution screen isn't saved. After a reload the page opens on the Board's screen ([Page.02](#page)).

  With these examples:
  - (Solution.01, Solution.02) the screenshot `solution.png`: the solution screen of Puzzle 8, Serine, at 1280×800.
  - (Solution.01, Solution.03, Solution.05):

    ```
    Given Puzzle 8, Serine, with a Bond NH₂ 1,1 to CH 2,1
    When the Player clicks Show solution and OK
    Then the heading is "The solution of Puzzle 8", the card shows "Puzzle 8 · Difficulty 12", "Serine" and C₃H₇NO₃
    And focus is on "← Back to my board"
    When the Player presses Ctrl+Z
    Then nothing changes
    When the Player presses Escape
    Then the Board has only the Bond NH₂ 1,1 to CH 2,1, Undo is enabled, and focus is on Show solution
    ```

  - (Solution.02):

    ```
    Given Puzzle 2, Acetic acid
    When the Player shows the solution
    Then the solution's Board is "Solution, 3 by 2", with the Bonds "O 1,2 to C 2,2: double bond",
      "C 2,1 to C 2,2: single bond" and "C 2,2 to O 3,2: single bond"
    And it has no empty Slots, and nothing on it can be reached with Tab
    ```

  - (Solution.04, Solution.06):

    ```
    Given Puzzle 1, Acetonitrile, with the solution screen open
    When the Player reloads the page
    Then Puzzle 1 shows on the Board's screen
    When the Player shows the solution again and clicks "Next puzzle →"
    Then Puzzle 2 shows on the Board's screen
    Given Puzzle 30, Prostaglandin E2
    When the Player shows the solution
    Then there is no "Next puzzle →"
    ```

### narratives.md

The sentence on Show solution becomes: "Noor gets stuck, uses Show solution and reads it. Back on the board, Noor finds the extra bond on the OH and builds Serine, which marks it solved [Help]."

## Design

Interfaces that change:

- `puzzle/api.ts` and `puzzle/game.ts`: `Game` loses `showSolution()` and `revealed`, and `Status` loses `{ kind: "revealed" }`. `done()` is true only when solved. `commit`, `undo` and `reset` no longer track whether the solution was shown. `createGame` keeps its arguments. A game made with the solution's Bonds, `createGame(puzzle, { bonds: puzzle.solution })`, is solved and is what the solution screen draws.
- `ui/api.ts`: `Handlers.onSolve` is renamed `onShowSolution`. It still comes only after the Player confirms. `Ui` gets `showSolution(model: BoardModel): void`, which opens the solution screen with the Board of that model. It takes the Puzzle's name, formula, fact, number and difficulty from the last `View` that `render` was given. `Status` loses `revealed`. `BoardModel` stays as it is.
- `app.ts`: `onShowSolution` calls `ui.showSolution(createGame(puzzle, { bonds: puzzle.solution }))` and changes nothing else. `keep()` saves always, without the check on `game.revealed`.
- `ui/board.ts`: `createBoard(svg, game, options)` takes either `{ onChange }`, for the Player's Board as now, or `{ solution: true }`. With `solution: true` it draws no grid points and no empty Slots, adds no listeners, and gives no Slot `role="button"` or `tabindex`. A Slot with a Bond is then `role="img"`, named as in Solution.02. The svg is named "Solution, <rows> by <cols>". It never gets the class `pulse`.
- `ui/solution.ts`, new: `renderSolution(section, view)` fills the solution screen from a `View`: the heading, the card, the line on the kept Board and the two buttons. "Next puzzle →" carries `data-open`, as in the panel, and is left out on the last Puzzle. It uses `formulaNodes` from `panel.ts`.
- `ui/index.html`: the current `<main>` gets `id="play"`. After it comes `<main id="solution" hidden>` with an `<h2>` heading, a `.stage` with `<svg id="solutionBoard">` and a card `<section id="solutionCard">`.
- `ui/ui.ts`: `showSolution` hides `#play`, shows `#solution`, draws the Board with `createBoard(..., { solution: true })`, calls `renderSolution` and focuses "← Back to my board". Back hides `#solution`, shows `#play` and focuses `#btnSolve`. `open()` always shows `#play`, so "Next puzzle →" lands on the Board's screen. The keydown handler does Escape only while `#solution` shows, and Ctrl+Z and Cmd+Z only while it doesn't. A click on a `data-open` button in `#solution` goes to `onOpen`, as in `#info`.
- `ui/messages.ts`: no `revealed` text. `ui.ts`'s `STATUS_CLASS` loses `revealed`.
- `ui/style.css`: `#play` keeps the grid that `main` has now. `#solution` is a grid of the Board and a card of 360 px, one column at 820 px or less. The card uses the panel's look. It uses only the theme's CSS variables ([decision 0030](../../decisions.md#0030)), so `theme.ts` doesn't change.
- `docs/architecture.md`: `solution.ts` in the UI's diagram and text, and the board's two modes.

Not changed: Storage's code, its schema and its key, `prototypes/`, `scripts/`.

## Steps

Each step also changes the tests that its change breaks, so `npm run check` passes after it. A screenshot is remade in the step that changes it.

1. **The spec and the narrative.** No rule ids. Make the changes of [Spec changes](#spec-changes) in `docs/spec/puzzle.md`, `storage.md`, `ui.md` and `narratives.md`. The screenshot `solution.png` follows in step 3.
2. **The solution screen in the UI.** Solution.01, Solution.02, Solution.03, Solution.05, Input.02.
   - (a) Tests: `tests/unit/ui/board.test.ts` for the solution's Board of Acetic acid (Solution.02: its name, no grid points, no empty Slots, no `tabindex`, the Bonds' names, no pulse when the model is solved). A new `tests/unit/ui/solution.test.ts` for the heading, the card, the line and the buttons of Serine, and no "Next puzzle →" on Puzzle 30 (Solution.01, Solution.04's button). `tests/unit/ui/ui.test.ts`: `showSolution` hides `#play` and shows `#solution`, focus on "← Back to my board", Ctrl+Z doesn't call `onUndo`, Escape and "← Back to my board" go back with focus on Show solution, and `open` shows `#play` (Solution.03, Solution.05, Input.02). The handler is renamed there to `onShowSolution`.
   - (b) Implementation: `ui/api.ts`, `board.ts`, `solution.ts`, `ui.ts`, `index.html` and `style.css` as in the Design. `app.ts` only renames its handler and still calls `game.showSolution()`, so the built page doesn't change yet.
3. **Show solution opens the screen, and `revealed` goes.** Help.01, Help.02, Bond.10, Input.03, Input.04, Messages.01, Panel.02, Panel.03, GlobalProgress.05, GlobalProgress.07, Page.01, Solution.04, Solution.06, the narrative.
   - (a) Tests:
     - `tests/unit/app.test.ts`: `onShowSolution` gives `ui.showSolution` a model whose `order` is the solution, and leaves the game's Bonds, undo history, status and Global Progress as they were (Help.01). After it, building Serine marks it solved (Help.02). The tests at `:90`, `:118` and `:135` are rewritten for this. Reset and Undo are kept as before (GlobalProgress.05, GlobalProgress.07).
     - `tests/unit/puzzle/game.test.ts`: the tests that call `showSolution` or read `revealed` (`:29`, `:57`, `:103`, `:241`, `:261`, `:372` to `:445`) become: Bond.10 on a solved Puzzle Progress, Bond.11 and Puzzle.01 from `createGame(p, { bonds: p.solution })`. The tests of Help.01 move to `app.test.ts`.
     - `tests/unit/ui/messages.test.ts` and `tests/unit/ui/ui.test.ts` (`:174` to `:195`): no `revealed`. `tests/unit/draw.test.ts:10` makes the solution with `createGame`.
     - End-to-end: `check.spec.ts` (`:54` to `:99`) for Input.04, Help.01, Help.02, Solution.01, Solution.03 and Solution.04 on the built page, `global-progress.spec.ts:58` for GlobalProgress.05 (showing the solution stores nothing new) and Solution.06, `narrative.spec.ts` as the narrative now reads, `phone.spec.ts` for no sideways scrolling on the solution screen, and `screenshots.spec.ts` for `solution.png`.
   - (b) Implementation: `puzzle/api.ts`, `game.ts`, `app.ts`, `ui/messages.ts`, `ui/ui.ts` and `ui/api.ts` as in the Design. Make `solution.png` and look at it against Solution.01 and Solution.02. Check that the other screenshots don't change.
4. **Finish.** No rule ids. `docs/architecture.md` as in the Design. `Status: Done` in the plan and the table.
