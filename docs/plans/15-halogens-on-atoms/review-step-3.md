# Review of step 3 of plan 15: the Board draws halogens

Commits reviewed:
- 4d7876a: test, the Board draws and names an Atom's halogens. This is step 3 (a), with the spec and the tests.
- 89fbdc2: feat, the Board draws and names an Atom's halogens. This is step 3 (b), with the implementation and the remade screenshots.

I ran everything in my own `git worktree`, with the main checkout's `node_modules` symlinked in. I have removed it since. Nothing ran in the main working tree.

## Checks

- **At 4d7876a:** `npm run typecheck` passes. `npm test` has 4 failures out of 341, each for the reason the step expects:
  - Panel.04: the rule's old text.
  - Board.01 Halothane: only the H is drawn, and the received list has 1 entry instead of 6.
  - Board.01 on every Puzzle and Halothane: it finds 414 small balls, not 419.
  - Solution.02 Halothane: the names are "Carbon 1,1" with no counts.
- **At 89fbdc2:** `npm run typecheck` passes. `npm test` passes, 341 of 341 in 19 files. `CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e` passes, 46 of 46.
- **Screenshots:** they can't run in a worktree. I compared the five PNGs at 89fbdc2 with those at 89fbdc2^ instead: `page-start.png`, `page-solved.png`, `page-phone.png`, `panel-mystery.png` and `panel-solved.png`.
  - Each one differs only in rule 4's new text, "The small atoms beside it are already bonded and count." That text wraps onto one more line, so the key and everything below it move down by one line.
  - The Board, the key and the list are otherwise unchanged. Nothing is cut off or overlapping.
  - No screenshot shows a halogen yet. As the Design says, step 4's `board-halomon.png` is the first visual check that "Cl" and "Br" fit in their balls.
- **Solution.02 test placement:** putting it in `board.test.ts`'s `Solution` block is right. `solution.test.ts` only tests `renderSolution`, which is the card and the heading. The drawing comes from `createBoard(..., { solution: true })`, and the existing Solution.02 tests for the drawing (Glycine's names, no grid points, no pulse) are already in that block. The plan's text is now out of date, see the last finding.
- **Rule coverage:**
  - Board.01 and Board.04 are covered by the Halothane test and the test on every Puzzle plus Halothane. The colours come from the existing colour test: F light green, Cl green, Br dark red.
  - Panel.04 is covered by `panel.test.ts`.
  - Solution.02 is covered by the Halothane drawing test.
  - Board.02 and Panel.05 only change wording. Their existing tests still hold, and `browser.ts`'s key is already C, N, O and S.
- **Design:** the code matches the Design.
  - `BoardModel.atoms[].halogens: LookSymbol[]` is there.
  - The halogens come after the hydrogens on the free places of `HYDROGENS`, as a `.halogen` group inside the Atom's group.
  - A halogen has radius 10.5, its Element's fill, outline and text colour, and the same thin line as a hydrogen.
  - The `style.css` rules are shared with `.hydrogen`.
  - The name ends with ", with" and the counts, joined by ", " and " and ".
  - `panel.ts` has the rule's new text, and `architecture.md` is updated.
  - Outside the step's list, it only changes the comments in `ui/elements.ts` and `ui/theme.ts`, which is fine.
  - `app.ts` needs no change, because the Puzzle's `Atom.halogens` already fits `LookSymbol[]`.
- **Geometry:** a halogen's inner edge is 28 − 10.5 = 17.5 from its Atom's centre on each axis. A Slot's hit area reaches only HIT/2 = 11 from the centre. Two neighbouring Atoms' small balls are 28 apart, which is more than 2 × 10.5. So the larger ball can't overlap a hit area or a neighbour's small ball on any layout, not just on the ones tested.
- **Decisions:** no choice needs a new decision. The radius and the name format are in the Design and the spec.

## Findings

1. **should fix:** `src/ui/board.ts:16`. `COUNT_NAMES` is a second table of Element names. `ELEMENTS` in `src/ui/elements.ts` already has those names, and each count name is that name in lower case.
   - The table is typed `Record<string, string>` and `countsOf` takes `string[]`, so `tsc` can't catch a missing entry. If an entry is missing, the name silently gets "undefined".
   - This goes against the purpose of `LookSymbol` that `docs/architecture.md` gives: "With it, `tsc` checks that the UI can draw each of the Puzzle's Elements."
   - Fix: use `ELEMENTS[s].name.toLowerCase()` with `s: LookSymbol` and drop the table.

2. **should fix:** `docs/spec/ui.md:71` (Board.01). In "They are drawn on the two diagonals below the Atom first …", the word "They" now comes right after two sentences about a halogen. A reader can take it to mean only the halogens. CONTRIBUTING says "Be specific … so the reader does not have to guess." Better: "The small balls are drawn on …", which also makes clear that hydrogens and halogens share the three places, in that order.

3. **note:** `src/ui/api.ts:16`. The comment "Each Atom with its hydrogens and its halogens, in alphabetical order." can be read as the Atoms being in alphabetical order. The rule that the halogens are in alphabetical order matters, because `board.ts` draws and names them in the given order and doesn't sort them. Under CONTRIBUTING's style it belongs in its own sentence, such as "Its halogens are in alphabetical order."

4. **note:** `src/ui/board.ts:88` and `src/ui/board.ts:120`. The list of small symbols, `[...Array(a.h).fill("H"), ...a.halogens]`, is built twice. It is built once for the drawing and once for the name, with two different type annotations (`Array<"H">` and `Array<string>`). One helper, or building the list once per Atom, would keep the two from drifting apart.

5. **note:** `tests/unit/ui/board.test.ts:78`. The helper `hydrogens(selector)` now also returns halogens. Its doc comment says so, but call sites such as `hydrogens(".hydrogen, .halogen")` read oddly. A name like `smallBalls` would fit better.

6. **note:** the Board.01 rule that halogens "don't pulse with their Atom" is only checked in a unit test, which checks that the ball doesn't have the class `.body`. The rule on hydrogens is also checked by computed style in the e2e reduced-motion test in `tests/e2e/screenshots.spec.ts:69-81`. The unit check is enough today, because the pulse CSS only selects `.pulse .atom .body`. Step 4's Halomon could extend the e2e check to `.halogen` cheaply.

7. **note:** `docs/plans/15-halogens-on-atoms/README.md:101`. Step 3 (a) still says the Solution.02 test goes in `solution.test.ts`, but it is in `tests/unit/ui/board.test.ts:256`, which is the right place (see Checks). Step 1 wrote down its own change from the plan in the step text. If this one should be written down too, the plan's line can say `board.test.ts`'s `Solution` block.

## Outcome

1. Fixed in `50e9c44`: the names come from `ELEMENTS` in lower case, typed as `LookSymbol`.
2. Fixed in `50e9c44`: "The small balls are drawn on …".
3. Fixed in `50e9c44`: the halogens' order is its own sentence.
4. Fixed in `50e9c44`: `smallOf` builds the list once, for the drawing and the name.
5. Fixed in `50e9c44`: the helper is `smallBalls`.
6. Moved to step 4 in `50e9c44`: the test with reduced motion checks Halomon's halogens, as the plan now says.
7. Fixed in `50e9c44`: step 3 names the `Solution` block of `board.test.ts` and says why.
