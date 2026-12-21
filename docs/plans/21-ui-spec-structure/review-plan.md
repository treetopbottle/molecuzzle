# Review of plan 21: Organize the UI spec by pages and components

Commits reviewed: `7226630` (`docs: plan 21, organize the UI spec by pages and components`). It adds the plan and its row in `docs/plans/README.md`. The spec was read as committed, `git show HEAD:docs/spec/ui.md`. Line numbers of `ui.md` are of that version.

The committed `ui.md` has 31 rules, 26 examples and 11 screenshots. All the rule ids that the plan names exist. `npm run check` was not run, because the commit changes only plan files.

## Findings

1. **must fix**, `docs/plans/21-ui-spec-structure/README.md:15`: The plan has no Design. Its main result, the list of components and which rule goes where, is "a first guess" that step 1 works out later. So this review can't check that nothing is lost. `write-a-plan.md` asks for the design in the plan. The plan needs a table with all 31 rules and their new place. These have no stated place now:
   - Page.02, which is about the Board, the panel and the list together
   - Input.01, Input.02, Input.05 and Input.06. Only Input.03 is placed. Input.02 covers both the Slots and Ctrl+Z on the whole play view.
   - Board.05, the counts line. It is in the box under the Board with the status line (`src/ui/index.html`, `#note`), not on the Board.
   - Solution.03 to Solution.06 (back, next, focus, reload). They are about the whole view, not about the Drawing or the Card.
   - The heading "The solution of Puzzle <n>" of Solution.01. In `index.html` it is outside both the drawing and the card.

2. **must fix**, `docs/plans/21-ui-spec-structure/README.md:16`: Step 2 can't be done as written. It splits each component into what it shows, states, interaction, names and examples. Many rules cover several of these at once. List.01 says what a button shows, its solved state, its name and what a click does (`ui.md:232`). Panel.01 and Board.05 are alike. To fit the parts, such a rule must be cut up, but Stage 1 keeps the wording and step 9 wants every rule id exactly once. Either drop the fixed parts or let a rule stay whole under its component.

3. **must fix**, `docs/plans/21-ui-spec-structure/README.md:17`: Steps 3 and 4 move text from one rule to another, which goes against "Rule IDs stay as they are" and "text moves, wording stays". The tests are named by rule id (`docs/spec/README.md`), so test names go wrong too, and the scope says that no code changes.
   - Step 3 takes the panel order out of Page.01. It doesn't say which Panel rule gets it. No Panel rule covers the order now, and a new rule isn't allowed. The test "Page.01 on a phone, the actions end within the screen" (`tests/e2e/phone.spec.ts:23`) checks a result of that order.
   - Step 4 puts the 820 px breakpoint in one place. It is in Layout.01 (`ui.md:59`) and in Solution.01 (`ui.md:274`), which also says where the card goes. If that moves to Layout.01, the Solution.01 tests at `tests/e2e/layout.spec.ts:14` and `tests/e2e/phone.spec.ts:43` have the wrong id.

   The plan should say which rule gets each text and which tests are renamed. Or it should leave the text in its rule and only link.

4. **should fix**, `docs/plans/21-ui-spec-structure/README.md:15`: The plan calls Play and Solution "pages". The spec has one page with two views, the play view and the solution view (`ui.md:3`, `ui.md:11`, [decision 0035](../../decisions.md#0035)). "Page" is also the name of the feature of Page.01 and Page.02. The new structure would then use one word for two things. Use "view".

5. **should fix**, `docs/plans/21-ui-spec-structure/README.md:15`: The Header is listed as a component of Play. It shows on both views. Page.01 says so, `index.html` has it outside both views, and `tests/e2e/check.spec.ts:72` checks the score on the solution view. It belongs above the two views, with List.02.

6. **should fix**, `docs/plans/21-ui-spec-structure/README.md:17`: "Messages go with the Status box" is only right for Messages.01. The message of Messages.02, "Bonds can't cross.", is a separate pop-up near the top of the page (`#toast` in `index.html` and `style.css:53`). It is not in the box under the Board. It needs its own component or a place under the Board.

7. **should fix**, `docs/plans/21-ui-spec-structure/README.md:23`: Step 9 checks that links work, but no step updates them, and the scope names only `ui.md`. Moving rules and renaming headings breaks anchors in `docs/decisions.md`:
   - `#input` on lines 256 and 424
   - `#layout` on line 260
   - `#list` on lines 295 (List.02, which moves to the Header) and 527
   - `#board` for Board.05 on line 325, if it moves to the Status box

   Links inside `ui.md` and in `docs/spec/puzzle.md` need the same check. `docs/plans/14-solution-screen/README.md` links to `#layout`, and finished plans stay as history. No test reads the links of `ui.md`, so `npm run check` passes with broken links. The plan should list the new anchors, add the other files to the scope and say how links are checked.

8. **should fix**, `docs/plans/21-ui-spec-structure/README.md:23`: The plan doesn't say where an example goes when its rules end up in different components. This happens with List.01 and List.02 (`ui.md:240`), and with Solution.01, Solution.03, Solution.05 and Input.02 (`ui.md:285`). It also happens with Board.01, Board.02 and Board.05 (`ui.md:81` and `ui.md:85`), if Board.05 moves. "Exactly once" needs a rule for this, such as: the example goes with its first rule.

9. **should fix**, `docs/plans/21-ui-spec-structure/README.md:27`: "Split the dense rules into short ones" reads as making new rules, which the scope forbids. Say whether step 10 splits a rule into sentences or bullets under the same id, or gives it new ids. New ids also need tests.

10. **should fix**, `docs/plans/21-ui-spec-structure/README.md:28`: The table of Elements with colour and valence repeats the table of valences in `docs/spec/puzzle.md` (Bonding). The valence is a rule of the Puzzle component, and Panel.05 already links to that table. Two copies can drift apart. Put only the colours in the new table and link the valences.

11. **should fix**, `docs/plans/21-ui-spec-structure/README.md:29`: Step 12 contradicts itself and the stage it is in. It collects the names in one part per page, but "the rules stay where they are". Board.04 is nothing but names, so either it moves or the names are there twice. Step 2 already gives each component its own "names" part. Stage 2 is also meant to keep the structure, and a new part per page changes it.

12. **should fix**, `docs/plans/21-ui-spec-structure/README.md:30`: The keyboard table repeats Input.02 and Solution.03, and the plan doesn't say which text counts. `docs/spec/README.md` says that each feature lists its rules and that a rule has an id and a test. A table outside the rules has neither. Make it part of Input.02, or say that it only sums up the rules.

13. **should fix**, `docs/plans/21-ui-spec-structure/README.md:7`: `docs/spec/README.md` says that a rule's id is `<Feature>.<NN>` and that each feature lists its rules. After this plan, Input.03 is under the Panel, List.02 under the Header and Messages.01 under the Status box. The ids then no longer match their headings, and `ui.md` is ordered differently from `puzzle.md` and `storage.md`. No step updates `docs/spec/README.md`. The choice to organize by component and keep the old ids isn't obvious, so it needs a decision with its cost and alternatives.

14. **should fix**, `docs/plans/21-ui-spec-structure/README.md:5`: The Scope doesn't name the rule ids that the plan covers, as `write-a-plan.md` asks. The plan also covers no backlog item and doesn't say so. Plans 14 and 17 say that they were asked for directly. A sentence like that is enough.

15. **should fix**, `docs/plans/21-ui-spec-structure/README.md:21`: Step 7 leaves a choice open, "or note that IDs are stable and not ordered". The plan should choose. Two features are out of order now: Board.05 comes before Board.04, and Input.06 before Input.02. Once a component has rules of several features, such as Panel and Input.03, "ID order" also needs a meaning.

16. **note**, `docs/plans/21-ui-spec-structure/README.md:23`: Step 9 is a check on every step, not a step. It fits better under Checks. Step 8 writes a new intro in the stage where the "wording stays". Allow that exception in words.

17. **note**, `docs/plans/21-ui-spec-structure/README.md:3`: "Would live in `docs/plans/21-ui-spec-structure/README.md`" is left over from a draft. The file is there.

18. **note**, `docs/spec/ui.md:81`: This problem is older than the plan, but moving the examples touches it. The examples at lines 81 and 85 name Board.05, but `board.png` and `board-glucose.png` show only the Board and not the counts line. Their tests name only Board.01 and Board.02 (`tests/e2e/screenshots.spec.ts:21` and `:28`). Without the Board.05 tag, both examples stay whole with the Board.

19. **note**, `docs/plans/21-ui-spec-structure/README.md:18`: Layout.02 is about tapping a Slot, not about the layout. It fits better with Input.01 under the Board than in the shared layout part.

## Outcome

1. Fixed in cc9066c: the plan has a Design with a table that gives each of the 31 rules its section. The heading of Solution.01 stays in that rule.
2. Fixed in cc9066c: the fixed parts are gone. A rule stays whole in its section.
3. Fixed in cc9066c: the panel order stays in Page.01 and the 820 px stay in both rules. The sections only link, so no test is renamed.
4. Fixed in cc9066c: the plan says "views", also in its title. "Page" is both views together.
5. Fixed in cc9066c: the Header is under Page, with List.02.
6. Fixed in cc9066c: Messages.02 has its own section, Message.
7. Fixed in cc9066c: the table lists the new anchors, and each step names the links it changes outside `ui.md`. `check-links.sh` checks them. Finished plans stay as they are.
8. Fixed in cc9066c: an example goes to the section of the first rule it names.
9. Fixed in cc9066c: a rule gets bullets under the same id. No rule is added or split into two.
10. Fixed in cc9066c: the table has only the colours and links to the table of valences.
11. Fixed in cc9066c: the "Names" part is gone. The map in the intro says which rules give the names.
12. Fixed in cc9066c: the keyboard table is Input.02 itself. Its row for Escape only links to Solution.03.
13. Fixed in cc9066c: decision 0044 has the why, the cost and the alternatives. Step 4 updates `docs/spec/README.md`.
14. Fixed in cc9066c: the Scope names the rule ids, and the plan says that the user asked for it.
15. Fixed in cc9066c: the rules of one feature stay together, in the order of their numbers. The table gives the order of the features.
16. Fixed in cc9066c: step 9 is now under Checks, and the Design lists the new text that Stage 1 may add.
17. Fixed in cc9066c: the sentence is gone.
18. Fixed in cc9066c: step 5 removes Board.05 from both examples.
19. Fixed in cc9066c: Layout.02 goes to the Board, after the Input rules.
