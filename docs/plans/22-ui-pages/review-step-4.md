# Review of plan 22, step 4: There and back

Commits reviewed, on branch `ui-redesign`:

- fbc367f "test: A menu button turns into the way back to the Puzzle"
- fd60194 "feat: A menu button turns into the way back to the Puzzle"

I read and ran both in a separate worktree, which is now removed. Line numbers are those of fd60194.

## Findings

1. **should fix**: `src/app.ts:66`, `src/browser.ts:14`, `docs/spec/ui.md:44`. The code and Menu.04 disagree about an address typed by hand while the open Puzzle shows.
   - Menu.04 says that the button goes back if the entry before this one is the page that the button names. It has no exception for a page opened by its address.
   - I tried this in Chromium. With Puzzle 5 open, I typed `#instructions` and clicked "← Puzzle 5". The entry before was `#puzzle-5`, but the click added an entry (`history.length` went from 5 to 6). The browser's Back then showed How to play again.
   - The code does this because `before` is null for a typed address. That follows the plan's Design ("An entry without it was opened by its address"), so the plan and the spec differ too.
   - No test covers this case. The comment at `tests/unit/app.test.ts:167`, "no entry to go back to", is only true because that test starts on `#instructions`.
   - The effect is one extra entry. The simplest fix is to say in Menu.04 that a page opened by its address always adds an entry, and to add a test that types the address from the Puzzle page.

2. **note**: `src/app.ts:67`. `goingBack` is cleared only in `show()`. If the browser never carried out `history.back()`, the turned button, "← Back to my board" and Escape would do nothing until another page shows. I couldn't make this happen (see below). The other menu buttons don't check `goingBack`, so the Player could still leave the page.

3. **note**: `src/app.ts:66-69`. If the Player clicks a way back and then another button before the browser has gone back, the second click is lost. I ran both clicks in one script, with each of "Puzzle overview", "Puzzle 6", › , "Solution" and "How to play" as the second. Each time Puzzle 6 showed at the end, with its history in order. A person can hardly click that fast.

4. **note**: `tests/unit/ui/menu.test.ts:48`. The feat commit changes a test. At the tests commit, this test rendered a solution page that isn't turned, which the app never makes. The change is right, but it belonged in the tests commit.

## Checked and fine

**Checks**
- At fd60194 the type check is clean, all 848 unit tests pass and all 63 end-to-end tests pass. I skipped the screenshot tests, as asked, and didn't look at the changed `solution.png`.
- At fbc367f, 8 unit tests in `app.test.ts` and `tests/unit/ui`, and 6 end-to-end tests in `pages.spec.ts` and `layout.spec.ts`, fail for the expected reasons. The type check fails there on the missing `turned`, `before` and `onBack`.

**Rules**
- The examples of Menu.02 and Menu.04 each have an end-to-end test that matches the spec. The last point of Menu.05 has unit tests.
- "← Back to my board", Escape and the turned Solution button all call `onBack`, as Solution.03 says.
- The solution page always has a way back, because "Solution" is disabled on the Puzzle overview and How to play.
- The menu's buttons keep their places and their texts fit with "← Puzzle 101", at both screen sizes.

**Edge cases, tried in Chromium**
- A reload keeps the way back. So does leaving for another site and coming back.
- After Back to the Puzzle overview, the button names the Puzzle opened from there, and clicking it adds an entry.
- Three quick presses of Escape go back once. A way back followed at once by the browser's Back goes back two entries, as it should.
- `replace` clears the stored `before`. It only runs for a missing or unknown address, which has no `before` to lose.

**Mutations**
- The unit tests caught each of these: no guard against a second click, `goingBack` never cleared, going back without comparing the address, not turning a page opened by its address, and "Solution" left enabled.
- Removing the class `turned`, which only sets the border colour, isn't caught by the unit tests. That is part of the look.

**Design and comments**
- The interfaces follow the plan: `onBack`, `turned` and the `Navigation`. No decision is missing.
- I found no untrue comment in `src/`.

## Outcome

Only the spec and a test changed, so there is no second round.

1. Fixed in e1a51ce: Menu.04 says that a page opened by its address adds an entry. A test types the address while the open Puzzle shows.
2. Kept: it couldn't be made to happen, and the other buttons still work.
3. Kept: the browser goes back before a person can click again.
4. Kept: the commits are not rewritten.
