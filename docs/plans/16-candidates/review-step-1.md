# Review of step 1 of plan 16: Reading SMILES

Commits reviewed: f510673 (test: Generate.04 and Generate.05, the (a) commit) and d8cc6ac (feat: readSmiles, plus one spec sentence). The renumbering in 0bcb233 was checked too.

The step is in good shape. There are no must-fix findings. There are three should-fix gaps between the spec and the code or tests, and a few notes. All `file:line` references are at d8cc6ac.

**Checks done**

- **Tests fail at the (a) commit for the right reason.** At f510673, in a worktree of its own with a symlink to `node_modules`, `tests/unit/puzzle/smiles.test.ts` fails with "Cannot find module '../../../src/puzzle/smiles.ts'". The other 19 files pass (375 tests). d8cc6ac doesn't touch the test file.
- **Commands pass at d8cc6ac, in a clean worktree.** `npm run typecheck` passes. `npm test` passes: 20 files, 436 tests. `npm run build` writes `dist/index.html` (59.1 kB).
- **e2e and screenshots skipped.** The step changes no game code. `smiles.ts` isn't in `api.ts`, and only the tests import it.
- **The Design is followed.**
  - The signature is right, and so is `SmilesError` with its `reason` and message.
  - Elements come from `ELEMENTS`.
  - Labels match the regex of `findLayout` in `src/puzzle/generate.ts:47`. Hydrogen and halogen counts only run 2 to 9, and `:<n>` fits `[A-Za-z0-9]+`. A test checks Halothane through `findLayout`.
  - Every Atom of the Grid has room for a Bond and gets exactly its valence. So `findLayout` can't reject a label for room.
  - The formula order is C, H, then alphabetical. The halogens in a label are alphabetical. Positions count from 1.
  - Ring Bonds go from the closing Atom to the opening Atom.
  - Errors come left to right, then the Molecule checks, then the count of Atoms on the Grid.
  - The file is about 150 lines, as decision 0037 says.
- **The spec's additions to the Design are sound.** They are: `[nH]` named as written, "character <c> at <n>", `C11` and `C1C1`, nothing after the symbol of a valence-1 Element, an empty text, ring numbers used again, and the direction of a ring Bond. Each is covered by a test.
- **Decision renumbering in 0bcb233 is correct.** 0039 is plan 17's Collections and 0040 is PubChem, with matching anchors and index entries. No `#0039` link still means PubChem. The `review-plan*.md` files of plan 16 don't mention either number.

## Findings

1. **should fix**: `docs/spec/puzzle.md:288`. The list under "a character where it can't be" opens with "These are…", so it reads as complete. But the code also gives "character <c> at <n>" for cases the list leaves out:
   - a ring number with no atom before it: `1CC1` gives "character 1 at 1" (`src/puzzle/smiles.ts:92`)
   - a `%` without two digits after it: `C%`, and `C%1C` gives "character % at 2"

   `C%1C` is even tested (`tests/unit/puzzle/smiles.test.ts:119`), so a test checks behaviour that the spec doesn't state. The sentence also packs three longer items into one sentence. CONTRIBUTING.md says such items become bullets.

2. **should fix**: `docs/spec/puzzle.md:266` and `:291` disagree with `src/puzzle/smiles.ts:22` and `:98`.
   - The spec says "`/` and `\` are single Bonds". It also says a ring with "a different Bond sign at each end" gives "ring 1 has two kinds of Bond".
   - The code treats `/` and `\` as no sign at all. So `C=1CC/1` and `C/1CC=1` read as a double ring Bond, and `C-1CC/1` reads without an error.
   - By the spec's wording, all three are different signs at each end.

   Either the spec should say that `/` and `\` count as no Bond sign at a ring number, or the code should reject them. No test covers this.

3. **should fix**: `docs/spec/puzzle.md:293`. The sentence "It makes the checks below in this order, and each one Atom by Atom" was added in the implementation commit, after the tests. The plan puts spec changes in the (a) commit (README line 186). No test tells this order apart from checking Atom by Atom.
   - With this order, `C[CH]CS(=O)(=O)C` gives "S 4 has 6 Bonds, not 2".
   - Checking Atom by Atom would give "C 2 has 3 Bonds, not 4".

   The test at `smiles.test.ts:145-149` only shows that the halogen check comes first. A test such as this SMILES would pin the order down.

4. **note**: `src/puzzle/smiles.ts:81-89` and `:90-95` accept text that isn't valid SMILES. The spec doesn't list these, and the code reads them without an error:
   - an empty branch, `C()C`
   - nested branches with nothing between them, `C((C))C`
   - a ring number right after `(`, as in `C(1CC1)`
   - a ring number right after `)`, as in `C(C)1CC1`

   PubChem doesn't write these, so this is harmless. But it is a little more than the spec says.

5. **note**: `src/puzzle/smiles.ts:127`. The reason can say "1 Bonds". For example, `[O][O]` gives "O 1 has 1 Bonds, not 2", and `[CH0]C` gives "C 1 has 1 Bonds, not 4".

6. **note**: `src/puzzle/smiles.ts:62`. The regex `H(\d)?` accepts `[CH0]` as 0 hydrogens. That is harmless, but not stated.

7. **note**: `src/puzzle/smiles.ts:58`. `C[C[C]` gives "atom [C[C]" rather than "bracket not closed", because the search for `]` skips a second `[`.

8. **note**: `docs/spec/puzzle.md:295`.
   - "So do `C=Cl` and `CCl(C)C`, for their Cl 2, and `F` and `[H][H]`, for their F 1 and H 1." has three commas and puts information between commas. That breaks CONTRIBUTING's Style.
   - The last sentence, "This check comes before the two below…", now repeats what the new sentence at :293 says.

9. **note**: `docs/spec/puzzle.md:268`. "An `[H]` is a hydrogen of the Atom it is bonded to, as ChEBI writes some." It names a source that the spec and decision 0040 otherwise don't use. Since the SMILES come from PubChem, the reason could just say that some SMILES write hydrogens as `[H]`.

10. **note**: `docs/spec/puzzle.md:260` vs `:268`. "atom" (a SMILES atom) and "Atom" (the domain term) are mixed. "Outside brackets, an atom is…" is followed by "An Atom outside brackets gets…". The Design has the same mix.

11. **note**: `docs/spec/puzzle.md:261`. The plan's step 1 says the spec says that `[ClH]` gives "atom [ClH]". The spec states the rule ("An Element with a valence of 1 has nothing after its symbol") but not that reason. The reason only follows from "anything else it doesn't read" at :284. It is tested at `smiles.test.ts:101`.

12. **note**: `tests/unit/puzzle/smiles.test.ts:39-40`. The comment says "both rings close on its C 3". But in `C1CC12CC2`, ring 2 opens on C 3 and closes on C 5. No test has two rings closing on one Atom at the same time, such as `C1CC2CC12`. That case reads correctly: `… CH:5-CH2:1 CH:5-CH:3`.

13. **note** (for step 4, not this step): `readSmiles` doesn't trim its input. A trailing space gives "character   at 4", which is hard to read. A CR from a file with Windows line endings gives "character \r at 4", where the character can't be seen. `scripts/candidates.ts` may want to trim each SMILES, or the spec may want to say what happens.

## Outcome

1. Fixed in 488d578. The places where a character can't be are bullets, with a ring number with no atom before it and a `%` without two digits. Both have a test.
2. Fixed in 488d578. The spec says that before a ring number `/` and `\` count as no Bond sign, with tests of `C=1CC/1` and `C/1CC=1`.
3. Fixed in 488d578. The spec says that every Atom is checked for too many Bonds before any for too few, with the example and a test of `C[CH]CS(=O)(=O)C`.
4. Kept. PubChem doesn't write these, and rejecting them would add code for text that never comes.
5. Fixed in 488d578. The reason says "1 Bond", with a test of `[O][O]`.
6. Kept. `[CH0]` is harmless, and PubChem doesn't write it.
7. Fixed in 488d578. A `[` before the `]` gives "bracket not closed", with the example `C[C[C]` and a test.
8. Fixed in 488d578. The sentence is split, and the last one says only that a halogen never gets the reasons below.
9. Fixed in 488d578. The reason is "as some SMILES write them".
10. Fixed in 488d578. The spec says that an atom is an atom of the SMILES in that section, and that each one with a valence of more than 1 is an Atom of the Grid. The hydrogens are given to atoms.
11. Fixed in 488d578. The reason "atom [ClH]" is in the list, with its example.
12. Fixed in 488d578. The comment is right, and `C1CC2CC12` tests two rings that close on one Atom.
13. For step 4: `scripts/candidates.ts` trims each name and SMILES.
