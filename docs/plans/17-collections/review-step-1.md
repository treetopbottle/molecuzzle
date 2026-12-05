# Review of step 1 of plan 17: Everyday molecules found

Commits reviewed: 784947a (docs: plan 17 finds the Puzzles of Everyday molecules), checked in a detached worktree.

Checked and right: `node scripts/candidates.ts docs/plans/17-collections/everyday.tsv` exits with 0 and its stdout is byte for byte `everyday-report.md`. The first 11 lines of the file give the same rows, drawings and entries as the full report. Ascorbic acid run alone gives 6×3 with difficulty 21 at seed 1, and the report's 6×4 with 24 at seed 2. All nine first choices are ok and at most 25, and Lactic acid leaves exactly one Slot empty. The new table, the difficulties in the table of the Collections and the heading "Everyday molecules (difficulty 1–24)" are right. The file has the first choices first, in the order of the places, then the fallbacks, 20 in all. Its SMILES match PubChem's field `SMILES`, checked from memory and not fetched. `npm run typecheck` and `npm test` pass. Acetaldehyde is still ok after the nine, so step 4 works.

## Findings

1. **should fix**, docs/plans/17-collections/README.md:108: the final Diallyl disulfide fact is less true than the draft. "Crushing garlic releases allicin" says allicin is stored in the clove and set free. An intact clove has no allicin: crushing lets the enzyme alliinase turn alliin into allicin. The draft at README.md:78 had it right. One option: "Crushing garlic makes allicin, which breaks down into it."
2. **should fix**, docs/plans/17-collections/README.md:96: the line says each fact was checked "on the page named after it". The Source column then names other pages too: Yogurt, Scurvy, Nitrogen fixation and "Ethylene (plant hormone)". The column's format, with "," before sections and ";" between pages, isn't explained.
3. **should fix**, docs/plans/17-collections/README.md:110: "a fact names its Molecule, as the facts there do now" isn't true of every fact in `src/puzzle/puzzles.ts`. Fluorouracil, Trichloroisocyanuric acid and 1,4-Benzoquinone don't name it.
4. **should fix**, docs/plans/17-collections/README.md:66-78: the draft facts table is still there, next to the final table at README.md:98-108. Three facts differ between them: Ethanol, Limonene and Diallyl disulfide. Step 2 could copy the wrong table.
5. **note**, docs/plans/17-collections/README.md:101: the English Wikipedia page may be titled "Ethylene as a plant hormone", with a section "History of ethylene in plant biology". The reviewer couldn't check this or the other section names without the web.
6. **note**, docs/plans/17-collections/README.md:94 and everyday-report.md:149-156: Ascorbic acid's layout has two empty rows next to each other. Three Puzzles have one empty row or column, but none has two. The choice follows the rule, but in a tutorial it looks odd and makes the Board taller on a phone. Taking seed 1 would need a change to Design and a final run with `seeds` 1.
7. **note**, docs/plans/17-collections/README.md:94: Lactic acid's one empty Slot is CH₃ 0,0 to OH 1,0. It is ruled out only because CH₃–OH would split off as a Molecule of its own. This is the "little to choose" that README.md:64 gave as the reason Lactic acid was taken out.
8. **note**, docs/plans/17-collections/README.md:102: the Nitrogen fact writes "triple Bond" with a capital B. The facts in `puzzles.ts` write "double bond" in lower case.
9. **note**, docs/plans/17-collections/README.md:120, :201, :211 and :237: some conditions written before step 1 still read as open, such as "if every place … gets its first choice", "The count is 45 if step 1 keeps a Puzzle for every place" and "If step 1 didn't keep Ethanol". Panel.01's "with Ethanol's difficulty" could say 2.

## Outcome

1. Fixed in 24d06e0: "Crushing garlic makes allicin, which breaks down into it."
2. Fixed in 24d06e0: the line says the Source is the page, with its section after a comma and `;` between two pages.
3. Fixed in 24d06e0: each new fact names its Molecule, as most facts there do.
4. Fixed in 24d06e0: the draft table is removed.
5. Kept: the page was fetched on 2026-12-05. "Ethylene as a plant hormone" redirects to "Ethylene (plant hormone)", and the quote is in its section History.
6. Kept: the plan's rule keeps the hardest layout. It is left to the user, who was told of seed 1.
7. Fixed in 24d06e0: the plan says which Slot is empty and that it gives as little to choose as before.
8. Fixed in 24d06e0: "triple bond", and the plan says facts write "bond" in lower case.
9. Fixed in 24d06e0: the open conditions are settled, and Panel.01 says Ethanol's difficulty of 2.
