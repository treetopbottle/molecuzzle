# Review of plan 21, step 2

Commit reviewed: `2cde8fc` "docs: the Board, the status box and the message in the new order of the UI spec", compared with its parent `0a3d71e`.

## Findings

No findings.

## What was checked

- **Links:** `check-links.sh`, run in a separate worktree, prints no wrong link. It counts 31 rules and 31 links, the same as the parent.
- **Text:** The sorted diff of `docs/spec/ui.md` shows only these changes:
  - `## Board` and `### Messages` are gone. `## Play view`, `### Status box` and `### Message` are new.
  - The link to Board.05 in Page.01 goes to `#status-box` instead of `#board`.
  - There are three more blank lines.

  Git's diff with moved lines marked agrees: every other changed line is a moved line. Each of the 31 rule ids is defined once, before and after. So no rule or example is lost, repeated or reworded.
- **New text:** Only the three headings are new. The sentence "The Board is the drawing of the open Puzzle with its Puzzle Progress." moved as it was, to under `### Board`.
- **Order of the rules:** This is what the Design says.
  - Board: Board.01 to Board.04, Input.01, Input.02, Input.06, Layout.02.
  - Status box: Messages.01 with its table, then Board.05.
  - Message: Messages.02.
- **Order of the examples:** Each example is in the section of the first rule it names, after the rules. In the Board, the examples of the Board rules come before the example of Input.01 and Input.02. In the status box, the example of Messages.01 comes before the example of Board.05.
- **Markdown:** This was checked by reading the source, not by rendering it. The status table comes directly after Messages.01, with a blank line on each side. Board.05 then starts a new list. The code blocks are closed, and each one is still under its own example line. `git diff --check` is clean.
- **Links outside `ui.md`:** The anchors of Input.06 in decision 0019, Board.05 in decision 0025, and Input.01 and Input.02 in decision 0034 are right. Nothing else in `docs/decisions.md` changed. Outside the plans, no link to `ui.md#input` or `ui.md#messages` is left.
- **Temporary section:** `### Input` has only Input.03 and Input.05 with their two examples. Step 3 moves them to the panel.
- **Scope:** The commit changes two files, both in `docs/`. It matches decision 0044 and makes no new choice that needs a decision.
- **Not repeated:** `npm run check` was not run again, as asked. The step has no tests commit, so there were no new tests to see fail.
