# Review of plan 22: Four pages and one menu

Commits reviewed: 9dd3d74, 1690f14, df08614, 063e4ca (branch `ui-redesign`).

I read the plan, the spec, the decisions, `src/` and the tests. I ran `npm run typecheck` (clean) and `npm test` (824 passed). I did not run the end-to-end or screenshot tests, because these commits change only docs.

## Findings

1. **must fix**: `docs/plans/22-ui-pages/README.md:45`. `onGo(page)` can't carry out Menu.04.
   - When Puzzle overview is opened from Puzzle 5, two buttons lead to `#puzzle-5`: the turned "← Puzzle 5" and the menu's "Puzzle 5".
   - Menu.04 (`docs/spec/ui.md:44`) says that the turned one goes back in the history and that any other button adds an entry. With only `onGo(page)`, `app.ts` can't tell them apart.
   - Solution.03 (`ui.md:379`) has the same need for "← Back to my board" and Escape.
   - `Handlers` needs a second handler, such as `onBack()`, or `onGo` must say which kind of button it was.

2. **must fix**: `docs/spec/ui.md:111-112`, plan line 30. Nothing says what address the page gets when it opens with no address or an unknown one.
   - Without a rule, Back breaks. A new Player opens the game with no `#`, clicks › to Puzzle 2 and then Back. The address is empty again, so Page.02 opens the open Puzzle, which is now Puzzle 2. Page.04 says that Back shows the page before it.
   - The "address of the entry before" that Menu.02 needs is also empty for the first page.
   - The plan's `Navigation` can replace an entry, but the plan never says when. The spec should say that the game puts the page's own address in that entry without adding one. Step 2 needs a test for it.
   - Consequence for the tests: `start()` in `tests/e2e/helpers.ts:15-21` opens the game, stores Global Progress and reloads. After this fix the reload opens `#puzzle-1`, whatever `current` says. Step 2 must change that helper.

3. **should fix**: `docs/spec/ui.md:41-44`. The name on a turned button is unclear once the open Puzzle has changed.
   - Example: from Puzzle 5, open Puzzle overview, click Puzzle 27, then use the browser's Back. The Puzzle overview shows again. The entry before it is Puzzle 5, but the open Puzzle is 27.
   - Menu.02 says "the name of the Puzzle" and doesn't say which one. The way back could be "← Puzzle 5" or "← Puzzle 27". The menu's own button says "Puzzle 27".
   - Add the rule and this example.

4. **should fix**: `docs/spec/ui.md:248-256`. Input.02 has columns only for the Puzzle page and the solution page.
   - On Puzzle overview and How to play, Ctrl+Z isn't specified. The code now runs Undo unless the solution shows (`src/ui/ui.ts:63-67`). Kept like that, Ctrl+Z on those pages would change a Board that the Player can't see.
   - Add the two pages to the rule, and a test in step 2, where these pages first exist.

5. **should fix**: `docs/spec/ui.md:40`, plan lines 71-73. The layout of the Puzzle page is no longer specified.
   - The old Layout.01 put the Board left of the panel on a wide screen and above it on a narrow one. The new Layout.01 is only about the menu.
   - No rule says where the title part, the key and the buttons are relative to the Board on each screen. The Panel.05 rule gives the key a place on How to play but not on the Puzzle page.
   - Step 4 builds "the layout" with no rule to test it against. `tests/e2e/layout.spec.ts:4` still tests the old rule.

6. **should fix**: plan line 91. The phone risk can't be checked as written.
   - "Must still be easy to use" has no measure. State one, for example that the Board, the Undo and Reset buttons and the status box of a 6-row Puzzle all fit in 390×844 above the menu.
   - `tests/e2e/phone.spec.ts:26-43` already measures parts of this, but doesn't count a menu fixed at the bottom.

7. **should fix**: `docs/spec/ui.md:33`, plan lines 65-70. No step tests that the buttons "stay in the same spot on every page".
   - The labels change width: "Puzzle overview" becomes "← Puzzle 5", and "Puzzle 5" becomes "Puzzle 101". Unless each button has a fixed width, the buttons after it move. Menu.02's "clicking the same spot twice" then fails.
   - Steps 2 and 3 need a test that compares the positions across pages, including a turned button and a three-digit number. The design should say how the widths stay fixed.

8. **should fix**: plan lines 65-67. Step 2 is too large to review as one step.
   - It covers nine rules, a new history interface, four page parts, the menu and its phone layout. It also changes most end-to-end tests and the screenshots.
   - A possible split is: first `pages.ts`, `Navigation` and the four parts with Page.01, 02, 04 and 05. Then the menu with Menu.01, 03, 05, List.02 and Layout.01.

9. **should fix**: plan lines 65-82 and 86. Some work is placed after the step that needs it, so step 2 can't pass `npm run check` as planned.
   - The narrative test uses "Show solution" and `#counter` (`tests/e2e/narrative.spec.ts:9,46`). Step 2 removes both, but the plan changes the narrative and its test in step 9.
   - Page.05 moves focus to the heading of each page in step 2. The headings are built in steps 4, 6 and 7. Step 2 should name the headings it makes.
   - The rules Solution.05 and Solution.06 are gone from the spec, but four tests still name them: `tests/e2e/check.spec.ts:85,139`, `tests/unit/ui/ui.test.ts:255` and `tests/e2e/global-progress.spec.ts:61`. They contradict Page.04 and Page.05. The plan doesn't say that step 2 removes or rewrites them.

10. **should fix**: plan lines 46-47. The interface for the pictures isn't designed.
    - "Gets what it needs to draw the pictures" doesn't say what `Ui` or `View` gains.
    - The choice between pictures and numbers and the width of the screen belong to the UI. The games are made in `app.ts`, "only when the pictures show". So the UI must tell or ask `app.ts`, and the plan doesn't say how.
    - A step review checks that only the named interfaces change, so the plan must name this one.

11. **should fix**: plan line 29. `app.ts` can't import `src/ui/pages.ts`.
    - `tests/unit/imports.test.ts` lets the Glue name only `app.ts` and the `api.ts` files ([decision 0028](docs/decisions.md#0028)).
    - `src/ui/api.ts` must re-export the functions of `pages.ts`. The Interfaces section should list this. It should also say that the `Navigation` type is in `app.ts`, as `browser.ts` makes one and imports `app.ts`.

12. **should fix**: `docs/spec/ui.md:112-113`. "Another page" isn't clear when the Player goes from one Puzzle to the next.
    - Each Puzzle has its own address, so › probably counts as going to another page. Focus then leaves › for the heading. A Player on the keyboard must tab back to › for every Puzzle. If that is meant, say so. If not, make an exception for ‹ and ›.
    - It also isn't said whether clicking "Puzzle 5" while Puzzle 5 shows adds an entry. Menu.03 marks that button as the current page, and Menu.05 doesn't disable it.

13. **should fix**: `docs/spec/ui.md:239`, plan line 21. Board.03 is listed as unchanged, but the new pages affect it.
    - The old Solution.03 said that the Board doesn't pulse again after going back. The new text dropped that sentence.
    - A hidden Board that still has the class `pulse` starts its CSS animation again when it shows. The code now removes the class only when the solution opens (`src/ui/ui.ts:82`).
    - Say that a Board doesn't pulse when the Player comes back to it from any page. Test it in step 2.

14. **should fix**: plan line 5, `docs/plans/README.md:63`. The last backlog item is the rest of this redesign.
    - It lists the overview of all Puzzles, the app bar, How to play and the layout of the panel. It also asks to look at decision 0035 again.
    - The plan says it isn't from the backlog, and the item is still there. Remove it, or cut it down to what plan 22 leaves out, such as the small picture of the Player's Board on the solution page.

15. **note**: `docs/spec/ui.md:111`, `docs/spec/storage.md:9`. The spec says that Puzzle overview and How to play don't change the open Puzzle. It only implies that `#solution-<n>` makes Puzzle n the open one. `storage.md` still calls the open Puzzle "the one the Player sees on the page", which isn't true on Puzzle overview or How to play.

16. **note**: plan line 54. The plan doesn't say how `app.ts` knows that an entry's Bonds can't be on the Grid.
    - `createGame` silently starts empty in that case (`src/puzzle/game.ts:45-52`). A valid entry with no Bonds after a Reset looks the same.
    - It can be worked out without a new interface: the entry had Bonds or undo history, but `game.saved()` is null. The plan should say this, because mixing up the two cases would undo a Reset.

17. **note**: plan line 30. `Navigation` tells only about Back and Forward. A Player can also change the address by hand while the game is open. Menu.02 counts that as opening the page by its address, so `Navigation` must report it too.

18. **note**: plan lines 21-22. The scope doesn't say what happens to Help.01 and Help.02. Their tests in `tests/unit/app.test.ts` use `onShowSolution` and `onOpen`, which the plan removes. Step 2 has to rewrite them.

19. **note**: `docs/spec/puzzle.md:26,708`, `docs/spec/narratives.md:7-9`. These still say "the panel", "Show solution" and "a view of its own". The button is now "Solution" and it opens a page.

20. **note**: `docs/spec/ui.md:451`. List.05 lists Atoms, Bonds and empty Slots "drawn as on the Board". It doesn't say whether the Grid points have dots. Solution.02 does say so for its drawing.

21. **note**: plan lines 77-85. `list.png` is made at 1280×800, where pictures show first from step 8. That step must click "Numbers" for this screenshot or replace it. The spec has no screenshot of the pictures or of How to play.

22. **note**: plan line 85. "Measure how long 101 pictures take to draw" has no limit and no action if it is slow. The list is now rebuilt on every change of a Bond (`src/ui/ui.ts:104`). The design should say that Puzzle overview is drawn only while it shows.

23. **note**: `docs/decisions.md:660`. Decision 0045 misses a cost: every › adds an entry. After 20 Puzzles, Back takes 20 clicks to leave the game.

## What was fine

- **Rule ids:** every id in the scope exists in the spec and has a step. All the Menu, Page, Panel, List and Solution rules are covered. No id is defined twice with different meanings.
- **Solved Puzzles:** `puzzle.md`, `storage.md`, `schemas.md`, the JSON schema, `ui.md` and decision 0044 agree with each other. An entry with no Bonds fits the schema and passes Storage's checks. The key can stay `molecuzzle-v6`.
- **Decision 0044's claims about the code:** the current release does remove an entry with no Bonds when it opens that Puzzle. An old solved entry does still open as solved. Step 1 can be done first, on the old page.
- **Decisions 0044 and 0045:** both have the why, the cost and the alternatives, and are in the index. 0015, 0017 and 0035 are marked as superseded where they should be.
- **Way back:** storing the address before it in each history entry fits the examples of Menu.02 and Menu.04, and it survives a reload.
- **Components:** `menu.ts`, `how-to-play.ts`, `key.ts` and a third way to draw in `board.ts` fit decisions 0011 and 0028.
- **Examples:** the numbers, difficulties, ranges and Bond names that I checked in `ui.md` match the tables in `puzzle.md`.
- **End-to-end tests:** they do run the built file from disk, as the plan says.

I did not reopen the five points that the user decided.

## Outcome

All findings are fixed in bace5ee. Only docs changed, so there is no second review.

1. Fixed: `Handlers` gets `onBack()` for the turned button, "← Back to my board" and Escape.
2. Fixed: Page.02 says that the page's own address replaces the address in the same entry, with an example. Step 2 changes `start()`.
3. Fixed: a turned button always names the open Puzzle and leads to it (Menu.02), with the example of the finding.
4. Fixed: Input.02 has a column for the Puzzle overview and How to play. Ctrl+Z does nothing there.
5. Fixed: Layout.03 is new and says the order of the Puzzle page.
6. Fixed: Layout.03 says what must fit on a phone. Steps 3 and 5 measure it.
7. Fixed: Menu.03 says that a button keeps its width. Steps 3 and 4 compare the places of the buttons.
8. Fixed: step 2 is split into pages and addresses, and the menu.
9. Fixed: step 2 makes the headings, changes the narrative with its test and deals with the tests that name Solution.05 and Solution.06.
10. Fixed: `View` gets `boardOf(index)`, and the UI keeps the choice and the width of the screen.
11. Fixed: `src/ui/api.ts` re-exports the functions of `pages.ts`, and the type of `Navigation` is in `app.ts`.
12. Fixed: focus stays on ‹ and › (Page.05). Opening the page that already shows adds no entry (Page.04).
13. Fixed: Board.03 says that the Atoms don't pulse again on the way back. It is in step 2.
14. Fixed: the backlog item now has only the small picture of the Player's Board on the solution page.
15. Fixed: Page.02 says that the solution page also makes its Puzzle the open one, and `storage.md` follows it.
16. Fixed: the Design says how `app.ts` tells a wrong entry from a Reset.
17. Fixed: `Navigation` also tells about an address typed by hand.
18. Fixed: Help.01 and Help.02 are in the scope and in step 2.
19. Fixed: `puzzle.md` uses the new words. The narrative follows in step 2, with its test.
20. Fixed: List.05 says that a picture has the Grid points.
21. Fixed: step 9 clicks "Numbers" for `list.png`. Steps 8 and 9 add the missing screenshots.
22. Fixed: the overview is drawn only while it shows. Step 9 has a limit of 200 ms and says what to do above it.
23. Fixed: decision 0045 names this cost.
