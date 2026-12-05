# Review of plan 16, round 3

Commits reviewed: c245178 (the look-alike limit that grows with the layout, decision 0038, the 0020 header, Puzzle.10 and its test, the backlog item removed, and the reader taking its Elements from `ELEMENTS`). I read it against e53a5a5 and against `src/` as plan 15 left it.

**What I confirmed:**
- **No pair is a look-alike under the new rule.** I measured all 630 pairs with the real `PUZZLES`, and `sharedPoints` gives the same count either way round. Only Cystine (14) and Glutathione (20) are over 9, at 10, and 10 is not more than 20/2. Glucose and Sucrose share 9 and Acetonitrile and Acetic acid share 2.
- **The limit is as stated.** The most points two layouts may share, by the size of the larger one: 9 up to 19 Atoms, 10 at 20–21, 11 at 22–23 and 12 at 24–25. "Grows by 1 for every 2 Atoms" holds from 20 Atoms on.
- **Puzzle.10 is a free id.** `git log -S'Puzzle.10'` finds only c245178. Puzzle.06 and .08 are still named in old plans and reviews, so skipping them is right. `docs/spec/README.md` asks only that an id is unique, and says nothing about reusing one. The rule text has the same form as the other Puzzle rules. `#generate` and `../decisions.md#00NN` resolve from `docs/spec/puzzle.md`.
- **The test of Puzzle.10 fails at (a) and passes at (b).** I checked in my own worktree, now removed.
  - At (a), vitest stops on the import of the missing `alike.ts` ("Tests no tests", the file fails).
  - With a throwaway `alike.ts` (one array per row), the whole suite passes. The Puzzle.10 test takes 0.96 s for 36 Puzzles.
- **The Vitamin C test still holds under the new rule.**
  - Ascorbic acid seed 1 shares at most 8 points with any Puzzle (Picrocrocin), so it is ok.
  - Vitamin C seed 1 shares 12 with it and is a look-alike of Ascorbic acid only. So the result is "look-alike of Ascorbic acid, 12 points".
  - With 3 seeds, Ascorbic acid keeps seed 1: seeds 1 and 3 are level at difficulty 24 and 20 points, and the tie keeps the lower seed. Vitamin C's seed 3 shares 10 with it and is a look-alike. Its seed 2 shares 6, so Vitamin C is ok, as the plan says.
- **Item 4 now limits the name to the Puzzles the layout is a look-alike of.** It names "the one it shares the most points with" among those. So a larger layout that it shares more points with, but is no look-alike of, is not named.
- **The chance figures can be reproduced.** The decision's numbers come from the earlier `scale.ts`: 5 shuffles per pair, LCG seed 7. They give 6 / 9 / 10, 10 pairs over 9 and none over the new limit. Other shuffle seeds don't always give these numbers (finding 4).
- **The reader with `ELEMENTS`.** Outside brackets, one capital letter or Cl/Br. `CH` gives "character H at 2". "Element X" for a letter that is no Element reads as "the game has no Element X", which fits. `generate.ts` already reads `[A-Z][a-z]?` from `ELEMENTS`, so Bonds with a two-letter Element would get through.
- **Old limit.** No spec text, plan text or current decision still gives "more than 9" as the rule. The 0020 Cost and plan 09 give it as history, and the 0020 header now marks it.

## Findings

1. **must fix**: `docs/decisions.md:506` (0038 Why) against `docs/decisions.md:262` (0020 header), and `docs/plans/16-candidates/README.md:95-100`. The new rule makes two layouts with fewer than 10 Atoms never look-alikes, even when one is exactly the other with other symbols. 0020's header still says "Morpholine and 1,4-Dioxane are look-alikes". Under `lookAlike` they aren't: they share 6 of 6 points. The same goes for Propyne in Acetonitrile's layout (3 of 3), the kind of pair 0022 once removed (Phosgene and Formaldehyde, Methanethiol and Methanol). 0038 says "The limit still catches what 0020 is for. A layout with other symbols of the same need shares nearly all its points", and that isn't true below 10 Atoms. The plan even says so at :99-100 ("a look-alike of itself, if it has at least 10 Atoms"; Acetonitrile "is no look-alike of itself"). Puzzle.10 cites 0020, so the spec would point at a decision that forbids pairs the test lets through. Two ways to fix it:
   - Add a case, such as "or they share all the points of both". No current pair of the same size shares all its points, so Puzzle.10 would still pass.
   - Or say in 0038's Cost that small layouts are no longer checked, and correct 0020's header example.

2. **should fix**: `docs/decisions.md:509`, with `docs/plans/16-candidates/README.md:95`. "Limit" means two things.
   - The plan uses it for the most points two layouts may share: "9 up to 19 Atoms, 10 at 20". 0038:500 uses it the same way.
   - Then "At 20 Atoms the limit is only 1 point above what chance gave" is wrong. The decision's own figure for 20–25 Atoms is 10, and the limit at 20 is also 10. In the very run that gave the figures, chance reached 10 at exactly 20 Atoms (Biotin/Glutathione and Tetraglycine/Glutathione, shuffled).
   - Either say that chance reaches the limit, or that a look-alike starts 1 point above chance. Also define "limit" once, for example "the most points two layouts may share".

3. **should fix**: `docs/decisions.md:508` (0038 Cost). The cost understates what is allowed. "A layout of 24 Atoms may hold 11 of the 12 points of another Puzzle". In fact it may hold all 12, as 12 is not more than 24/2. Likewise a 20-Atom layout may hold the whole of a 10-Atom Puzzle, and a 22-Atom layout a whole 11-Atom one. The Why at :506 picks 14 Atoms, which is just above where this stops. Say plainly that a large layout may hold the whole layout of a Puzzle of up to half its size.

4. **should fix**: `docs/decisions.md:503-504`. The chance figures come from one random run, but they read as fixed facts.
   - That run took the most of 5 shuffles per pair, which the text doesn't say.
   - I made 35 runs with other shuffle seeds. For 20–25 Atoms the most shared by chance was 9 to 12, mostly 10 or 11. For 14–19 Atoms it was 7 to 10.
   - In 2 of the 35 runs one shuffled pair went over the new limit. Domoic acid (22) and Picrocrocin (23) reached 12, over the limit of 11. In another run a pair with a larger layout of 14–19 Atoms reached 10, over 9.
   - Over 9, by contrast, there were 0 to 11 pairs per run. So the conclusion holds: the new limit rejects far fewer layouts by chance than 9.
   - Say "about" or give the spread, and say "rarely" in place of "none does". The Cost at :509 already half says it ("rejected now and then").

5. **should fix**: `docs/decisions.md:511` (0038 Cost), with `docs/plans/16-candidates/README.md:102`. "So it takes a few seconds" doesn't follow from the plan's own numbers.
   - At 36 Puzzles the plan says 1–2 s, and I measured 2.3–2.9 s with a map of strings. 7.9 times as many pairs, which are also larger, makes that 8–16 s or more.
   - I measured 100 layouts: the 36 plus 64 copies of those with 14 or more Atoms, 36 of them with 20 or more.
     - Map of strings: 31 s.
     - One array per row, as the Design says: 10.8–11.7 s, about half the 20 s timeout, while vitest runs other files at the same time.
     - Counting each shift only once: 3.6 s.
   - Either say about 10 s, or let the Design say that each shift is counted once.

6. **should fix**: `docs/plans/16-candidates/README.md:163`. Puzzle.10 has no example. `docs/spec/README.md` says "A rule has an example and an id", and Puzzle.01 to .09 each have one. Cystine and Glutathione would do: they share 10 points, which isn't more than half of 20.

7. **should fix**: `docs/decisions.md:487` and `:493` (0037). "A test of the Puzzles may use `sharedPoints` later" is now out of date. This plan's step 2 adds that test (Puzzle.10, through `lookAlike`). 0037 is this plan's own decision, not yet built, so it can be corrected in place.

8. **should fix**: `docs/plans/16-candidates/README.md:26` and `:43-45`. "A later plan that adds one [Element] needs no change to the tool" depends on two rules the Design doesn't state.
   - **Symbols in brackets:** how the reader marks off an Element's symbol in brackets. If it tries the keys of `ELEMENTS`, `[Si]` reads as S and then `i`. That gives "atom [Si]" now, and Si wouldn't read even once it is added. If the symbol is a capital letter and an optional small letter, `[Si]` gives "Element Si" now and works later. Say which. Si and Se never stand outside brackets in SMILES, so the outside rule is fine.
   - **Halogens:** how the reader knows which Elements are halogens. There is no list at runtime: `Halogen` is a type, and `generate.ts:17` has its own list. Say for example "the Elements of valence 1 other than H" ([Puzzle.07](docs/spec/puzzle.md)).
   - Which small letters count as an aromatic atom (`n`, but `i`?) is also unstated.

9. **should fix**: `docs/plans/16-candidates/README.md:117`. "A layout can share its highest count with more than one" now fits the column Most points shared, but not the look-alike result. For the result, the count that matters is the highest among the Puzzles the layout is a look-alike of, not over all of them. A 14-Atom layout can share 11 with a 24-Atom Puzzle (no look-alike) and 10 with a 14-Atom one (a look-alike). Say "among those it is a look-alike of" for the result.

10. **note**: `docs/plans/16-candidates/README.md:89`. "`sharedPoints` It takes the `atoms`" is a broken sentence left over from the edit.

11. **note**: `docs/plans/16-candidates/README.md:165`. At (a), the missing import fails all of `puzzles.test.ts`, not only Puzzle.10. Puzzle.01, .05, .09 and the others in that file show as failed too. So nobody can see at (a) that they still pass. A test file of its own, or a step note, would make the (a) run clearer.

12. **note**: `docs/decisions.md:514` (0038 Alternatives). "Cystine and Glutathione share 71% of Cystine" leaves the reader to work out that 70% would make them look-alikes. Say it. The reason given ("a look-alike of nearly every Puzzle") also fails if the share comes with a floor of 10 points.

13. **note**: CONTRIBUTING.md style rules.
    - `docs/decisions.md:262`: the new 0020 sentence has three commas.
    - `docs/plans/16-candidates/README.md:102`: two ideas in one sentence with two commas.
    - `docs/plans/16-candidates/README.md:9`: "It counts the points two layouts share" has the plan, not the tool, as its subject.
    - `docs/plans/16-candidates/README.md:44`: "These are the only two letters there" is unclear. "Only these two are read as two letters" would be clearer.

## Outcome

All in a0a78f3.

1. Fixed. `lookAlike` is also true for layouts that share all the points of the larger one but one, so Morpholine and 1,4-Dioxane are look-alikes again. No real pair of the 36 and no shuffled pair in 31 runs is a look-alike by this part. Decision 0038 says why it is there, and the plan's examples include Morpholine.
2. Fixed. Decision 0038 and the plan define the limit once, as the most points two layouts may share without being look-alikes. The cost says that chance often reaches it from 20 Atoms.
3. Fixed. The cost says that a large layout may hold the whole layout of a Puzzle of up to half its size.
4. Fixed. The Why gives the 5 shuffles, the spread of the review's 35 runs, and 30 more runs with the final rule: 1 pair over the limit in 1 run.
5. Fixed. `sharedPoints` counts each shift once. The plan and the decision give about 4 s for 100 Puzzles, as the review measured.
6. Fixed. Puzzle.10's example is Cystine and Glutathione.
7. Fixed. Decision 0037 names the test of Puzzle.10 in place of "may use `sharedPoints` later".
8. Fixed. In brackets a symbol is a capital letter and an optional small letter, so `[Si]` gives "Element Si". The halogens are the Elements with a valence of 1 other than H. The aromatic atoms are listed.
9. Fixed. For the look-alike result the count is among those it is a look-alike of.
10. Fixed.
11. Fixed. The test of Puzzle.10 is in its own file, `look-alikes.test.ts`.
12. Fixed. The alternative says that 70% with a floor of 10 makes Cystine and Glutathione look-alikes.
13. Fixed. All four sentences are reworded.
