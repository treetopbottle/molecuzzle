# Review of the decisions of plan 16

**State reviewed:** `main` at ac2f0f5, with a clean tree. Steps 1 to 4 of plan 16 are done and reviewed.

**What was reviewed:**

- Decisions 0037, 0038 and 0040, the 0020 note about 0038, and the index in `docs/decisions.md`.
- The decision text came in with c0bb17f and c245178, the fixes a0a78f3 and 9cd0940, and 5a3ab0e, which 0bcb233 renumbered.
- They were read against:
  - `src/puzzle/smiles.ts`, `src/puzzle/alike.ts`
  - `scripts/candidates.ts`, `scripts/layout-text.ts`, `scripts/generate.ts`
  - `docs/spec/puzzle.md`: Puzzle.10 and Generate.04–08
  - `README.md`, `docs/architecture.md` and the plan's Design
  - the plan's review files, where the measurements come from

**Checks:**

- `npm run typecheck` is clean.
- `npm test` passes: 23 files, 487 tests.
- Puzzle.10 takes 55 ms for the 630 pairs.
- No worktree was needed, as there is no tests commit to check.

**Confirmed, no finding:**

- **The index:** 0037 and 0040 are under Technical and 0038 under Game. The titles match the headings, the anchors exist, and the entries are in number order.
- **The renumbering in 0bcb233 is complete.** No link still means PubChem by 0039. The code cites 0040: `smiles.ts:4`, `candidates.ts:7-8` and `smiles.test.ts:73`.
- **0037:**
  - "About 150 lines" holds: `smiles.ts` has 155.
  - Plans 05, 07, 09 and 15 each did use a look-alike script that wasn't kept.
  - The Cost's "keeps the layout with the highest difficulty" matches `candidates.ts:114-117`.
  - The links to Generate.04–08 and Puzzle.10 resolve.
- **0038:** the rule matches `alikeBy` (`alike.ts:61`). Worked out for each size, the limit is 1 at 2 Atoms, n−2 from 3 to 10, 9 from 11 to 19, then 10, 10, 11, 11, 12, 12. Also confirmed:
  - Cystine and Glutathione share 10 points, which is 71% of Cystine's 14.
  - "24 Atoms may hold all 12" fits the limit of 12 at 24.
  - The 6/9/10 single run and the 35 runs (with 0–11 pairs over 9) are as `review-plan-3.md` records them.
- **0040:** Fluorouracil's PubChem SMILES matches the test (`smiles.test.ts:78`). `O=c1[nH]cc(F)c(=O)[nH]1` does give "aromatic atom c", because `=` lets `c` follow and then `c` fails. Each of Why, Cost and Alternatives is there.
- **The 0020 note** fits 0038, and "Morpholine and 1,4-Dioxane are look-alikes" is still true under the "all its points but one" part.
- **`README.md` and `docs/architecture.md`** match the code: the files, who imports them, `layout-text.ts` and the diagram edges.
- **These choices need no decision:**
  - `alikeBy` is a refactor that keeps the rule in one place.
  - The order of checks in `readSmiles` is fully in the spec, with tests.

## Findings

1. **should fix**, `docs/decisions.md:503` (0038 Why). The evidence compares two different measures:
   - The limit of 9 is judged by runs that took the most of 5 shuffles per pair: "0 to 11 shuffled pairs of the 630 went over it".
   - The new rule is judged by "30 more runs of one shuffle per pair, 1 pair went over the limit in 1 run". Taking the most of 5 shuffles raises the counts, so the two numbers can't be compared.
   - On the same 5-shuffle basis, `review-plan-3.md:36-37` found the current rule exceeded in 3 of 35 runs. That is Domoic acid and Picrocrocin at 12 against a limit of 11, and once 10 against 9 at 14–19 Atoms.
   - The conclusion still holds, but the decision should give both rules on the same basis, or say plainly that the bases differ.

2. **should fix**, `docs/decisions.md:555` (0040 Why). "The layout depends on the order of the atoms in the SMILES ([Generate.07](spec/puzzle.md#generate))": Generate.07 doesn't say this.
   - The fact follows from Generate.04, which numbers the Atoms and lists the Bonds in SMILES order, together with Generate.01's "the same arguments print the same layout".
   - Only the plan's Design states it (`docs/plans/16-candidates/README.md:120`).
   - Link Generate.04 and Generate.01 instead, or add a sentence to the spec.

3. **should fix**, `scripts/candidates.ts:124` and `docs/spec/puzzle.md:176`. Nothing records why the formula note exists.
   - The report marks an isomer of a Puzzle ("ok, the formula of Sucrose"), but still calls it ok.
   - No decision says whether an isomer of a Puzzle is wanted, or why the tool notes it without rejecting it. The 36 Puzzles have no repeated formula today.
   - The only earlier rule on isomers was 0022's formula check against removed Puzzles. 0032 superseded it, and its Cost (`decisions.md:402`) names isomers only as a risk.
   - A developer who sees the note has no rule to apply. One sentence in 0037 (why it notes and doesn't reject) or a short decision would close this.

4. **should fix**, `docs/plans/16-candidates/README.md:75-82`. The Design's order of the Molecule checks contradicts the code.
   - It says "Then it checks the Molecule, Atom by Atom", so each Atom would get "more" and then "fewer" before the next Atom.
   - The code (`smiles.ts:124-128`) and the spec check every Atom for too many Bonds before any for too few.
   - Smaller drifts in the Design, all fixed in the spec but not in the plan:
     - `:52` still says "as ChEBI writes some". The spec says "as some SMILES write them".
     - `:49-50` doesn't say that `/` and `\` before a ring number count as no Bond sign.
     - `:81-82`: the list is broken by a paragraph, and the empty text ("no Atom on the Grid") is missing.
     - `:88` names only `sharedPoints` and `lookAlike`. `alikeBy` is recorded only in step 4's line (`:187`).
     - `:131` keeps the formula note off only "already Puzzle". The code and the spec also leave it off "no id" and "the id of line <n>".
     - `:130-134` doesn't mention that a `|` in a cell is written as `\|`.

5. **note**, `docs/decisions.md:510` (0038 Cost). "About 4 s" for 4950 pairs comes from the plan review's prototype. The implemented `sharedPoints`, measured in `review-step-2.md`, takes 1.2–1.3 s for 100 random 24-Atom layouts, and 2.3 s in the worst case. "About 4 s" is a safe upper bound but overstates the cost; "1 to 2 s" would match the latest measurement.

6. **note**, `docs/decisions.md:508` (0038 Cost). "The tool then tries the next seed" doesn't describe the script. It searches all seeds before it measures, and it keeps another seed's layout only if one isn't a look-alike. If every seed's layout is one, the result is "look-alike of …" and nothing more is tried.

7. **note**, `docs/decisions.md:505` (0038 Why). The example given for "all its points but one" is Morpholine and 1,4-Dioxane on the same points. But they share all 6 points, which is the case of the sentence before it. Nothing illustrates the "but one" part.

8. **note**, `docs/decisions.md:499` (0038). The first paragraph repeats Generate.06's limit for each size almost word for word. Review.md asks a decision to say why, not what. The two copies can drift apart; a single link to Generate.06 would do.

9. **note**, `docs/decisions.md:487` and `:492` (0037 Cost and Alternatives).
   - "`generate.ts` is already such a file": `solver.ts` is one too.
   - "Their tests are next to those of `generate.ts`" doesn't explain where the source lives. The tests of the scripts are in `tests/unit/puzzle/` as well.
   - "The game's tests don't import from `scripts/`" is how things are today. No rule says it. The real reason is the first half: the test of Puzzle.10 uses `alike.ts`.

10. **note**, `docs/decisions.md:401` (0032 Why). It says that whether a new Puzzle is unlike the others "is judged when it is made". Since 0038, Puzzle.10 also tests it. A "Since 0038" line would keep 0032 current.

11. **note**, `docs/plans/16-candidates/README.md:114` and `:120`. Three choices of the script are explained only in the plan's Design or not at all:
    - Worker threads, with the script as its own worker: the why, 5–30 s per search, is in the Design.
    - The default of 3 seeds: no why anywhere.
    - The tie-break "fewer points, then the lower seed": no why anywhere.

    None of them needs a decision. The tie-break toward a smaller Grid, for 0019's phone, and the time a run takes could each get one clause in 0037's Cost.

12. **note**, `docs/decisions.md:3` against 0bcb233. The header says "Don't renumber". 0040 was renumbered from 0039 four minutes after it was written, because plan 17's draft already used 0039. Nothing was pushed in between and no link was left behind. It is the same kind of exception as the dropped 0014, which the header mentions. The header could mention this one in the same way.

No must-fix findings.

## Outcome

1. Fixed in a790a29. Decision 0038 gives both rules on the 5-shuffle basis of the same 35 runs: 0 to 11 pairs over 9, and 3 runs with one pair over this rule's limit. The 30 runs of one shuffle are named as such.
2. Fixed in a790a29. Decision 0040 links Generate.04 and Generate.01, and says the Atoms and Bonds are listed in the order of the SMILES.
3. Fixed in a790a29. Decision 0037's Why says that the report notes an isomer of a Puzzle and doesn't reject it, and why the developer decides.
4. Fixed in 4e5d81d and a790a29. The Design checks every Atom for one problem before the next, and leaves the note off "no id" and "the id of line". It writes a `|` as `\|`, drops ChEBI and says that `/` and `\` count as no Bond sign. It has the empty text and `alikeBy`.
5. Fixed in a790a29. Decision 0038 gives the 1 to 2 s measured in the review of step 2.
6. Fixed in a790a29. The tool keeps the layout of another seed if one isn't a look-alike.
7. Fixed in a790a29. The example of "all its points but one" is Morpholine and a copy with one CH₂ written as CH₃.
8. Kept. The limit for each size is the why of the rule: it shows how the rule follows chance as layouts grow.
9. Fixed in a790a29. Decision 0037 names `generate.ts` and `solver.ts`, and gives the test of Puzzle.10 as the reason.
10. Fixed in a790a29. Decision 0032 says that since 0038 a test checks that a new Puzzle is unlike the others.
11. Fixed in a790a29. Decision 0037's Cost says why the smaller Grid wins a tie, and why the searches run in parallel with 3 seeds.
12. Fixed in a790a29. The header names the renumbering of 0040, next to the dropped 0014.
