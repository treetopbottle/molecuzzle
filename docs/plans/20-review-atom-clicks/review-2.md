# Review of right-clicking an Atom

Commits reviewed: 3d44a7f (spec and test), f60b78c (fix) and aa42812 (decision note). They fix findings 6 and 7 of the [first review](README.md).

## Checks

- **Commands.** At aa42812, `CHROMIUM_PATH=/usr/bin/chromium npm run check` passes, with 824 unit and component tests, 51 end-to-end and 13 screenshot tests.
- **New test.** In a separate worktree at 3d44a7f, only the new test fails, with "opened" instead of "stopped".

## Findings

1. **note**, src/ui/board.ts:87: The drawing of a solution keeps the browser's menu, but no test checks this. `docs/spec/ui.md:126` only implies it with "on the Board", and Solution.02 says nothing about the menu. No decision records why the Board and the drawing differ.
2. **note**, docs/decisions.md:256: In "So its reason against smaller cells", the word "its" is unclear. A reader may not see that it means decision 0019.

## Outcome

1. Kept: Input.06 is about the Board. The drawing of a solution has no right-click to miss, so it was left as it is.
2. Fixed in the commit that adds this line: the note says "this decision's reason".
