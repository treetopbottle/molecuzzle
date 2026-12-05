# Review of step 3 of plan 17: Headings in the Puzzles list

Commits reviewed: a385ee9 (test: headings of the Collections in the Puzzles list (List.01, List.03)) and a00cfc5 (feat: headings of the Collections in the Puzzles list).

Checked: at a385ee9, in a separate worktree, 20 unit tests and the 4 tests of `puzzle.spec.ts` fail for the reasons the step expects. At a00cfc5, `CHROMIUM_PATH=/usr/bin/chromium npm run check` passes 538 unit, 47 end-to-end and 13 screenshot tests. `ui/api.ts`, `index.html`, `puzzle-list.ts`, `ui.ts`, `app.ts`, `browser.ts` and `docs/architecture.md` follow the Design, and the UI imports nothing from the Puzzle component. The heading uses an en dash and shows one number when the easiest and the hardest are the same. The six changed screenshots show the seven headings with their ranges, the right marks, and "PUZZLES" where it was.

## Findings

1. **note**, docs/spec/screenshots/page-phone.png: on the phone none of the headings wraps, as the longest fits on one line. So the screenshot can't show that they wrap. Nothing stops them on a narrower screen: the `h3` is a block with normal `white-space` (`src/ui/style.css:32`). The page doesn't scroll sideways (`tests/e2e/layout.spec.ts:11`).
2. **note**, src/ui/style.css:32: `.collection` copies the values of `.legend` instead of reusing them. They can drift apart if `.legend` changes.
3. **note**, docs/spec/ui.md:220: List.03 ends "Their list is named by the heading ([Puzzle.11](puzzle.md#puzzle))". There it reads as if Puzzle.11 says how the list is named. It would read better after "Each Collection".

## Outcome

1. Kept: the headings can wrap, as the `h3` is a block with normal `white-space`, and the page doesn't scroll sideways at 390 px. A screen narrow enough to wrap them isn't one of the test's sizes.
2. Fixed in f24a692: `.legend, .collection` share the colour and the size. The 13 screenshots still match pixel for pixel.
3. Fixed in f24a692: the link to Puzzle.11 follows "Each Collection".
