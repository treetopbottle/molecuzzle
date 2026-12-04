# Review of step 1 of plan 14

Commits reviewed: 7acdbb3 (`docs: Show solution opens a view of its own, in the spec, the narrative and decision 0015 (plan 14)`)

I checked each change against the plan's "Spec changes" in docs/plans/14-solution-screen/README.md. The wording matches the plan, item by item:

- Bond.10, Help.01, Help.02 and their example
- GlobalProgress.05 (paragraph removed, example and title replaced) and GlobalProgress.07 (sentence and example removed)
- Page.01, Board.01, Input.02 and Input.03, with Input.04 removed and Input.05 kept
- Messages.01 (the Help reference, the green sentence and the `revealed` row)
- Panel.02, Panel.03, and the six Solution rules with their four examples
- The narrative and decision 0015's status line

The only difference is that the screenshot example drops "at 1280×800". That is fine, because ui.md:5 already gives that size for every screenshot.

The facts in the examples match `src/puzzle/puzzles.ts` and the puzzle table:
- Serine is Puzzle 8, Difficulty 12, C₃H₇NO₃, with NH₂ at 1,1 and CH at 2,1.
- Glycine is 3 by 2, and its four solution Bonds are named with the element symbols, as `board.ts` names them.
- Prostaglandin E2 is Puzzle 30 of 30.
- Acetic acid's `[[1,2,1]]` is right.

The links and anchors work:
- `ui.md#solution` goes to the new `## Solution`, the same way `#board` and `#panel` do.
- `../decisions.md#0035`, `#check`, `#layout` and `#page` exist.

The new `## Solution` section comes after `## Panel` (which ends with List), at the end of ui.md, as the plan asks. That is a sensible place.

A grep of docs/spec/, docs/decisions.md and README.md finds no rule that still mentions `revealed`, Input.04 or a solution shown on the Board. Some decision bodies still describe the old behaviour: 0004 (decisions.md:96), 0015 (:206, :208) and 0031 (:383 to :387). This is fine, because their status lines now say they are superseded or partly superseded, as decisions.md:5 requires. Decision 0008 (decisions.md:140, "the one Show solution shows") is still true.

As asked, I didn't run the test suites. Only docs changed, and no test reads the spec's prose.

## Findings

1. **should fix**: docs/spec/ui.md:70 (Board.01). The new sentence "Each point of the Grid is a small dot." sits between the Atom sentence and "Its hydrogens ([Puzzle.07]…) are small white balls with an H." So "Its" now seems to point to "Each point of the Grid" instead of to the Atom. The rule then reads as if Grid points have hydrogens. This follows the plan word for word ("after the first", docs/plans/14-solution-screen/README.md:69), so the plan's wording causes it. Possible fixes:
   - Move the sentence after the last sentence of Board.01 ("…a triple Bond three lines."), or before "An empty Slot is drawn as a dotted line."
   - Or change "Its hydrogens" to "An Atom's hydrogens".

   It also helps to say whether the dot shows under an Atom's ball or only where there is no Atom. Step 2's test (plan :168) expects one dot for each point of the Grid.

2. **note**: docs/spec/ui.md:240. The image `screenshots/solution.png` doesn't exist yet: docs/spec/screenshots/ has no `solution.png`. So the spec shows a broken image until step 3 makes the file. The plan accepts this (step 1, plan :165), and no check reads the Markdown links, so nothing fails.

3. **note**: docs/spec/ui.md:232 (Solution.02) says "grid points" in lower case. Board.01 (ui.md:70) says "point of the Grid", and docs/spec/README.md:52 says "Grid point". CONTRIBUTING asks for domain terms exactly as the spec defines them, so "Grid points" would be consistent. This comes from the plan's wording (:82).

4. **note**: docs/decisions.md:204. The new status sentence "Since [0035](#0035), Show solution doesn't change the Puzzle Progress, so there is no shown solution to keep." has two commas, and CONTRIBUTING's style allows at most one. It also doesn't use the "Partly superseded by NNNN" form that decisions.md:5 describes, though 0004's status line (:94) mixes forms in the same way. A split would fix the commas: "Since [0035](#0035), Show solution doesn't change the Puzzle Progress. There is no shown solution to keep."

5. **note**: tests still use rule ids and behaviour that the spec no longer has, until later steps change them. This is planned, and steps 3 and 4 list each of these places:
   - `Input.04` in tests/unit/ui/ui.test.ts:81 and :91
   - `revealed` in tests/e2e/check.spec.ts:54
   - Help.01 and Help.02 tests that expect `revealed`, in tests/unit/puzzle/game.test.ts:385 and :394

## Outcome

1. Fixed in 0ee19c4: Board.01 says "Each Grid point has a small dot. An Atom's ball covers its dot." before the sentence on empty Slots. The plan's Spec changes say the same.
2. Kept: step 3 makes `solution.png`, as the plan says.
3. Fixed in 0ee19c4: Solution.02 says "no dots on the Grid points", in the spec and the plan.
4. Fixed in 0ee19c4: the sentence is split. The status line keeps its form, like 0004's.
5. Kept: steps 2 to 4 change these tests, as the plan lists.
