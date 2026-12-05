# Review of Atoms that can't be clicked

Commits reviewed: 598a65d (test and spec) and 4f607e5 (fix). They have no plan. The user asked that only the Slots can be clicked, not the Atoms.

## Checks

- **Commands.** At 4f607e5, `CHROMIUM_PATH=/usr/bin/chromium npm run check` passes, with 50 end-to-end and 13 screenshot tests.
- **New test.** In a separate worktree at 598a65d, the Input.06 test fails with "C 1,1 to C 2,1: single bond" instead of "no bond".

## Findings

1. **should fix**, tests/e2e/bonding.spec.ts:19: Input.06 says that tapping an Atom changes no Bond, but no test taps an Atom. The new test only uses the mouse. The `phone` project in `playwright.config.ts` doesn't run `bonding.spec.ts`, so a tap test belongs in `tests/e2e/phone.spec.ts`.
2. **should fix**, docs/spec/ui.md:126: No test covers "Pointing at an Atom doesn't highlight a Slot". The claim follows from the CSS. A test could point at the end of a Slot under a ball and check that the Slot's line keeps its colour.
3. **should fix**, docs/spec/ui.md:126: Input.06 has no example. `docs/spec/README.md` says that a rule has an example and an id.
4. **should fix**, src/ui/style.css:64 (where the line was removed): The fix makes the target of a short Slot much smaller, and no decision records this cost.
   - Between two neighbouring Atoms, the part that can be clicked drops from 84 units to about 40.
   - On a phone with a Grid of 5 columns, that is about 69 px before and 33 px after. The width stays about 18 px.
   - On a computer, it is 105 px before and 50 px after.
   - These sizes are calculated from the code and decision 0019. They were not measured on a device.
   - A short decision should keep the why, the cost and the alternatives. One alternative is that only the middle of a ball blocks clicks.
5. **note**, docs/spec/ui.md:126: "Tapping an Atom doesn't change any Bond" may not hold for a finger near the edge of a ball. Some mobile browsers move an imprecise tap to a clickable element close by. This was not verified. It needs a try on a real phone.
6. **note**, src/ui/board.ts:76: Only a Slot stops the browser's context menu. Before the fix, a right-click on the middle of an Atom made a Bond weaker and showed no menu. Now it opens the browser's menu. A long press on a phone may do the same, which was not verified. If the menu is unwanted, the spec should say so.
7. **note**, docs/decisions.md:262: Decision 0019 rejects smaller cells because "the Atoms get too small to tap". A tap on an Atom now does nothing. With smaller cells, the Slots between the balls would get too short to tap.
8. **note**, tests/e2e/bonding.spec.ts:26: The test only expects "no bond", which is also the state at the start. It would still pass if the clicks missed the page. A last click on the visible part of a Slot, expecting a Bond, would prevent that. The test also tries only a Carbon ball and Slots along a column.

## Outcome

1. Kept: the user asked to fix only findings 6 and 7.
2. Kept: the user asked to fix only findings 6 and 7.
3. Kept: the user asked to fix only findings 6 and 7.
4. Kept: the user asked to fix only findings 6 and 7.
5. Kept: the user asked to fix only findings 6 and 7.
6. Fixed in 3d44a7f and f60b78c: right-clicking an Atom on the Board opens no menu. A long press on a phone was not tried.
7. Fixed in aa42812: a note on 0019 says that the reason is now about the Slots.
8. Kept: the user asked to fix only findings 6 and 7.

The [second review](review-2.md) covers the fixes.
