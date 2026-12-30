# Review of plan 22, step 5: Puzzle page

Commits reviewed, on `ui-redesign`:

- `fde5508` test: The title, the key and the order of the Puzzle page
- `7383ba1` feat: The Puzzle page has the title, the key, the Board, the buttons and the status box in one column
- `242b388` fix: The menu's texts fit narrow screens, and what has focus isn't behind it (the fixes of the step 3 review)

There is one must-fix finding. Line numbers are those at `242b388`.

## Findings

1. **must fix** `src/ui/style.css:95`: on a narrow screen that is also low, the Board becomes too small to play, or disappears.
   - `max-height: calc(100dvh - 285px)` has no minimum. The wide rule on line 23 has one, of 380 px.
   - This affects a small phone held sideways, and a desktop window that is small or zoomed in.
   - Measured on Puzzle 83:

     | Screen | Board height | Atom | Slot's clickable strip |
     |---|---|---|---|
     | 667×375 | 90 px | 8 px | 4 px |
     | 740×360 | 75 px | 6 px | 3 px |
     | 800×280 | 0 px | not visible | not visible |

   - Even Puzzle 1 can't be read at 667×375. Before this step the Board had no height limit.
   - Layout.03 asks for a fit only at 390×844. So a minimum, as in the wide rule, doesn't break it. The page then scrolls. The minimum must stay below 559 px, which is the limit at 390×844.
   - No test covers a low screen.

2. **note** `src/ui/panel.ts:46-50`: solving makes the title part taller, so the Board jumps down under the Player's finger or mouse.
   - The fact and "Next puzzle →" are now above the Board. For Puzzles 83 and 100, the Board moved about 115 px at 390×844 and 69 px at 1280×800. In one case the browser held the Board in place: Puzzle 24 on the phone, where the page was scrolled further.
   - For Puzzle 83 at the scroll position of my test, the status box with "✓ Solved!" then ended about 107 px below the top of the menu on the phone. At 1280×800 it ended about 52 px below the screen.
   - The code follows the spec, as Layout.03 and Panel.03 put these parts there. The three parts still fit together after a scroll. If the jump isn't wanted, the spec has to change first.

3. **note** `src/ui/style.css:23`: the comment "a Grid of 6 rows fits the screen with the rest of the page" is true only in some cases.
   - At 1280×800, Puzzles 24, 83 and 100 end at 796.5 px while unsolved, so they fit with 3.5 px to spare.
   - Once solved, they end at 843 to 866 px. At 1280×720 they end 1.5 px too low, also unsolved.
   - The spec doesn't ask for this fit on a wide screen. The comment could say "at 1280×800, until it is solved".

4. **note** `tests/e2e/phone.spec.ts:27`: the test of Layout.03 doesn't cover the solved page or the height limit on a wide screen.
   - I removed both `max-height` rules. Only the test of Puzzle 24 failed. The 5-column Grids are limited by the width of the phone, so they fit without the rule.
   - So one test holds the narrow rule, and nothing holds the wide rule on line 23.
   - The plan says that these tests measure Puzzle 100. They do, but Puzzle 24 is the hard case.

5. **note** `src/ui/style.css:97-98`: `env(safe-area-inset-bottom)` probably does nothing now.
   - The fix removed `viewport-fit=cover`. Without it, browsers normally report 0 for the insets.
   - I couldn't run this, as desktop Chromium has no notch. It does no harm, but it can go if it isn't needed.

6. **note** `src/ui/style.css:23` and `:95`: `100dvh` changes when a phone's browser hides or shows its address bar.
   - Where the height limits the Board, such as Puzzle 24, the Board may change size while the Player scrolls. `100svh` would keep it still, but smaller.
   - I found this by reading and didn't run it on a phone.

## Fixes of the step 3 review

All six fixes work. Finding 7 of that review was kept for this step, and Layout.03 is now tested.

1. **Focus behind the menu:** fixed. The new test fails when I remove `scroll-padding-bottom`.
2. **Notch:** `viewport-fit=cover` is gone. See finding 5 above for what is left of it.
3. **`openAddress`:** it now waits for the `<main>` of the address.
4. **Texts of the menu:** they fit their buttons at all 19 widths I measured from 320 to 1000 px, on all four pages, with Puzzle 101 open. The new test fails when I remove the rules for 380 px.
5. **Score:** "Solved 101 of 101" stays on one line at all those widths, also at 821, 920 and 921 px.
6. **Limit of 820 px:** tested at 820 and 821 px.

## Checked and fine

- **Checks:** the type check passes, and so do all 848 unit tests and all 69 end-to-end tests. I skipped the screenshot tests, as asked.
- **Tests commit:** 3 unit tests and 7 end-to-end tests fail there, for the expected reasons. The phone tests of the largest Grids already pass there, as the old page also fitted.
- **Layout.03 at 390×844:** there is 788 px above the menu. The Board, the buttons and the status box take this much:

  | Puzzle | Solved | Unsolved, with the longest status text |
  |---|---|---|
  | 24 | 719 px | about 742 px |
  | 83 and 100 | 557 px | about 580 px |

- **Order:** it is right on both screens, and the key is right of the title from 821 px.
- **Clicks and Atoms:** at the two sizes of the spec, the height limit breaks no clicks. I solved Puzzles 24, 40, 83 and 100 by clicking, on a phone and at 1280×800. On the phone, the Atoms of Puzzles 83 and 100 are about 35 px wide, and the width sets that, not the new limit. At 1280×800 they are about 39 px.
- **Panel.01, Panel.02, Panel.03, Panel.05, Panel.06, Input.03 and Input.05:** the code and the tests match the spec. The last Puzzle has no "Next puzzle →".
- **CSS:** the rules of the old panel are gone. Apart from finding 5, I found no unused rule.
- **Comments:** apart from finding 3, I found none that is untrue.
- **Screenshots:** I looked at `page-phone`, `page-start`, `page-solved`, `panel-mystery`, `panel-solved`, `board-halomon` and `actions`. They match the spec. I didn't open `board` and `board-glucose`.
- **Design:** the code follows the plan and changes no interface. No decision is missing.

## How I measured

I ran a throwaway test file in my own worktree of `242b388`, and the tests commit in a second worktree. Both were outside the repository folder, and I removed both. A worktree `review-steps-6-8` in the same scratch folder isn't mine, so I left it.

## Outcome

The review at the end of the plan also checks these fixes.

1. Fixed in 34fa398: the Board has a minimum height of 380 px on a narrow screen too, and the page scrolls. The test is in ffc2f93.
2. Fixed in 8e6881c, after the user said that the Board must not jump. The spec now has the formula and the fact below the status box, and "Next puzzle →" next to Reset.
3. Fixed in 34fa398.
4. Partly fixed: the test in ffc2f93 holds the minimum on both kinds of screen. Nothing tests the fit at 1280×800, as the spec doesn't ask for it.
5. Fixed in 34fa398: the insets are gone.
6. Fixed in 34fa398: the limits use `svh`, so the Board keeps its size when the address bar hides.
