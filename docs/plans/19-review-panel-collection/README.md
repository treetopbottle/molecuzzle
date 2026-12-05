# Review of the Collection and what a tutorial Puzzle teaches in the panel

Commits reviewed: f493abc (test), a5caf3b (feat) and 203d9e5 (docs, backlog). They have no plan. They do the backlog items "The Collection of the open Puzzle in the panel" and "A line per Puzzle of Everyday molecules that says what it teaches", and drop "A count per Collection" from the backlog, as the user asked. 59c286b, in between, belongs to plan 18.

## Checks

- **Commands.** In a separate worktree at a5caf3b, `CHROMIUM_PATH=/usr/bin/chromium npm run check` passes 544 unit, 48 end-to-end and 13 screenshot tests. At f493abc the new and changed tests fail as they should.
- **Screenshots.** `panel-mystery.png`, `page-start.png` and `page-phone.png` show the Collection and difficulty with the "New:" line under it. `panel-solved.png` and `page-solved.png` show Puzzle 18 with no "New:" line.
- **Rules and tests.** Panel.01, Panel.06 and Puzzle.11 each have tests whose expected results follow the spec's examples. The schema has `teaches`.
- **Decision 0041** keeps a Why, a Cost and Alternatives, and it is true of the code.
- **Backlog.** The three lines asked for are removed.

## Findings

1. **should fix**, docs/spec/ui.md:17: Page.01 lists what the panel shows, in order, so the actions stay in view on a phone. It still says "its difficulty" and has no entry for the "New:" line.
2. **should fix**, docs/decisions.md:346: 0027 still says the panel shows "Difficulty <d>". It has no note on 0041.
3. **should fix**, tests/e2e/screenshots.spec.ts:47: the test of `panel-mystery.png` names Panel.01, Panel.02 and Panel.04. The spec's example names Panel.05 and Panel.06 too, and this is the only screenshot of the "New:" line.
4. **should fix**, docs/spec/ui.md:198: the first sentence of Panel.06 has two commas besides the rule ids. Its "such as" reads as an example of the Collection and difficulty.
5. **note**, docs/spec/ui.md:191: "And d is its difficulty" reads like a fragment.
6. **note**, docs/spec/schemas.md:15: "if and only if" isn't plain English.
7. **note**, docs/spec/puzzle.md:26: "the table's Teaches column" doesn't say which table.
8. **note**, src/ui/api.ts:39: the comment on `CollectionInfo` names only the Puzzles list, but the panel uses it too.
9. **note**, src/ui/panel.ts:3: a line of the header comment is 101 characters.
10. **note**, src/puzzle/puzzles.ts:1-12: the header comment doesn't say that a Puzzle of Everyday molecules needs `teaches`.

## Outcome

1. Fixed in 9dc0cc0: Page.01's list has "its Collection and difficulty", then "what it teaches, if it is in Everyday molecules".
2. Fixed in 9dc0cc0: 0027 is partly superseded by 0041, which adds the Collection to its line.
3. Fixed in 9dc0cc0: the test names Panel.01, Panel.02, Panel.04, Panel.05 and Panel.06.
4. Fixed in 9dc0cc0: the example of Panel.06 is a sentence of its own.
5. Fixed in 9dc0cc0: "The number d is its difficulty".
6. Fixed in 9dc0cc0: "only a Puzzle of Everyday molecules has `teaches`, and each of them has it".
7. Fixed in 9dc0cc0: "the Teaches column of its table".
8. Fixed in 9dc0cc0: the comment names the Puzzles list and the panel.
9. Fixed in 9dc0cc0: the header comment wraps at 80.
10. Fixed in 9dc0cc0: the header comment of `puzzles.ts` says a Puzzle of Everyday molecules has `teaches`.
