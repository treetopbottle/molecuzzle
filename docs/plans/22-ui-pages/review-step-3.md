# Review of plan 22, step 3: Menu

Commits reviewed, on `ui-redesign`:

- `c254604` test: The menu, its place and its disabled buttons
- `074e620` feat: The menu keeps its buttons in the same spot, at the bottom on a phone

There are no must-fix findings. Line numbers are those at `074e620`.

## Findings

1. **should fix** `src/ui/style.css:84`: on a narrow screen, keyboard focus can go behind the menu.
   - `body` has room for the menu at the end of the page. But the browser doesn't know that the fixed menu covers the bottom 56 px, so Tab doesn't scroll far enough.
   - I pressed Tab through the Puzzle overview. At 390×640 and 360×640, focus landed on 21 buttons that were partly or almost fully covered. An example is Puzzle 42, at 590–625 px with the menu from 584 px. At 320×640 it was 20 buttons, and at 820×800 it was 1.
   - Puzzle 100 and the solution page of Puzzle 83 had no such case.
   - A `scroll-padding-bottom` on `html`, as high as the menu, should solve this. No test covers it.

2. **should fix** `src/ui/index.html:5`: `viewport-fit=cover` lets the page run under the notch of a phone held sideways, and only the bottom inset is handled.
   - `style.css` uses `env(safe-area-inset-bottom)` but never the left or right inset. `header` and `main` have 16 px at the sides, and `#menu` has 4 px on a narrow screen. A notch usually takes more than that, so it can cover the game title or "Puzzle overview".
   - Before this commit, the browser kept the page clear of the notch by itself.
   - I found this by reading. I couldn't run it, as desktop Chromium has no notch.

3. **should fix** `tests/e2e/layout.spec.ts:19` and `:38`: the two new tests don't check that the page they name is showing.
   - `openAddress` only sets `location.hash`, and the page changes later, in the `hashchange` event. The menu is then measured at once.
   - The title and the score are the same on every page, so waiting for them proves nothing. The tests could measure the page before, and still pass.
   - Waiting for the `<main>` of that address would fix it.

4. **should fix** `src/ui/style.css:28` and `:86`: at 320 px, the texts of the menu don't fit their buttons (Menu.03).
   - On a 320 px phone, "overview" is 54.2 px wide in a button with 52 px inside its border. The text runs over the border.
   - In a 320 px desktop window, the scrollbar's room leaves 48 px. "Solution", at 50.3 px, then doesn't fit either.
   - The page doesn't scroll sideways, and the texts don't overlap each other. At 360 px everything fits.
   - The test "their texts fit" runs only at 390 and 1280 px, so it doesn't see this.

5. **note** `src/ui/style.css:12-14`: just above 820 px the score wraps to two lines, and the menu then moves down.
   - At 821 and 840 px, "Solved 0 of 101" is always on two lines.
   - At 850 and 856 px, the menu moves down 2.75 px when the 10th Puzzle is solved. At 860 to 870 px this happens somewhere between 10 and 100 solved. At 880 px it doesn't happen.
   - The buttons stay in the same spot from page to page, so Menu.03 holds.
   - `white-space: nowrap` alone would make the score's column wider and move the menu sideways instead. A smaller gap or narrower buttons would also be needed.

6. **note** `tests/e2e/layout.spec.ts:21`: no test checks the 820 px limit of Layout.01.
   - The tests run only at 1280 and 390 px, so a limit of 600 or 1000 px would pass too. The behaviour is right now (see below).
   - A test at 820 and 821 px would hold it, and one at 320 px would catch finding 4.

7. **note** `docs/plans/22-ui-pages/README.md:98`: the plan says that step 3 measures Layout.03 early, but I found no result in the plan's folder or in the two commit messages.
   - I measured Puzzle 100 at 390×844. The Board is 423 px high, the buttons 41 px and the status box 70 px. With two gaps of 12 px that is about 557 px, and 788 px is free above the menu.
   - So it fits, and the plan doesn't have to stop. This adds up the parts as they look now. Step 5 still has to test the real order.

For step 4: the text "← Puzzle 101" fits the turned buttons at 360 px and wider, except in a 360 px desktop window. There, and at 320 px, it is about 5 px too high for the button.

## Checked and fine

- **Checks:** the type check passes, and so do all 841 unit tests and all 59 end-to-end tests. In a first run with four suites at once, 4 unit tests failed, with timeouts. They passed when the unit tests ran alone. I skipped the screenshot tests, as asked. I looked at `page-phone.png` and `page-start.png`, and both match the spec.
- **Tests commit:** the new tests fail there, as they should. `menu.test.ts` can't find `menu.ts`. The Menu.03 test fails on both screens. The Layout.01 test fails on the phone. It passes on the desktop, as the old row of buttons was already at the top.
- **Menu.01 and List.02:** the title, the score and the menu are on all four pages.
- **Menu.03:** the order, the names, the number and the mark for the current page are right. The buttons have the same place and size on every page, also with Puzzle 101, at all 8 widths I measured from 320 to 1280 px.
- **Menu.05:** ‹, › and "Solution" are disabled where the spec says so. The last point is for step 4.
- **Layout.01:** at 820 px the menu is at the bottom of the screen, and at 821 px it is at the top. No page scrolls sideways at any width I measured.
- **End of the page:** the room for the menu is 56 px, which is exactly its height. So nothing at the end of a page stays behind it.
- **Code:** it follows the plan's Design and changes no interface. No decision is missing. I found no comment that is untrue.

## How I measured

I ran a throwaway test file, `tests/e2e/probe.spec.ts`, in my own worktree. It was never in the repository folder. I removed it together with my two worktrees. A worktree `wt4` in the same scratch folder isn't mine, so I left it.

## Outcome

The review of step 5 also checks these fixes.

1. Fixed in 242b388: the page scrolls to above the menu for what gets focus. A test goes through the Puzzle overview with Tab.
2. Fixed in 242b388: `viewport-fit=cover` is gone, so the browser keeps the page clear of the notch.
3. Fixed in 242b388: `openAddress` waits for the page of the address.
4. Fixed in 242b388: below 380 px the texts are smaller. A test checks 320 and 360 px.
5. Fixed in 242b388: from 821 to 920 px the buttons and the score are smaller, so the score stays on one line.
6. Fixed in 242b388: a test checks 320, 360, 820, 821 and 900 px.
7. Kept: step 5 tests Layout.03 with the real page.
