# Review of plan 16 and decision 0037

Commit reviewed: c0bb17f (docs: plan 16, a tool that turns candidate Molecules into Puzzles). It adds `docs/plans/16-candidates/README.md`, decision 0037 in `docs/decisions.md` and a row in `docs/plans/README.md`.

I read everything from a private `git worktree` at c0bb17f, which I have since removed. To test the plan's claims I wrote throwaway scripts in the scratchpad: a `sharedPoints` that follows Generate.06, and a SMILES reader that follows the plan's rules. I ran them with `findLayout`, `difficulty` and `PUZZLES` from the commit.

**What I confirmed:**
- No clash: Generate.04 to Generate.08 appear nowhere in docs/spec, src, tests or scripts. Only Generate.01 to Generate.03 exist.
- Every rule id has a step.
- The four Bonds examples come out exactly as written:
  - Acetic acid gives C2H4O2.
  - Cyclohexene gives C6H10, with the ring Bond `CH2:6-CH2:1`.
  - Alanine gives C3H7NO2.
  - Halothane gives `CF3:1-CHBrCl:2` and C2HBrClF3.
- Halothane's Bonds, at 2000 tries, 3 by 3, seed 1, give exactly the layout in Generate.01's example. `findLayout`'s label regex accepts names that are numbers, such as `:12`.
- The S reason "S 2 has 6 Bonds, not 2" and the C reason "C 2 has 3 Bonds, not 4" are correct.
- Shared points: Glucose and Sucrose share 9 either way round. Acetonitrile and Acetic acid share 2. Cystine and Glutathione share 10. Plan 15's six share at most 9 with any other Puzzle. My naive version runs all 630 pairs in 2.2 s, so "about 1 s" is plausible.
- The spec example gives "already Puzzle 2", then "no layout" for Benzene on all 3 seeds, then "ok" for Halothane (difficulty 1) and "ok" for Ethanol (difficulty 2).
- Ascorbic acid has a layout on all 3 seeds and shares at most 7 points with any Puzzle, so it passes. A second copy shares all 12 points.
- Methyl formate `COC=O` is C2H4O2 and passes with difficulty 3.
- Pantetheine is C11H22N2O4S with 18 Atoms. Every seed gives 6×4, 26 Slots and difficulty 44, which goes after 27 Abscisic acid. 26 + 2 × (26 − 17) = 44, so the numbers fit together.
- The design fits decision 0028: the two new files in `src/puzzle/` import only `elements.ts`, and scripts may import anything.

## Findings

1. **must fix**: `docs/plans/16-candidates/README.md:90`. The After column has no value for a candidate that is easier than Puzzle 1. The spec example in step 3 (line 110) has this case: Halothane's difficulty is 1, and Puzzle 1 Acetonitrile's is 2. So the expected table for that test can't be written without guessing. Options are an empty cell, "first" or "before 1 Acetonitrile". The plan should pick one and show it in the example.

2. **should fix**: `docs/plans/16-candidates/README.md:58`, with lines 76 to 78. A Molecule with only one Atom on the Grid isn't covered. Examples are `C`, `O`, `S`, `ClCCl` and `ClC(Cl)(Cl)Cl`. `readSmiles` would return empty Bonds. `findLayout("")` then throws "can't read " for the empty token. The script's step 3 doesn't expect `findLayout` to throw, least of all inside a worker. The bullet "an Atom with more than 3 halogens" doesn't help. With a valence of at most 4, such an Atom either has no room left (CX₄ alone, so one Atom) or has too many Bonds, which the S/C reason already covers. What is missing is a reason in Generate.05 for "one Atom on the Grid", which is Generate.02's "no room for a Bond".

3. **should fix**: `docs/plans/16-candidates/README.md:57`. `[H]C` doesn't fit the rule it illustrates. Its H *is* on an Atom of the Grid, with a single Bond. Also, `[H]` isn't among the atoms that line 33 says the reader reads. The plan should decide one of two things: read an explicit `[H]` as a hydrogen of its neighbour, or reject it with its own reason. ChEBI and Wikipedia SMILES often contain `[H]`, for example on ring fusions.

4. **should fix**: `docs/plans/16-candidates/README.md:55-58`. Step 1 tests "each reason in the list of Design" (line 101), but some reasons can't be pinned down:
   - The last bullet gives no reason strings. That bullet covers more than 3 halogens, a ring that isn't closed and brackets that don't match.
   - `C=Cl` fits two rules. Its Cl also has 2 Bonds against a valence of 1, so "Cl 2 has 2 Bonds, not 1" applies as well as the bullet it is listed under. The order of the checks isn't given.
   - The reason "Cl 1 isn't on an Atom of the Grid" reads oddly for `C=Cl`, whose Cl is on a C.
   - The plan doesn't say how other characters are treated, such as `:`, `$` or `~`.
   - It doesn't say whether a Bond sign before a ring digit is read, as in `C=1CCCCC=1`.

5. **should fix**: `docs/plans/16-candidates/README.md:90`. The rule for rows that aren't "ok" is muddled. It says "leaves the columns after it empty, except Atoms where it is known", but Atoms comes *before* Result. The plan doesn't say what Formula and Atoms show when the SMILES can't be read. It also doesn't say whether the isomer note goes on rows that aren't ok, as in "no layout, the formula of X". Step 3 tests the exact table, so these choices matter.

6. **should fix**: `docs/plans/16-candidates/README.md:80`. "Keeps the smaller Grid" doesn't say what smaller means. It could mean fewer points, fewer rows or fewer columns. The spec example hits this tie:
   - Halothane is 2×1 on seed 1 and 1×2 on seeds 2 and 3.
   - Ethanol is 3×1 on seed 1 and 1×3 on seeds 2 and 3.

   If smaller means rows × columns, the lower seed wins. The plan should say so.

7. **should fix**: `docs/plans/16-candidates/README.md:24` and `docs/decisions.md:477`. "The game has none of these" and "The game has no aromatic atoms" aren't true. Fluorouracil, Uridine and Idoxuridine are pyrimidines. RDKit, ChEMBL and Wikipedia write them with aromatic atoms, for example `O=c1[nH]cc(F)c(=O)[nH]1`. Only rings with two Kekulé forms are ruled out, by decision 0008. The real reason to leave aromatic SMILES out is that turning them into double Bonds is the hard part of a reader. So the Why and the Scope give the wrong reason, and a candidate copied from anywhere but PubChem fails with "aromatic atom". The cost at decisions.md:480 should say that too.

8. **should fix**: `docs/plans/16-candidates/README.md:22` and `:119`. The plan finds that two of today's Puzzles break decision 0020: Cystine and Glutathione share 10 points. Then it only gives this as a reason to leave the test out. Step 4 adds a line to decision 0020 about `sharedPoints`, but nothing about this exception. The backlog item for the look-alike test also isn't updated. It still says "The look-alikes are deleted, so the test needs no exceptions" and "valence minus hydrogens", which leaves out decision 0036's halogens. After this plan the finding would be only in a Done plan.

9. **should fix**: `docs/plans/16-candidates/README.md:109-118`. Step 3 is large:
   - Two rules, Generate.07 and Generate.08.
   - Moving `scripts/generate.ts`'s output into `scripts/layout-text.ts`.
   - A new script with worker threads, the report and the entries.
   - README and architecture changes.
   - A timing run by hand.

   The move into `layout-text.ts` has no rule id. It is checked by the existing `generate-script.test.ts`, so it fits as its own step with no split, before step 3.

10. **note**: `docs/plans/16-candidates/README.md:92`. The entries are "ready for `puzzles.ts`", but they would include the drawing and the `// difficulty …` comment that `scripts/generate.ts` prints. No entry in `src/puzzle/puzzles.ts` has either. The plan should say whether the developer deletes them, or whether entries gain them from now on. It also doesn't give the entry's exact form: braces, indentation and field order.

11. **note**: `docs/plans/16-candidates/README.md:22` and `:88`. The Pantetheine claims can't be checked, because no SMILES is given, and PubChem's doesn't reproduce them. With PubChem's `CC(C)(CO)[C@H](C(=O)NCCC(=O)NCCS)O`:
    - Seed 1 shares 9 with Cystine, Tetraglycine and Glutathione. So the row would say "9, Cystine", not "9, Pantothenic acid".
    - Seed 2 shares 11 with Prostaglandin E2, which makes it a look-alike.

    Two other atom orders gave other layouts again:
    - `SCCNC(=O)CCNC(=O)C(O)C(C)(C)CO`: seed 3 shares 10 with Pantothenic acid.
    - `OCC(C)(C)C(O)C(=O)NCCC(=O)NCCS`: seed 1 shares 10 with Sucralose.

    The layout depends on the order of the atoms in the SMILES, not only on the Molecule. The same Molecule from two databases can get a different report. The plan should say this and give the SMILES with any claim.

12. **note**: `docs/plans/16-candidates/README.md:74-77`. Some input cases are left open:
    - A line without a tab, or with more than one field.
    - Two candidates with the same id. Only a clash with a Puzzle's id is handled.
    - Leading or trailing runs. `(+)-Limonene` would become `-limonene`.
    - Letters outside ASCII, such as `α-Tocopherol`.
    - The exit status, the usage message, a missing file, and whether progress goes to stderr.

13. **note**: `docs/plans/16-candidates/README.md:31`, `:52` and `:76`. The message format and the reasons don't fit together well:
    - The format "can't read <SMILES>: <reason>" with the reason "can't read [NH4+]" gives "can't read [NH4+]: can't read [NH4+]".
    - The script puts "the reason" in the row. It would have to cut that out of the message, and a SMILES may contain `:`.
    - A separate field on the error, or a type of error of its own, would be clearer.

14. **note**: `docs/plans/16-candidates/README.md:82` and `:118`. The plan doesn't say how long the tests may take.
    - Measured here, each search takes about 0.1 s for the example file, about 0.4 s for Ascorbic acid and about 3 s for Pantetheine.
    - Vitest runs test files in parallel, and each run of the script starts one worker per processor (12 here). The script could start no more workers than it has searches.
    - The plan also doesn't say where the timing run by hand of step 3(b) is recorded.

15. **note**: `docs/plans/16-candidates/README.md:9`. Not covering a backlog item is handled openly. It would be clearer to say that the user asked for it directly. The plan could also say that it builds half of the backlog item on look-alikes, `sharedPoints`, and leaves the test itself there.

16. **note**: `docs/decisions.md:478`. "Three times over" looks like an undercount. The look-alike check was done by scripts that weren't kept in plan 05 (decision 0020 itself), plan 07, plan 09 and plan 15. That is four times.

17. **note**: `docs/decisions.md:482-483`. Two Cost bullets lack something:
    - "The tool keeps the layout with the highest difficulty" has no alternative given. One would be to print every seed's layout and let the developer choose.
    - Line 483 is a fragment, and "as `generate.ts` already is" doesn't say what `generate.ts` is. The matching alternative is also missing: put `smiles.ts` and `alike.ts` in `scripts/`, so that `src/puzzle/` keeps only what the game and its tests use.

18. **note**: Style, against CONTRIBUTING.md:
    - Line 7 puts "for each candidate that passes" between commas.
    - Line 77 has "each run of other characters than letters and digits", which is hard to read.
    - Line 40 implies only through the Halothane example that the halogens in a label are in alphabetical order. One sentence would save the implementer a guess.

## Outcome

All in 39b9ad4.

1. Fixed. After is "first" if a candidate would go before Puzzle 1. Step 4's example says so for Halothane.
2. Fixed. Generate.05 has the reason "one Atom on the Grid", with `C`, `O` and `ClC(Cl)(Cl)Cl`. The bullet on more than 3 halogens is gone, as no Atom can have them and room for a Bond.
3. Fixed. An `[H]` is a hydrogen of its neighbour. Step 1 tests `[H]C(=O)O`.
4. Fixed. Design gives every reason with its example. The reader stops at the first problem: first while it reads the text, then Atom by Atom. The halogen check comes before the valence check, so `C=Cl` gives the halogen's reason, for its Cl 2. Other characters give "character <c> at <n>". A Bond sign before a ring digit is read.
5. Fixed. The rules for each column are bullets under the example row. The isomer note follows any result except "already Puzzle <n>".
6. Fixed. A Grid with fewer points, rows times columns, wins. Then the lower seed.
7. Fixed. The plan and decision 0037 give the real reason: choosing where the double Bonds go is the hard part. The cost names the databases that write aromatic rings.
8. Fixed. The backlog item now names the halogens, `sharedPoints` and the 10 points of Cystine and Glutathione. Step 5 adds the exception to decision 0020.
9. Fixed. The move into `scripts/layout-text.ts` is step 3, with no rule ids. The script is step 4.
10. Fixed. The entries have the exact form of `puzzles.ts`, with no comments. The drawing goes in its own block under a heading per candidate. `layout-text.ts` has `drawing` and `fields`.
11. Fixed. The example row says its values are made up. The plan and decision 0037 say that the layout depends on the order of the atoms in the SMILES. The Left out gives the 9 to 11 points that the review measured.
12. Fixed. The id rule drops other characters at the start and the end. It gives "no id" and "the id of line <n>". A line without exactly one tab and a missing file stop the script with status 1. Progress goes to stderr.
13. Fixed. `readSmiles` throws a `SmilesError` with a `reason`. The reason for an atom in brackets is "atom [NH4+]".
14. Fixed. The script starts no more workers than it has searches. The test files have Molecules of at most 12 Atoms. The timing by hand goes into step 4's line in the plan.
15. Fixed. The plan says that the user asked for it directly, and that it builds `sharedPoints` for the backlog item.
16. Fixed. Plans 05, 07, 09 and 15.
17. Fixed. Decision 0037 has both alternatives. The fragment is now a full bullet that says why the files are in `src/puzzle/`.
18. Fixed. The sentence on line 7 is split, the id rule is reworded, and Design says that the halogens of a label are in alphabetical order.
