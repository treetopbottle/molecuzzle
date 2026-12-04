# Review of 64baf93: what the Player sees of Global Progress moves to the UI spec

Commit reviewed: 64baf93 ("docs: move what the Player sees of Global Progress to the UI spec"). It has no plan and does the backlog item about overlap between the storage and UI specs.

## Checks done

- **Nothing lost.** I went through every sentence the commit removed from `storage.md` and looked for where it is said now.
  - "When the game starts, it shows the saved open Puzzle … Puzzle 1" is now Page.02.
  - "When the Player goes to another Puzzle, the game saves that one" is now "When a Puzzle opens, …". That is more accurate, because `open()` in `src/app.ts` also saves `current` at start.
  - "If the Player reloads … opens as it was before Show solution" follows from GlobalProgress.05 ("What it saved before Show solution stays") and Page.02 / Puzzle.03.
  - "The Player can open another Puzzle and come back later … reload, closed browser, crash" is now Page.02 plus "Nothing is lost …" (see finding 2).
  - "so the Puzzle opens again with no Bonds" (05) follows from Puzzle.02.
  - "When the Puzzle is solved, it is kept as a solved Puzzle" was already said by GlobalProgress.01's third bullet.
  - "opens again as solved and looks the way the Player built it" is now Page.02.
  - "marked solved but no saved Puzzle Progress → no Bonds" and "also after a reset" are now Page.02. The reset case follows from GlobalProgress.06. The link to decision 0017 did not move with it (finding 5).
- **Rules against the code.**
  - Page.02 matches `startApp` (`Math.max(0, findIndex(...))`, then `createGame(puzzle, left)`).
  - Panel.01 matches `renderPanel`: the badge comes from `progress.puzzles`, not from the status.
  - List.01 matches `renderPuzzleList` and List.02 matches the score in `ui.ts`.
  - The GlobalProgress.01/.03/.06 wording matches `global-progress.ts` and `app.ts`.
- **Examples.** I checked every JSON by hand against `withEntry` and `markSolved`, including key order and the result after a reset.
  - Acetonitrile is CH₃=0, C=1, N=2, so the Bonds are `[[0,1,1],[1,2,3]]`.
  - Acetic acid is O=0, CH₃=1, C=2, OH=3, so CH₃ 2,1 to C 2,2 is `[1,2,1]`.
  - The texts "✓ Solved", "Click a slot …" and "Puzzle 1: Acetonitrile, solved" match the code.
- **Tests.** Every id has a test whose name starts with it. Page.02 is covered by `tests/unit/app.test.ts:48`, `:157` and `:177`, and by `tests/e2e/global-progress.spec.ts:5`, `:19` and `:93`. GlobalProgress.01 is still covered by `app.test.ts:62/71/83` and the storage unit tests. The new assertion at `global-progress.spec.ts:65-68` matches the GlobalProgress.05 example.
- **Links and anchors.** `#page`, `#panel` and `#board` go to the `##` heading just above the `###` heading of the same name. Existing links do the same. `#list`, `storage.md#global-progress` and `puzzle.md#puzzle` all resolve. No reference to the removed text is left in `schemas.md`, `decisions.md`, `architecture.md` or `narratives.md`, apart from the notes below.
- **Commands.** `npm run typecheck` is clean. `npm test` passes 311 of 311. `CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e` passes 40 of 40. I skipped the screenshot tests because no UI code changed.

## Findings

1. **should fix**, `docs/spec/storage.md:35`: the reason in the GlobalProgress.03 example doesn't match the code, and it now seems to contradict Page.02's second example. It says "7 isn't a Puzzle's id, so current is left out". But `read()` in `src/storage/global-progress.ts` only drops `current` when it isn't a string, as the schema says. It keeps an unknown id such as `"no-such-puzzle"`. Page.02 (`docs/spec/ui.md:49-55`) depends on that, because it handles the unknown id in the UI. A reader of both examples would think Storage checks ids against the Puzzles. Say "7 isn't a string" or "7 doesn't fit the schema".

2. **should fix**, `docs/spec/storage.md:16`: "Nothing is lost after a reload, a closed browser or a crash." is not specific, and in its absolute form it isn't true.
   - With no storage (GlobalProgress.02) everything is lost.
   - The next paragraph says a shown solution isn't saved.
   - Decision 0015 says a full storage keeps no newer change.

   Say what is kept, for example "The saved Bonds and undo history stay after a reload, a closed browser or a crash."

3. **should fix**, `docs/spec/ui.md:24`: in Page.02, "Its button and the panel still show it as solved" is vague. For a Puzzle that is marked solved but has no Puzzle Progress, the panel shows "✓ Solved" (Panel.01). It also shows "Mystery molecule" and "?" (Panel.02), because the status is empty. Say what shows: "Its button has ✓ and the panel shows "✓ Solved"".

4. **should fix**, `tests/e2e/global-progress.spec.ts:19`: the name says "Puzzle 1 opens when the open one is unknown". The test stores `current: 7`, which Storage leaves out (GlobalProgress.03), so for Page.02 the open Puzzle is *missing*, not unknown. Rename it to "… when the open one is left out" or "… missing". The unknown case (`"no-such-puzzle"`, Page.02's second example) is only tested in `tests/unit/app.test.ts:52`. That is enough for the id rule.

5. **should fix**, `docs/spec/ui.md:24`: Page.02 now holds the rule "marked solved but no saved Puzzle Progress → no Bonds". That is a choice that isn't obvious, and its reasons and alternatives are in decision 0017 (one alternative is to show the `solution`). Page.02 doesn't link 0017. GlobalProgress.06 keeps the link only for "Reset keeps the mark". Add `([decision 0017](../decisions.md#0017))` to that sentence in Page.02.

6. **should fix**, `docs/spec/ui.md:181`: Panel.01 puts the condition after the result: "Next to › is "✓ Solved" if the Puzzle is marked solved …, or else "Unsolved"." CONTRIBUTING's style says to put the condition first. For example: "If the Puzzle is marked solved (…), next to › is "✓ Solved". Otherwise it is "Unsolved"."

7. **note**, `docs/spec/ui.md:208`: List.01's "… or "Puzzle <n>: <name>, solved" once the Puzzle is marked solved" also has the condition last. This sentence was already there; the commit only touched it.

8. **note**, `docs/spec/ui.md:24`: "Each Puzzle that the Player opens shows its saved Puzzle Progress" doesn't cover the Puzzle that the page itself opens at start, for example after a reload. Puzzle.03 covers it, so nothing is missing. "Each Puzzle that opens" would say it directly.

9. **note**, `docs/spec/ui.md:37` and `:39`: the Page.02 example says "Puzzle 1 is solved" and "it is solved". The commit's aim was to make the UI rules say "marked solved". Here the first one could name what shows: the button "Puzzle 1: Acetonitrile, solved".

10. **note**, `docs/spec/ui.md:74`: Board.03 points to Page.02 for "a Puzzle that opens as solved". Page.02 never uses that phrase; it says "a solved Puzzle shows the Molecule the Player built". The meaning is clear, but the two could use the same words.

11. **note**, `tests/e2e/global-progress.spec.ts:93-111`: Page.02 says the button still shows the Puzzle as solved after a reset. This test checks only the badge after the reset. The unit test at `tests/unit/app.test.ts:157` doesn't check `view().progress` after the reset either. One assertion on the button "Puzzle 1: Acetonitrile, solved" would cover it.

12. **note**, remaining overlap between the files:
    - `docs/spec/storage.md:9`: "the open Puzzle, which is the one the Player sees on the page" defines a storage field by what the UI shows. It is fine as a definition, but the shown part is now Page.02.
    - `docs/spec/storage.md:50-51` and `:60-61`: the GlobalProgress.05 examples still end with what the Player sees: "Then it has that Bond, and Undo leaves no Bonds", and "Puzzle 2 has only the Bond …, and it isn't solved". Since the commit added the stored JSON to both, these lines could move to Page.02 / Puzzle.03, or stay as a deliberate round trip.
    - `docs/spec/puzzle.md:347`: Help.01 ends with a storage statement, "Whether the solution counts as shown isn't saved". GlobalProgress.05 already says this.
    - `docs/spec/puzzle.md:15` and `docs/spec/ui.md:24`: Page.02's "shows its saved Puzzle Progress" restates Puzzle.03's "starts with its saved Bonds and its undo history". The link keeps this acceptable.
    - `docs/decisions.md:382`: decision 0031 still states a what that the spec no longer says in words: "After a reload, or after the Player comes back from another Puzzle, the Puzzle is as it was before Show solution."
    - `docs/decisions.md:227`: decision 0017 still states a what: "A Puzzle marked solved with no Puzzle Progress kept opens with no Bonds". It is now Page.02.

    Decisions should say why, not what. These are older, so I only note them.

13. **note**, `tests/unit/app.test.ts:71` and `:118`: two test names still put UI behaviour under storage ids only. They are "GlobalProgress.01 … and the UI shows it", and "GlobalProgress.05 … so the Puzzle opens again as before Show solution", which is now Page.02's ground. Consider adding Page.02 (or List.01 / Panel.01) to them, or trimming the clause.

## Outcome

1. Fixed in 1822da5: "7 isn't a string".
2. Fixed in 1822da5: "The saved Bonds and undo history stay after …".
3. Fixed in 1822da5: Page.02 says that the button still has ✓ and the panel still shows "✓ Solved".
4. Fixed in 1822da5: the test is now named "… when the open one is left out".
5. Fixed in 1822da5: Page.02 links decision 0017.
6. Fixed in 1822da5: in Panel.01 the condition is first.
7. Fixed in 1822da5: in List.01 the condition is first.
8. Fixed in 1822da5: "Each Puzzle that opens".
9. Fixed in 1822da5: the example names the button "Puzzle 1: Acetonitrile, solved". "It is solved" is kept, because it is the status.
10. Fixed in 1822da5: Page.02 says "opens as solved".
11. Fixed in 1822da5: the e2e test checks the button after the reset, and the unit test checks the mark in the view.
12. Partly fixed in 1822da5: the storage sentence at the end of Help.01 is removed, because GlobalProgress.05 says it and links Help.01. Kept:
    - The definition of the open Puzzle in GlobalProgress.01 tells what the field means.
    - The GlobalProgress.05 examples keep the round trip through the page on purpose. It shows that the stored data is read back.
    - Page.02 restates Puzzle.03 only through its link.
    - Decisions 0017 and 0031 are records of their time and still match the spec.
13. Fixed in 1822da5: the two tests also carry List.01 and Page.02.
