# Plan 22: Four pages and one menu

Status: Draft

Asked by the user, not from the backlog. The game is now one page with a panel, and a solution view. This plan builds the pages of [ui.md](../../spec/ui.md): the Puzzle page, the solution page, the Puzzle overview and How to play. They share one menu.

## Scope

Covers these rules:

- Pages: Page.01–05 and Layout.01
- Menu: Menu.01–05 and List.02
- Puzzle page: Panel.01–03, Panel.05, Panel.06, Input.03 and Input.05
- Solution page: Solution.01–04 and Input.02
- Puzzle overview: List.01 and List.03–05
- How to play: Panel.04 and Panel.05
- Solved Puzzles ([decision 0044](../../decisions.md#0044)): Puzzle.03, GlobalProgress.01 and GlobalProgress.05–07

Left out:

- The rules that don't change: Board.01–05, Input.01, Input.06, Layout.02, Messages.01 and Messages.02. Their tests stay, but some must find the Board on its new page.
- Saving the choice between numbers and pictures. A reload shows pictures again (List.04).
- The items on the Puzzles list in the backlog.

## Design

### Pages and history

- `src/ui/pages.ts` is new. It turns an address into a page and a page into an address. It has no DOM. An address that isn't a page's gives nothing, and `app.ts` then opens the open Puzzle (Page.02).
- `browser.ts` makes a `Navigation` from the browser's globals and gives it to `app.ts`. It reads the address, adds an entry, replaces an entry, goes back and tells when the Player used Back or Forward. The tests use a fake one.
- Each history entry stores the address of the entry before it. Menu.02 and Menu.04 need this, and it is still there after a reload.
- `app.ts` keeps which page shows. It works out the way back and gives it to the UI.

### UI

- `index.html` has the header with the menu and four `<main>` parts, one for each page. Only one shows.
- `menu.ts` is new. It fills the menu: names, the turned button and which buttons are disabled.
- `how-to-play.ts` is new. It has the rules, which leave `panel.ts`.
- `key.ts` is new. It draws the key for the Puzzle page and How to play.
- `panel.ts` keeps the title part of the Puzzle page.
- `board.ts` gets a third way to draw, next to the Player's Board and the solution. It is a picture: Atoms, Bonds and empty Slots, with nothing to click, reach or hear (List.05).

### Interfaces

- `Handlers`: `onGo(page)` replaces `onOpen` and `onShowSolution`.
- `View`: gets the page that shows and the way back.
- `Ui`: gets what it needs to draw the pictures. `app.ts` makes a game for each Puzzle, only when the pictures show.
- `AppDeps`: gets the `Navigation`.

### Solved Puzzles

The change is in `app.ts`. The schema and the key `molecuzzle-v6` stay.

- When a Puzzle marked solved opens without a saved entry, `app.ts` gives the game the Bonds of the solution. It does the same if the entry's Bonds can't be on the Grid.
- When a Puzzle marked solved isn't solved on the Board, its entry is saved, also with no Bonds and nothing to undo.
- When the Board is solved, the entry is removed.

## Steps

Each step ends with the checks and a review. A step that changes the look makes its screenshots again in the same step.

1. **Solved Puzzles.** Puzzle.03, Page.03, GlobalProgress.01, GlobalProgress.05–07.
   - (a) Tests in `app.test.ts` and `global-progress.spec.ts`: solve, reset, replay, Undo back to no Bonds, an entry whose Bonds can't be on the Grid, and a solved entry of the current release.
   - (b) `app.ts`.
2. **Pages and a plain menu.** Page.01, Page.02, Page.04, Page.05, Menu.01, Menu.03, Menu.05, List.02, Layout.01.
   - (a) Tests for `pages.ts` and `menu.ts`, for `app.ts` with a fake `Navigation`, and end to end for Back, a reload and focus.
   - (b) `pages.ts`, `menu.ts`, `Navigation`, the four parts of `index.html`. The parts of the old page move to their own pages, so the game stays playable. No button turns yet.
3. **There and back.** Menu.02, Menu.04 and the last point of Menu.05.
   - (a) Tests for each example of the menu, and for a page opened by its address and after a reload.
   - (b) The way back in `app.ts` and the turned button in `menu.ts`.
4. **Puzzle page.** Panel.01–03, Panel.05, Panel.06, Input.03, Input.05.
   - (a) Tests for the heading "Mystery molecule", the title part, the key and the two buttons.
   - (b) `panel.ts`, `key.ts` and the layout.
5. **Solution page.** Solution.01–04, Input.02.
   - (a) Tests for the heading, the card, Escape and Ctrl+Z.
   - (b) `solution.ts` and `ui.ts`.
6. **Puzzle overview with numbers.** List.01, List.03.
   - (a) Tests for the heading, the group and the buttons.
   - (b) `puzzle-list.ts` and the layout.
7. **How to play.** Panel.04, Panel.05.
   - (a) Tests for the heading, the six rules and the place of the key.
   - (b) `how-to-play.ts`.
8. **Pictures.** List.04, List.05.
   - (a) Tests for the picture in `board.ts`, the choice, and a phone with only numbers.
   - (b) `board.ts`, `puzzle-list.ts` and `app.ts`. Measure how long 101 pictures take to draw.
9. **Finish.** No rule ids. Update `architecture.md`. Update the narrative and its test. Remove the note at the top of `ui.md` that it is being rewritten. Look at every screenshot at 1280×800 and 390×844.

## Risks

- Most UI and end-to-end tests use the old page. Steps 2 to 8 change them. Step 2 is the largest.
- The menu has six buttons on a phone of 390 px. A Board of 6 rows, its buttons and the status box must still be easy to use above it. Step 2 checks this before the other pages are built.
- The built file is also opened from disk. The end-to-end tests run it from there, so they check that addresses and Back work.
