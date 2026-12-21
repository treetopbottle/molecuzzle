# Review of the decisions of plan 21

Commits reviewed: `718fe3a` to `e0f64c8`, all commits after `10eb00b`. The last one is "docs: Input.02 as a table of keys for both views". Line numbers are of `e0f64c8`.

## Findings

No must fix.

1. **should fix** `docs/decisions.md:650`: This cost of decision 0044 isn't true: "Links to moved rules in finished plans no longer go to the right section." Finished plans have only three links to `ui.md`, and this plan breaks none of them:
   - `docs/plans/02-components/README.md:9` links to the file, without a section.
   - `docs/plans/14-solution-screen/README.md:7` links Layout.01 to `#layout`. The rule is still there.
   - `docs/plans/14-solution-screen/README.md:35` has `ui.md#solution` in a quoted rule. That path never worked from the plan's folder.

   What does change is that finished plans and reviews name old sections in words, such as `docs/plans/14-solution-screen/review-step-1.md:23`. The cost can say that or go. The plan's Scope makes the same claim (`docs/plans/21-ui-spec-structure/README.md:19`).

2. **should fix** `docs/decisions.md:636` and `:65`: The title says "ordered by view and component". In this project a component is Puzzle, Storage or UI ([0011](../../decisions.md#0011)). `docs/spec/README.md:5` uses the word that way: "one file per component". So the title can be read as an order by those three. The decision's own text and `docs/spec/README.md:15` say "part of the page", which is clear. Use that in the title and in the index.

3. **should fix** `docs/plans/21-ui-spec-structure/README.md:99`: `check-links.sh` is the only check that a link to a UI rule goes to the section that has the rule. The plan says that no test reads these links. After this plan, a rule's id no longer tells its section, so a wrong link is easier to make. Outside plan 21 nothing names the script, so it will be forgotten in a finished plan. Move the check into the tests or `scripts/`, or add that to the backlog in `docs/plans/README.md`.

4. **should fix** `docs/plans/21-ui-spec-structure/README.md:48` and `:50`: The way to add to `ui.md` is only in the plan:
   - The rules of one feature stay together in a section, in the order of their numbers. The feature with the name of the section comes first.
   - An example goes to the section of the first rule it names.

   `docs/spec/README.md:15` says only that a part of the page has a section. Neither the spec nor decision 0044 says how a new rule gets its id. Four features now have rules in two sections: Board, Input, Layout and List. Messages has one rule in each of two sections, and neither section has its name. So it isn't clear whether a new rule for the header would be List.04 or Header.01. Say this briefly in `docs/spec/README.md`. If the choice of the id isn't obvious, add its reason to 0044.

5. **note** `docs/decisions.md:649`: The example is still true but no longer complete. Since `e0f64c8`, Input.02 also has a column for the solution view. So this rule in the Board's section is about both views, which is a stronger example of the cost.

6. **note** `docs/decisions.md:59`: Decision 0044 is under "Testing and publishing", described as "How changes are checked and shared." The order of the spec is neither. It is still the best of the three categories, as 0013 is also about the spec. The description could become "How changes are specified, checked and shared."

## What was checked

- **Decision 0044:**
  - It has a why, a cost and alternatives. Its first paragraph says what was chosen, as in the other decisions, and the rest gives reasons.
  - Its other claims match the spec. Input.03 is under the panel, List.02 is under the header, and `puzzle.md` and `storage.md` have a section per feature.
  - It is in the index, and its entry is in number order.
  - Apart from finding 2, the style is fine. "The user asked for it" is also used in 0042.
- **Other decisions:** Only anchors changed, in 0019, 0022, 0025, 0034, 0035 and 0039. Each new anchor goes to the section that has the rule. The links that didn't change, such as Layout.01 in 0019 and Panel.01 in 0027 and 0041, are also right.
- **What the decisions say about the UI:** None of the decisions that link to `ui.md` describes it wrongly now. The new table of Input.02 agrees with 0034: Backspace, Delete and `-` work as a right-click, and Input.01 says that this makes a triple Bond on an empty Slot. It also agrees with `src/ui/ui.ts:63-67` and `src/ui/board.ts:79`.
- **Links:** `check-links.sh` prints no wrong link and counts 31 rules and 49 links. All other relative links in the Markdown files were also checked with a script. The only broken ones are in plans and their reviews, mostly in quoted text.
- **Number of links:** It went from 52 after step 4 to 49. The fix in `1492495` took five links out of the map, and Input.02 added two. No link to a rule was lost.
- **Choices without a decision:** The Design and the outcomes of the five reviews have no other choice that needs one. The map, the table of colours and the table of keys are ways to write the spec. Messages.01 already had a table as part of a rule.
- **Leftovers:** The missing rules for the names of ‹ and › are in the backlog. The tags in `narratives.md` were kept on purpose, and the TODO in that file covers them.
- **Not checked:** `npm run check` was not run, as the plan changes only files in `docs/`. The wording of Stage 2 was not compared sentence by sentence with the old rules, as that belongs to the review of Stage 2.

## Outcome

1. Fixed in af767d7: the cost says that finished plans and their reviews name old sections. The plan's Scope says so too.
2. Fixed in af767d7: the title and the index say "part of the page".
3. Fixed in af767d7: a test for these links is in the backlog. The plan itself changes no tests.
4. Fixed in af767d7: `docs/spec/README.md` says how to add a rule to `ui.md`. Decision 0044 gives the reason for the id of a new rule.
5. Fixed in af767d7: the example says that Input.02 is about both views.
6. Fixed in af767d7: the category is "How changes are specified, checked and shared."
