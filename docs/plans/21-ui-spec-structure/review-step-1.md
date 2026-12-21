# Review of plan 21, step 1

Commit reviewed: `77c81f3` "docs: the page and the solution view in the new order of the UI spec", compared with its parent `844c891`.

## Findings

No must fix or should fix.

1. **note** `docs/plans/21-ui-spec-structure/README.md:71`: The Design allows "a sentence on the two views" as new text in Stage 1, but no step says where or when it is added. This commit doesn't add it, which is not an error in step 1. Step 4 only names the map. Add the sentence with the map in step 4, or it may be forgotten.

## What was checked

- **Links:** `check-links.sh`, run in a separate worktree, prints no wrong link. It counts 31 rules and 31 links. The parent has 31 rules and 30 links. The new link is the one from the Header to List.01.
- **Text:** The sorted diff of `docs/spec/ui.md` shows only these changes:
  - `### Page`, `## Solution` and `### Solution` are gone. `### Header` and `## Solution view` are new.
  - Two links go to `#solution-view` instead of `#solution`.
  - "Its example is with [List.01](#list)." is new. The Design allows this link.
  - There is one more blank line.

  So no rule or example is lost, repeated or reworded.
- **Places of the rules:** Page.01–02 are under Page, Layout.01 under Layout, List.02 under Header and Solution.01–06 under Solution view. Layout.02 is the last rule of the Board. This is what the Design says.
- **Places of the examples:** The example of List.01 and List.02 stays with the list. The example of Solution.01 and Input.02 stays in the solution view. The examples of Page.01, Page.02 and Layout.01 stay with their rules.
- **Links outside `ui.md`:** The anchors of List.02 in decision 0022, Solution.01 and Solution.06 in decision 0035, and Solution.01 in Help.01 of `puzzle.md` are right. Nothing else in those two files changed. Outside the plans, no link to `ui.md#solution` is left.
- **Scope:** The commit changes three files, all in `docs/`. It matches decision 0044 and makes no new choice that needs a decision.
- **Not repeated:** `npm run check` was not run again, as asked. The step has no tests commit, so there were no new tests to see fail.

## Outcome

1. Fixed in 29e100f: step 4 adds the sentence with the map.
