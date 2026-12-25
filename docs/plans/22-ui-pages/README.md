# Plan 22: Four pages and one menu

Status: Done (2026-12-25)

Asked by the user. It covers most of the last backlog item, the redesign in `prototypes/ui-redesign.html`. The game is now one page with a panel, and a solution view. This plan builds the pages of [ui.md](../../spec/ui.md): the Puzzle page, the solution page, the Puzzle overview and How to play. They share one menu.

## Scope

Covers these rules:

- Pages: Page.01–05 and Layout.01
- Menu: Menu.01–05 and List.02
- Puzzle page: Layout.03, Board.03, Panel.01–03, Panel.05, Panel.06, Input.03 and Input.05
- Solution page: Solution.01–04 and Input.02
- Puzzle overview: List.01 and List.03–05
- How to play: Panel.04 and Panel.05
- Help.01 and Help.02 keep their meaning, but their tests use handlers that this plan replaces
- Solved Puzzles ([decision 0044](../../decisions.md#0044)): Puzzle.03, GlobalProgress.01 and GlobalProgress.05–07

Left out:

- The rules that don't change: Board.01, Board.02, Board.04, Board.05, Input.01, Input.06, Layout.02, Messages.01 and Messages.02. Their tests stay, but some must find the Board on its new page.
- Saving the choice between numbers and pictures. A reload shows pictures again (List.04).
- The items on the Puzzles list in the backlog.

## Design

### Pages and history

- `src/ui/pages.ts` is new. It turns an address into a page and a page into an address. It has no DOM. `src/ui/api.ts` re-exports its functions, as the Glue may import only that file of the UI. An address that isn't a page's gives nothing, and `app.ts` then opens the open Puzzle (Page.02).
- `browser.ts` makes a `Navigation` from the browser's globals and gives it to `app.ts`. It reads the address, adds an entry, replaces an entry, goes back and tells when the address changed. That covers Back, Forward and an address typed by hand. The tests use a fake one.
- Each history entry stores the address of the entry before it. Menu.02 and Menu.04 need this, and it is still there after a reload. An entry without it was opened by its address.
- When the game opens with no address or an unknown one, `app.ts` replaces the entry with the address of the page that shows (Page.02).
- `app.ts` keeps which page shows. It works out if the button of the page is turned and tells the UI.

### UI

- `index.html` has the header with the menu and four `<main>` parts, one for each page. Only one shows.
- `menu.ts` is new. It fills the menu: names, the turned button and which buttons are disabled. Each button has a fixed width for the screen size, wide enough for its longest text (Menu.03).
- `how-to-play.ts` is new. It has the rules, which leave `panel.ts`.
- `key.ts` is new. It draws the key for the Puzzle page and How to play.
- The Puzzle overview is drawn only while it shows. Now the list is drawn again on every change of a Bond.
- `panel.ts` keeps the title part of the Puzzle page.
- `board.ts` gets a third way to draw, next to the Player's Board and the solution. It is a picture: Atoms, Bonds and empty Slots, with nothing to click, reach or hear (List.05).

### Interfaces

- `Handlers`: `onGo(page)` replaces `onOpen` and `onShowSolution`. It adds an entry. `onBack()` is new, for a turned button, "← Back to my board" and Escape. It follows Menu.04.
- `View`: gets `turned`, which says if the button of the page that shows is a way back. The page itself comes with `open`. `View` also gets `boardOf(index)`, which gives the `BoardModel` of a Puzzle as it opens. The UI calls it only when it draws the pictures.
- `Ui`: `showSolution` goes. `open` gets the page, and the model of the solution if it is the solution page.
- `UiOptions`: gets `wide`, which says if the screen is wider than 820 px and tells when that changes. The UI keeps the choice between pictures and numbers itself.
- `AppDeps`: gets the `Navigation`. Its type is in `app.ts`, as `browser.ts` makes one.

### Solved Puzzles

The change is in `app.ts`. The schema and the key `molecuzzle-v6` stay.

- When a Puzzle marked solved opens without a saved entry, `app.ts` gives the game the Bonds of the solution. It does the same if the entry's Bonds can't be on the Grid. `app.ts` knows this when the entry has Bonds or undo history but `game.saved()` is null. An entry with neither is a Reset and stays.
- When a Puzzle marked solved isn't solved on the Board, its entry is saved, also with no Bonds and nothing to undo.
- When the Board is solved, the entry is removed.

## Steps

Each step ends with the checks and a review. A step that changes the look makes its screenshots again in the same step.

1. **Solved Puzzles.** [DONE] ([review](review-step-1.md), [round 2](review-step-1-2.md)) Puzzle.03, Page.03, GlobalProgress.01, GlobalProgress.05–07.
   - (a) Tests in `app.test.ts` and `global-progress.spec.ts`: solve, reset, replay, Undo back to no Bonds, an entry whose Bonds can't be on the Grid, and a solved entry of the current release.
   - (b) `app.ts`.
2. **Pages and addresses.** [DONE] ([review](review-step-2.md)) Page.01, Page.02, Page.04, Page.05, Board.03, Input.02 for Ctrl+Z, Help.01, Help.02.
   - (a) Tests for `pages.ts`, for `app.ts` with a fake `Navigation`, and end to end for Back, a reload and focus. The four tests that name Solution.05 and Solution.06 go or get the new rules. `start()` in `tests/e2e/helpers.ts` stores Global Progress before the game opens, as a reload now keeps the address.
   - (b) `pages.ts`, `Navigation` and the four parts of `index.html`, each with the heading of its page. The parts of the old page move to their own pages. A simple row of buttons opens the pages, so the game stays playable. The narrative and its test follow the new pages. The rules and the key move to `how-to-play.ts` and `key.ts`, as they are on their own page now.
3. **Menu.** [DONE] ([review](review-step-3.md)) Menu.01, Menu.03, Menu.05, List.02, Layout.01.
   - (a) Tests for `menu.ts`. End to end, each button has the same place on every page, also with Puzzle 101 open.
   - (b) `menu.ts` and its layout, at the top or at the bottom. It replaces the row of buttons.
4. **There and back.** [DONE] ([review](review-step-4.md)) Menu.02, Menu.04 and the last point of Menu.05.
   - (a) Tests for each example of the menu, for a page opened by its address and after a reload. A turned button stays in the same place.
   - (b) `onBack()` in `app.ts` and the turned button in `menu.ts`.
5. **Puzzle page.** [DONE] ([review](review-step-5.md)) Layout.03, Panel.01–03, Panel.05, Panel.06, Input.03, Input.05.
   - (a) Tests for the title part, the key, the two buttons and the order of the page. The phone tests measure Layout.03 on Puzzle 100, with 6 rows and 5 columns.
   - (b) `panel.ts`, `key.ts` and the layout.
6. **Solution page.** [DONE] ([review](review-step-6-8.md)) Solution.01–04, Input.02.
   - (a) Tests for the heading, the card and Escape.
   - (b) `solution.ts` and `ui.ts`.
7. **Puzzle overview with numbers.** [DONE] ([review](review-step-6-8.md)) List.01, List.03.
   - (a) Tests for the heading, the group and the buttons.
   - (b) `puzzle-list.ts` and the layout.
8. **How to play.** [DONE] ([review](review-step-6-8.md)) Panel.04, Panel.05.
   - (a) Tests for the heading, the six rules and the place of the key.
   - (b) `how-to-play.ts`. The spec gets a screenshot of the page.
9. **Pictures.** [DONE] ([review](review-step-9.md)) List.04, List.05.
   - (a) Tests for the picture in `board.ts`, the choice, and a phone with only numbers. `list.png` is made after a click on "Numbers".
   - (b) `board.ts`, `puzzle-list.ts` and `app.ts`. The spec gets a screenshot of the pictures. If 101 pictures take more than 200 ms to draw at 1280×800, draw each one only when it scrolls into view.
10. **Finish.** [DONE] ([review](review-decisions.md)) No rule ids. Update `architecture.md`. Remove the note at the top of `ui.md` that it is being rewritten. Look at every screenshot at 1280×800 and 390×844.

## Risks

- Most UI and end-to-end tests use the old page. Steps 2 to 9 change them. Step 2 is the largest.
- The menu takes room at the bottom of a phone. Layout.03 may then not fit for a Grid of 6 rows. Step 3 measures this early. If it doesn't fit, stop and change the spec first.
- The built file is also opened from disk. The end-to-end tests run it from there, so they check that addresses and Back work.
