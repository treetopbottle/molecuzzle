# Review of plan 18 and decision 0042

Commit reviewed: `59c286b`. While the review ran, another session committed `a5caf3b` and `203d9e5`, the implementation of [decision 0041](../../decisions.md#0041) and a backlog edit. The review read them only to look for conflicts. It was done by reading only, with no tests or scripts.

## Findings

No must fix.

1. **should fix**, `README.md:53`, `:76`, `:78`. Ethyl acetate, Alanine and Cysteine were Puzzles before and were taken out. Ethyl acetate and Alanine each had one loop closed on a CH₃. Cysteine was Serine's layout with S for O (the table of removed Puzzles deleted in `5e8e074`, and plan 07). [Decision 0032](../../decisions.md#0032) warns that a removed Puzzle can come back by mistake. Plan 17 said which ones came back on purpose. Plan 18 says nothing. It should say that these three return and why the old reasons no longer hold.
2. **should fix**, `README.md:18`, `:238`. Scope covers the examples and tests of Generate.06 to Generate.08, but step 2 names none of these rule ids.
3. **should fix**, `README.md:239-240`. Changes to the Generate tests are left to (b). Some are known now and belong in (a):
   - `tests/unit/puzzle/candidates-script.test.ts:78`: "a difficulty from 12 to 20 goes after Puzzle 28, Fluorouracil" no longer holds. Ethosuximide (16) joins Medicine cabinet, so Kojic acid (16) goes after it. The test needs a candidate from 11 to 15, or a new expectation. Line 142 expects the same old After.
   - Line 205: "already Puzzle 40" and "already Puzzle 18" get new numbers.
   - `docs/spec/puzzle.md`, Generate.08: "15 Malic acid" and "Puzzle 28, Fluorouracil" get new numbers.
4. **should fix**, `README.md:240`, `:38`. The long names are only checked by hand. Layout.01 says the page never scrolls sideways. "Dicyclohexylcarbodiimide" is one word of 24 letters, longer than any word in a current name. It shows in a 24px heading once the Puzzle is solved and on the solution card (`src/ui/style.css:22`, no wrapping rule). `tests/e2e/phone.spec.ts` never solves a Puzzle. The plan should add a phone test for the longest names in (a), and say what happens if one doesn't fit. The name decides the id that Global Progress stores, so settle it before it ships.
5. **should fix**, `docs/decisions.md:605`. "So the step up after the tutorial is smaller" doesn't follow. The tutorial goes up to 24. Kitchen and fruit starts at 8 and In the lab at 2, so both start with a step down. What 32 against 52 shows is that the second Collection no longer climbs as high.
6. **note**, `docs/decisions.md:609`. Without the swap, only Acetonitrile among Puzzles 12 to 45 would keep its number. But it is the Puzzle that most examples and tests use. The swap moves it to 27. That cost is worth stating. Otherwise 0042 keeps the why, the cost and the alternative.
7. **note**, `README.md:229`. Only Lactose is mentioned as sharing a formula. Fructose has the formula of Glucose too.
8. **note**, `README.md:38-44`. "Diazabicycloundecene is DBU" and "Dicyclohexylcarbodiimide is DCC" read as if DBU and DCC were the Puzzle names.
9. **note**, `README.md:46`. "Have no layout, so they can't be Puzzles" says more than the report shows. None of seeds 1 to 3 found a layout.
10. **note**, `README.md:30-34`. The plan doesn't record the choices for Molecules that could go in two Collections, such as Gamma-Aminobutyric acid.
11. **note**, `README.md:239`. The search terms miss some places: `toHaveLength(45)`, "are the 45", the Collection ranges and sizes (`tests/unit/app.test.ts:60-66`, `tests/unit/ui/ui.test.ts:207-213`, `tests/unit/puzzle/puzzles.test.ts:75-83`), `index).toBe(39)` (`app.test.ts:50`) and "28 Fluorouracil". `tests/e2e/phone.spec.ts:29` and `:42` call Puzzles "the widest" or "with the most Atoms". After the plan that may no longer be so.
12. **note**, `README.md:243`. Step 3 only sets the status. [Finish a plan](../../workflow/finish-a-plan.md) also asks to move leftovers and review the decisions. The cost in [0039](../../decisions.md#0039) that In the lab "holds three small Puzzles" is one to look at.
13. **note**, `README.md:24`. The rule that a new Puzzle earns its place is in [0033](../../decisions.md#0033), which isn't named.

## The change of 0041

- There is no conflict in design. The new entries have no `teaches`, which is right outside Everyday molecules.
- Scope names Panel.06. Its spec example (`docs/spec/ui.md:224-225`) and its end-to-end test in `tests/e2e/puzzle.spec.ts` open Puzzle 12 and expect "In the lab · Difficulty 2". Both must open 27. The Panel.01 example's last Puzzle becomes 101, "Nature's signals · Difficulty 69".
- Step 2 starts from `a5caf3b`, as both change `puzzles.ts` and the screenshots.

## Checked and found right

- The backlog item is covered and removed, and the plan is in the plans table. The counts meet the request.
- The table of the new Puzzles matches `chosen-report.md`.
- The order table is right, checked by hand: difficulties in order, ties, the numbers 1 to 101, the "Was" column and the ranges.
- All 56 are "ok" in `chosen-report.md`.
