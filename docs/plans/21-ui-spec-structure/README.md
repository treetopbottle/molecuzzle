# Plan 21: Organize the UI spec by views and components

Status: Done (2026-12-21)

Asked by the user, not from the backlog. `docs/spec/ui.md` is ordered by feature. To find all that the spec says about one part of the page, such as the panel, you have to read several features. This plan puts each rule under the part of the page that it is about, and then makes the hardest rules easier to read.

## Scope

Covers all 31 rules of `docs/spec/ui.md`: Page.01–02, Layout.01–02, Board.01–05, Input.01–03, Input.05–06, Messages.01–02, Panel.01–06, List.01–03 and Solution.01–06.

- Stage 1 moves whole rules. Stage 2 changes the wording of Board.01, Board.04, Panel.01 and Input.02.
- A rule keeps its id and its meaning. No rule is added, removed, split into two or joined with another.
- Links to the moved rules change in `docs/spec/ui.md`, `docs/spec/puzzle.md` and `docs/decisions.md`. `docs/spec/README.md` explains the new order.

Left out:

- Any change to the UI, the code, the tests or the screenshots.
- The order of `puzzle.md` and `storage.md`. They have no parts of a page to order by.
- Finished plans. They are history. Some name the old sections.

## Design

### The new order

The page has two views, the play view and the solution view ([decision 0035](../../decisions.md#0035)). "Page" stays the word for both together. Each rule goes whole to one section ([decision 0044](../../decisions.md#0044)):

| Section | Anchor | Rules, in this order |
|---|---|---|
| `## Page` | `#page` | Page.01, Page.02 |
| `### Layout` | `#layout` | Layout.01 |
| `### Header` | `#header` | List.02 |
| `## Play view` | `#play-view` | none, only its components |
| `### Board` | `#board` | Board.01, Board.02, Board.03, Board.04, Input.01, Input.02, Input.06, Layout.02 |
| `### Status box` | `#status-box` | Messages.01 with its table, Board.05 |
| `### Message` | `#message` | Messages.02 |
| `### Panel` | `#panel` | Panel.01 to Panel.06, Input.03, Input.05 |
| `### Puzzles list` | `#puzzles-list` | List.01, List.03 |
| `## Solution view` | `#solution-view` | Solution.01 to Solution.06 |

- **Header:** it shows on both views, so it is under Page.
- **Status box:** the box below the Board, with the status line and the counts line.
- **Message:** "Bonds can't cross." shows near the top of the page for a moment. It isn't in the status box.
- **Input.02:** it is about the keys on a Slot and also about Ctrl+Z. It goes with the Board, as most of it is about Slots.
- **Solution view:** it has no components of its own. Solution.01 covers the heading, the drawing and the card together, so a section for the card would have no rule.

### Order in a section

A section has its rules first and then its examples, as now. The rules of one feature stay together, in the order of their numbers. The feature with the name of the section comes first. The status box follows the page instead: the status line is above the counts line.

An example goes to the section of the first rule it names. So the example of List.01 and List.02 goes to the Puzzles list, and the example of Solution.01 and Input.02 goes to the solution view. The Header links to its example.

### What stays in its rule

- The order of the panel stays in Page.01. The Panel section links to it.
- The width of 820 px stays in both Layout.01 and Solution.01. Layout.01 says where the panel goes and Solution.01 says where the card goes. Solution.01 already links to Layout.01.

So each test still has the right rule id in its name.

### The map

The intro of `ui.md` gets a table of the views and components, with links to the sections. For each one it says in a few words what it is and which rules give its screen-reader names. The names themselves stay only in the rules.

### New text in Stage 1

Only these are new: the headings, the map, a sentence on the two views, and the links from the Panel to Page.01 and from the Header to its example. All other text moves as it is, apart from the anchors in its links.

### The wording in Stage 2

- **Board.01** becomes bullets: the Atoms, their hydrogens and halogens, the Grid points, and the Slots and Bonds. A table gives each Element its colour. It has no valences, as those are in the [table of valences](../../spec/puzzle.md#bonding).
- **Board.04** keeps its three bullets. The bullet on the Atoms gets a list of its own for the parts of the name.
- **Panel.01** becomes bullets: the number with ‹ and ›, the solved mark, and the Collection with the difficulty.
- **Input.02** becomes a table with the columns key, play view and solution view. The table is the rule, so it replaces the sentences. It shows that Ctrl+Z and Cmd+Z do nothing on the solution view. Its row for Escape only links to Solution.03. A cell has a dash if no rule gives the key an action there.

## Steps

No step has a split into tests and implementation. The behaviour and the rule ids stay the same, so the tests that exist cover each step. Each step is one commit and updates the links to the rules it moves.

### Stage 1: Structure

1. **The page and the solution view.** `[DONE]` ([review](review-step-1.md)) Page.01–02, Layout.01–02, List.02, Solution.01–06. Make `## Page` with Layout and Header, and `## Solution view`. Layout.02 moves to the Board. Links to change outside `ui.md`: decisions 0022 (List.02) and 0035 (Solution.01, Solution.06), and Help.01 in `puzzle.md` (Solution.01).
2. **The Board, the status box and the message.** `[DONE]` ([review](review-step-2.md)) Board.01–05, Input.01–02, Input.06, Messages.01–02. Make `## Play view` with these three components. Links to change outside `ui.md`: decisions 0019 (Input.06), 0025 (Board.05) and 0034 (Input.01, Input.02).
3. **The panel and the Puzzles list.** `[DONE]` ([review](review-step-3.md)) Panel.01–06, Input.03, Input.05, List.01, List.03. Links to change outside `ui.md`: decision 0039 (List.03).
4. **The map.** `[DONE]` ([review](review-step-4.md)) No rule ids. Add the map and the sentence on the two views to the intro of `ui.md`. In `docs/spec/README.md`, say that `ui.md` is ordered by view and component, that the first part of a rule's id is its feature, and that the feature can differ from the section.

Review Stage 1 before Stage 2 starts.

### Stage 2: Wording

5. **The Board.** `[DONE]` ([review](review-step-5-7.md)) Board.01, Board.04. Also remove Board.05 from the examples of `board.png` and `board-glucose.png`, as these screenshots don't show the counts line.
6. **The panel.** `[DONE]` ([review](review-step-5-7.md)) Panel.01.
7. **The keys.** `[DONE]` ([review](review-step-5-7.md)) Input.02.
8. **Finish.** `[DONE]` ([review](review-decisions.md)) No rule ids. Review Stage 2 and the decision. Then set `Status: Done` in the plan and the table.

## Checks

After every step:

- `npm run check` passes and no screenshot changes.
- `sh docs/plans/21-ui-spec-structure/check-links.sh` prints no wrong link and still counts 31 rules. No test reads these links. The number of links may only grow.
- `git diff --stat` shows only files in `docs/`.

After every step of Stage 1, this command in Bash shows only headings, changed anchors and the text of [New text in Stage 1](#new-text-in-stage-1). So no rule or example is lost, repeated or reworded:

```sh
diff <(git show HEAD:docs/spec/ui.md | sort) <(sort docs/spec/ui.md)
```

Run it before the commit.

After every step of Stage 2, compare each changed rule with its old text, sentence by sentence. Each fact is still there and no fact is new.
