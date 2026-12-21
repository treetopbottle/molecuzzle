# Review of plan 21, step 3

Commit reviewed: `b972c37` "docs: the panel and the Puzzles list in the new order of the UI spec", compared with its parent `918b819`. For all the moves of Stage 1 together, `docs/spec/ui.md` was also compared with `10eb00b`, the version before the plan started.

## Findings

No findings.

## What was checked

### Step 3

- **Links:** `check-links.sh`, run in a separate worktree, prints no wrong link. It counts 31 rules and 32 links. The parent has 31 rules and 31 links. The new link is the one from the Panel to Page.01.
- **Text:** The sorted diff of `docs/spec/ui.md` shows only these changes:
  - `### Input`, `## Panel` and `### List` are gone. `### Puzzles list` is new. The heading `### Panel` was there already.
  - Three links go to `#puzzles-list` instead of `#list`. They are in Page.02, in the Header and in List.01.
  - "The order of its parts is in [Page.01](#page)." is new. The Design allows this link.
  - There are two fewer blank lines.
- **Whole rules and examples:** The sorted diff compares single lines, so each rule and example was also compared as one block, with its bullets or code. Apart from the anchors, the new sentence is the only difference. So no rule or example is lost, repeated or reworded, and no bullet or code block ended up under another rule or example.
- **Order of the rules:** This is what the Design says.
  - Panel: Panel.01 to Panel.06, Input.03, Input.05.
  - Puzzles list: List.01, List.03.
- **Order of the examples:** Each example is in the section of the first rule it names, after the rules. In the Panel, the examples of the Panel rules come before those of the Input rules. The example of Input.05 comes before the one of Input.03, as it did before the move. The Design sets no order for this. The example of List.01 and List.02 is in the Puzzles list, and the Header links to it.
- **Links outside `ui.md`:** The anchor of List.03 in decision 0039 is right. Nothing else in `docs/decisions.md` changed. Outside the plans, no link to `ui.md#list`, `#input`, `#messages` or `#solution` is left.
- **Scope:** The commit changes two files, both in `docs/`. It matches decision 0044 and makes no new choice that needs a decision. `git diff --check` is clean.

### Stage 1 moves together

- **Counts:** Both versions have 31 rules, 26 examples and 11 screenshots.
- **Text:** Compared as blocks and without the anchors, the only new text is the headings and the two link sentences in the Header and the Panel. The status table now follows Messages.01 instead of Messages.02, as the Design says.
- **Places:** Each rule is in the section that the Design's table gives it, and in that order. Each example is in the section of the first rule it names, and each screenshot is still with its example.
- **Headings:** The sections and their levels are those of the Design's table.
- **Still to come:** The map and the sentence on the two views are not in `ui.md` yet. Step 4 adds them.

### Not repeated

`npm run check` was not run again, as asked. The step has no tests commit, so there were no new tests to see fail. The Markdown was checked by reading the source, not by rendering it.
