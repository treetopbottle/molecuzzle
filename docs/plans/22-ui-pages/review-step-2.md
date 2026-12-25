# Review of plan 22, step 2: Pages and addresses

Commits reviewed:

- `16d0984` test: Four pages with addresses, in the browser's history
- `06a934f` feat: Four pages with addresses, in the browser's history

Line numbers are those at `06a934f`. No must-fix findings.

## Findings

1. **should fix** `tests/e2e/narrative.spec.ts:59-63`: the last part of the narrative no longer tests what it says. "The next day, Noor opens the page in the same browser. It opens on Puzzle 44" is about the open Puzzle of the Global Progress. The test does `page.reload()`, and a reload now keeps `#puzzle-44`. So the address opens Puzzle 44, and the test would pass if `current` were never read. Open the game again without an address, as `start()` does after it stores Global Progress.

2. **should fix** `tests/e2e/global-progress.spec.ts:5-16`: this has the same cause. The title says "Page.02 solved puzzles and the open puzzle are kept over a reload", but the address `#puzzle-5` now opens Puzzle 5. The test still checks that `current` is stored. That a stored `current` opens its Puzzle is still tested in `app.test.ts` and `pages.spec.ts:18`. So this is a weaker test, not a hole.

3. **note** `tests/e2e/phone.spec.ts`: the feat commit deletes the test "Page.01 on a phone, the actions end within the screen". The tests commit still had it, and neither commit message gives a reason. I measured the page at 390×844. The buttons Undo and Reset end at 862 px for Puzzles 1 and 5, and at 901 px for Puzzle 100, so the test would fail. The header with the wrapped row of buttons is 201 px high. The rule is now Layout.03, which is step 5, so it isn't a fault of this step. Until then nothing tests it. Step 5 must bring a test back, and step 3 should measure it as the plan's Risks say.

4. **note** `src/app.ts:119`: with two tabs, the open Puzzle of the Global Progress can be wrong. `show()` calls `open()` only if the index differs from this tab's own `index`. I tried it: tab A has Puzzle 1 open and shows the Puzzle overview, and tab B opens Puzzle 6. Tab A then goes back to Puzzle 1, but `current` stays Puzzle 6. Page.02 says the Puzzle page makes its Puzzle the open one. The next change of a Bond in tab A doesn't correct it either, because `keep()` doesn't write `current`. It matters only if the game is later opened without an address.

5. **note** `src/app.ts:116-118`: if the Player types an unknown address, such as `#puzzle-999`, while the Puzzle page shows, the history gets two entries in a row for the same page. The browser adds the entry itself, and `replace` then gives it the address of the page that already showed. The first Back then seems to do nothing. The spec asks for the replacement in the same entry (Page.02), but it also says that a page that already shows adds no entry (Page.04). It is rare. Accept it, or say in the spec that this case is meant.

6. **note** Some test titles have old names or ids. "solution view" is still in `tests/e2e/layout.spec.ts:14` and in `tests/e2e/phone.spec.ts:38` and `:50`, while the spec says "solution page". In `tests/unit/ui/ui.test.ts`, "Panel.03 ‹, › and Next puzzle → open their Puzzle" also tests ‹ and ›, which are Menu.03 now. Step 3 can take that one along.

7. **note** `docs/spec/narratives.md:7`: "Noor opens the Puzzle overview and skips ahead to Puzzle 44 [Puzzle overview] and bonds an OH twice" joins three actions with "and". The style in CONTRIBUTING.md asks for one idea per sentence. Split it after the reference.

## What was fine

- **Checks at `06a934f`:** the type check passes, and so do 837 unit tests and 57 end-to-end tests. I skipped the screenshot tests, as asked, and didn't look at the new images.
- **Tests commit:** at `16d0984`, 44 unit tests and 55 of 58 end-to-end tests fail, including all of `pages.spec.ts`. Apart from the deleted test in finding 3, the feat commit changes one test. It focuses "How to play" instead of Reset, because Reset is disabled there. It also makes a Bond first, so it matches its title better.
- **Page.01, Page.02:** I read the address parsing and its tests (0, 102, leading zeros, other capitals, trailing text). In Chromium, an unknown address, an empty `#`, the address that already shows and a solution address all opened the right page with the right address.
- **Page.04:** Back, Forward and a reload show the right page. Bonds and undo history stay. A click on the button of the page that shows adds no entry.
- **Page.05:** focus goes to the heading after a click, Back, Forward and a typed address. It stays on › until that is disabled. No test covers ‹ being disabled on Puzzle 1, but it uses the same code. The page scrolls to its top.
- **Board.03:** the pulse doesn't start again after a visit to another page. A click on the button of the page that shows leaves a running pulse alone.
- **Input.02, Help.01, Help.02:** Ctrl+Z works only on the Puzzle page. The solution page leaves the game, its undo history and the Global Progress as they were.
- **Rule ids:** each rule of the step has a test whose expected result matches the spec.
- **Removed tests:** the tests of Solution.05 and Solution.06 are replaced by tests of Page.04 and Page.05. Those of Panel.04 and Panel.05 moved to `how-to-play.test.ts`. "The key is drawn once" can go, as the key is now filled only once, when the UI is made.
- **Comments:** I found none in the changed source files that are untrue. `docs/architecture.md` still describes the play view and the solution view, but the plan updates it in step 10.
- **Narrative:** apart from finding 1, the test follows the text step by step, and the references match headings in the spec.
- **Design:** the interfaces follow the plan. The feat commit also changes the plan's Design: the page comes with `open` and not in `View`. The code matches that.

I removed my two worktrees and changed nothing in the repository.

## Outcome

Only tests and docs changed, so there is no second round.

1. Fixed in e4f4c49: the narrative test closes the game and opens it again without an address.
2. Fixed in e4f4c49, in the same way.
3. Kept: the rule is Layout.03 now. Step 5 tests it.
4. Kept: with the game in two tabs, the last one to save wins. [Decision 0015](../../decisions.md#0015) accepts this.
5. Kept: the browser itself adds the entry for an address typed by hand. One extra Back after an unknown address does no harm.
6. Fixed in e4f4c49.
7. Fixed in e4f4c49.
