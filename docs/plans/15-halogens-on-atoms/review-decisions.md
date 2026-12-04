# Review of the decisions of plan 15

Commits reviewed:
- `026a80b` docs: plan 15, halogens on their Atoms and six Puzzles with them. This adds decision 0036.
- `dd88f37` docs: fix the findings of the review of plan 15. This rewrites 0036 and adds the "Partly superseded by 0036" note to 0020.
- `13b08b6` fix: the narrative's second Puzzle 9, and the facts of Idoxuridine and Halomon (review of step 4 of plan 15). This is the second round for step 4.
- I read everything at HEAD `762c662`. That covers `docs/decisions.md`, `src/puzzle/*`, `src/ui/board.ts`, `docs/spec/*.md`, `docs/spec/schemas/puzzle.schema.json`, the plan and its eight review files.

What I ran:
- I made my own detached `git worktree` at HEAD in the scratchpad and symlinked the main checkout's `node_modules` into it.
- `npm test`: 19 files, 375 tests passed.
- `npm run typecheck`: clean.
- I removed the worktree afterwards. I didn't run or change anything in the main working tree, and it is still clean.

## Findings

1. **should fix**: `docs/decisions.md:463`. The first alternative says "each halogen is a Slot with an obvious Bond". A halogen on the Grid would be an Atom, not a Slot. CONTRIBUTING asks for domain terms exactly as the spec defines them. A clearer version: "but each halogen is an Atom whose one Bond is nearly always obvious". "Nearly always" also matches the numbers of 0023: 97 of 110.

2. **note**: `docs/decisions.md:465`. The alternative "A count per halogen, such as `{ "Cl": 2 }` … one more shape in the data" gives a cost that the chosen list also has. The list is also a new shape next to the count of hydrogens. So the line doesn't say why the list won. Possible real reasons:
   - The list gives one item per ball, in the order the Board draws them (`board.ts:18`).
   - An object's key order is not a sorted order the schema can check.

3. **note**: `docs/plans/15-halogens-on-atoms/README.md:21` and `docs/spec/ui.md:197`. One choice of the plan keeps its reason only in the plan: the key stays C, N, O and S, without the halogens. Panel.05 says what, and the plan's "Left out" says why. A plan is history once it is Done.
   - There is a real alternative: put F, Cl, Br and I in the key with one stick each, so that a Player who doesn't know chemistry sees that a Cl counts as one Bond.
   - 0023 did the same for H without a word, so this is a small gap. One Cost or Alternative line in 0036 would close it.

4. **note**: `docs/decisions.md:261`. The new note on 0020 has some problems.
   - It comes right after "its 'Cl for H' no longer comes up" and then says "'Cl for H' comes up again". The same header now says both.
   - The decisions' own rule allows a correction in place when the choice stays. Replacing the older clause would read better than adding a second one that undoes it.
   - The new sentence has a colon and two commas, against CONTRIBUTING's "at most one comma".
   - Its content is right. With 0036, the need is the valence minus the hydrogens and halogens (`src/puzzle/elements.ts:25-26`), so CH₂Cl and CH₃ both need 1.

5. **note**: style of 0036 (CONTRIBUTING).
   - `docs/decisions.md:455`: in "Puzzles can have F, Cl, Br and I again, as a drug, a sweetener or a pool tablet", it is unclear what "as a drug" belongs to. A clearer version: "in Molecules such as a drug, a sweetener or a pool tablet".
   - `docs/decisions.md:455`: "A field of their own is left out when an Atom has no halogens" puts the condition last. A clearer version: "If an Atom has no halogens, the field is left out."
   - `docs/decisions.md:459`: "The need … is also less the halogens" uses "less" to mean "minus". That isn't a common word for a high school reader. A clearer version: "The need of 0020 also subtracts the halogens."
   - `docs/decisions.md:460`: "An Atom draws up to three small balls" doesn't say who does what. The Board draws them. 0023 has the same phrase.

6. **note**: older decisions that 0036 makes out of date, outside its own text.
   - `docs/decisions.md:306`: 0024's header lists the points on which "Its Cost is out of date". Its Cost still says "That leaves the halogens with no Puzzle for now" (line 311). Since 0036 and step 4, there are halogen Puzzles. That is a third point of the kind the header already tracks, such as "S has Puzzles".
   - `docs/decisions.md:289`: 0022's Cost says "Iodine has no Puzzle left". Idoxuridine has an I now. 0022 is fully superseded by 0032, so this one matters less.
   - `docs/decisions.md:297`: 0023 says that an Atom needs "its valence minus its hydrogens". 0023 has no pointer to 0036, which also subtracts the halogens. That is fine as long as the extension counts as new and not as a change.

7. **note**: `src/puzzle/puzzles.ts:139` (13b08b6). Idoxuridine's new ending "…builds it into its DNA, which then doesn't work" is right and brings back the point that round 1 asked for. But the sentence now has two commas, and "which" leaves the reader to work out that the DNA is what doesn't work. Other facts don't follow the docs style either, as round 1's finding 3 said, so this is only a note.

## Checked with no finding

- **0036 keeps why, cost and alternatives, and the why is a why.** The opening paragraph is short and the spec holds the what. The Why gives the reasons: one-Bond Atoms give little to think about, there are more kinds of Molecule, and the 30 Puzzles' data doesn't change. The Costs are honest. It is indexed under Game and dated.
- **0036 matches the code and the spec**: the schema's Element enum and fifth item, `GridSymbol` and `Halogen`, `room`, Puzzle.07 and Valence.01, Board.01's colours, the balls in `board.ts`, and no fifth field on the 30 older Puzzles.
- **Choices of the plan that need no decision**, as each is in the spec with its reason or follows from an existing decision: the halogens after the hydrogens on the same three places, the radius of 10.5, the name format of Board.04, the generator refusing a halogen written twice, the six Puzzles (0020, 0021, 0008), and Global Progress keeping its key (0016, 0021).
- **13b08b6, round 2 of step 4**: the narrative says "Puzzle 9" twice, Halomon's fact matches its source, the Halomon example's tag matches its test, the plan's facts match `puzzles.ts`, and `npm test` and `npm run typecheck` pass at HEAD.

## Outcome

All in `21aaa58` unless the line says kept.

1. Fixed: "each halogen is an Atom whose one Bond is nearly always obvious".
2. Fixed: the alternative says why the list won. It has one item per small ball in the Board's order, and the schema can't check the order of an object's keys.
3. Fixed: 0036 has a Cost and an Alternative on the key.
4. Fixed: 0020's header is corrected in place, in short sentences.
5. Fixed: the four sentences of 0036 are reworded as suggested.
6. Fixed for 0024: its header says the halogens have Puzzles again. Kept for 0022, as it is fully superseded by 0032. Kept for 0023, as 0036 extends it and doesn't change it.
7. Fixed: Idoxuridine's fact ends in two sentences, in the code and the plan.
