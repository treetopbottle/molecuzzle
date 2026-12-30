# Review of plan 22: the Board stays in its place

Commits reviewed: b40788e (docs), 8455118 (test), 8e6881c (feat).

At 1280×800 and 390×844 the Board does not move when a Puzzle is solved. It does move on some narrower phones (finding 1).

## Findings

1. **should fix** `src/ui/style.css:56` (`.about`), `docs/spec/ui.md:194`: on a screen 360 px wide, the Board jumps up by 25 px when any of Puzzles 44 to 56 is solved.
   - "Unsolved" doesn't fit next to the Collection and difficulty there, so it wraps to a second line. "✓ Solved" is narrower and fits on the first line.
   - Long names also wrap to a second line, which pushes the Board down by 36 px. At 360 px this is Puzzle 89. At 320 px it is Puzzles 10, 29, 40, 83 and 89.
   - Layout.03 says "The Board stays in its place when the Puzzle is solved" without a screen size, and 360 px is a common phone width. Either the badge and the name keep their height, or the spec says for which screens the rule holds.
   - I measured this by putting the solved badge and the name in the title part of all 101 Puzzles, at widths 320, 360, 375, 390, 412, 430 and 1280. Nothing changed height at 375 and wider. The widths depend on the font, and I used the system Chromium.

2. **should fix** `tests/e2e/layout.spec.ts:93` and `:112`: the tests can't catch finding 1. They run only at 1280 and 390 px. The first solves Puzzles 1, 42 and 83, and the second checks only the height of the name. No test compares the height of the line with the badge before and after solving for every Collection.

3. **note** `docs/spec/ui.md:194`: "everything that appears then is below the Board, except the name" is not quite true. The badge above the Board also changes, from "Unsolved" to "✓ Solved" (Panel.01).

4. **note** `docs/spec/ui.md:11-15`: the list of components at the top is out of date. It has "Puzzle title and molecule information" together, before the key, but the information is now at the end of the page. "Buttons: undo, reset" lacks "Next puzzle →".

5. **note** `src/ui/style.css:23`: the comment says that at 1280×800 a Grid of 6 rows "fits with the rest of the page until it is solved". The unsolved page of Puzzle 83 (6 rows) is 812 px high, so it scrolls by 12 px. That is within the 16 px of padding at the end, so no text is cut off. With a "New:" line it is more: the page of Puzzle 7 is 839 px high.

6. **note** `src/ui/panel.ts:34` (`renderFound`): if the page is scrolled to its end, Reset on a solved Puzzle moves the Board down on the screen. This is up to 53 px at 1280×800 and up to 76 px at 390×844. The page gets shorter, so the browser has to scroll. Layout.03 covers only solving, so this doesn't break the spec.

## Checked and fine

- **Solving:** I solved 45 Puzzles at each of 1280×800 and 390×844: 1 to 15, every fourth one up to 95, and 99 to 101. The Board had exactly the same place and size before and after the last Bond. This covers every Puzzle that I sampled with a "New:" line, long names and Grids of 6 rows. `scrollbar-gutter: stable` reserves room for a scrollbar, so one that appears shouldn't shift the Board sideways.
- **Undo:** it is disabled once a Puzzle is solved, so it can't move the Board then.
- **Longest status text:** I didn't solve a Puzzle straight from the "more than one molecule" text. The status box is below the Board, so its height can't push the Board. The phone tests pass with that text.
- **Layout.03 on the phone when solved:** the status box ends at 719 px at most, and the menu starts at 788 px.
- **"Next puzzle →":** Tab goes from Reset to it, and Enter opens the next Puzzle with focus on the heading. It is absent on Puzzle 101.
- **Tests:** at 8455118 the two changed unit tests fail, and so do the end-to-end tests of the order, the Board's place and building Glycine. "No name makes the title taller" already passes there, so it only guards against a later mistake. At 8e6881c the layout, phone, check and puzzle end-to-end tests pass.
- **Docs:** apart from findings 3 and 4, Layout.03, Panel.02, Panel.03 and Input.03 agree with each other. They also agree with the narratives, the architecture and decisions 0027, 0041 and 0046.
- **Code:** I found no CSS or code left over from the old place of the formula, the fact and the button.
- **Screenshots:** page-solved, page-start, page-phone, panel-solved, panel-mystery, found and actions match the spec. I looked at them and did not run the screenshot tests.

I removed my worktrees. The repository is unchanged.

## Outcome

1. Fixed in e3d89df: both texts of the badge have the same width, and below 380 px the heading is smaller. Layout.03 says that the rule holds from 320 px.
2. Fixed in 9dc883a: a test compares the height of the title part of all 101 Puzzles, before and after solving, at five widths from 320 px.
3. Fixed in e3d89df.
4. Fixed in e3d89df.
5. Fixed in e3d89df: the Board is a little smaller there, and the comment says when it fits.
6. Kept: the rule is about solving. After Reset at the end of the page, the browser has to scroll.
