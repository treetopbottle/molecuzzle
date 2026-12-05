# Review of step 1 of plan 16, round 2

Commit reviewed: 488d578 (fix: the findings of the review of step 1 of plan 16), against `review-step-1.md` and its Outcome.

At HEAD (ac2f0f5), `npm run typecheck` passes, `npm test` passes 23 files and 487 tests, and `npm run build` writes `dist/index.html` at 59.1 kB. With `src/puzzle/smiles.ts` from 488d578^, the new tests of `C[C[C]` and `[O][O]` fail. The other new tests pin down behaviour the code already had, as the findings asked.

**Checks**

- **Outcome 1 to 3, 5, 7, 9, 11 and 12 match the commit.**
  - The places where a character can't be are now bullets, with `1CC1` and `C%`.
  - Before a ring number, `/` and `\` count as no Bond sign. The code already worked like this (`ORDERS` maps them to null), and both tests pass.
  - The order of the checks is pinned down by `C[CH]CS(=O)(=O)C`.
  - "1 Bond" is fixed at `src/puzzle/smiles.ts:127`.
  - `C[C[C]` gives "bracket not closed" (`smiles.ts:59`).
  - ChEBI is gone from the spec.
  - `[ClH]` is in the list of reasons.
  - The comment is corrected, and `C1CC2CC12` is added.
- **The code change adds nothing the spec doesn't say.**
- **Kept 4 and 6 are notes. Keeping them is reasonable.** PubChem doesn't write `C()C` or `[CH0]`.

## Findings

1. **should fix**: `docs/spec/puzzle.md:394`. The new sentence "The count is "1 Bond" if it is 1." is in the wrong bullet. It also breaks the next sentence.
   - A count of 1 can't happen under "more Bonds than its valence", because every Atom of the Grid has a valence of at least 2. The test's `[O][O]` is the "fewer" check, in the next bullet.
   - The sentence sits between the `CS(=O)(=O)C` example and "So does `[NH3]C`, as …". So "So does" now follows a sentence it can't refer to.
   - Fix: move the sentence to the end of the bullet at :395, or after "In both of these checks…" at :397.

2. **should fix**: `docs/spec/puzzle.md:395`. "This check comes after the one above for every Atom." can be read either way.
   - It can be read as "for each Atom, the fewer check comes after the more check". That is the Atom-by-Atom order that finding 3 wanted to rule out.
   - Only the example (`C[CH]CS(=O)(=O)C` gives S 4) makes the meaning clear.
   - The Outcome says "every Atom is checked for too many Bonds before any for too few". The spec could say that sentence as it is.

3. **note**: `docs/spec/puzzle.md:397` and `:402`. Finding 10 is only partly done. :361 now says that in this section an atom is an atom of the SMILES, and only atoms with a valence of more than 1 are Atoms of the Grid. But two places still use "Atom" for atoms that aren't on the Grid:
   - :397 says the halogens "are Atoms bonded to it".
   - :402 says "the Atom's place … counts all atoms, also the halogens and each `[H]`", for a reason such as "Cl 1".

4. **note**: `docs/spec/puzzle.md:361`. The sentence "In this section an atom is an atom of the SMILES" comes after the list at :352-359, which already uses "atom" several times. The meaning would be clearer if it came before the list.

5. **note**: `docs/spec/puzzle.md:359`. Two sentences next to each other seem to disagree:
   - "So `/` and `\` are single Bonds."
   - "Before a ring number they count as no Bond sign."

   The code treats `/` and `\` as no Bond sign everywhere. One sentence would say this without the apparent conflict: "They count as no Bond sign, so `C/C` is a single Bond and `C=1CC/1` closes its ring with a double Bond."

## Outcome

1. Fixed in 1a2ae9a. "1 Bond" is after "In both of these checks…", with the example `[O][O]`.
2. Fixed in 1a2ae9a. The spec says "Every Atom is checked for too many Bonds before any is checked for too few."
3. Fixed in 1a2ae9a. The halogens "are atoms bonded to it", and the number after an Element is the atom's place.
4. Fixed in 1a2ae9a. The sentence on atoms comes before the list.
5. Fixed in 1a2ae9a. `/` and `\` count as no Bond sign, with `C/C` and `C=1CC/1` as examples.
