# Review of step 2 of plan 15, round 2

All seven findings from round 1 are dealt with, and nothing needs a must fix. The fix adds one new should-fix finding and one note.

Commits reviewed:
- 7d19825 `fix: the generator refuses a halogen written twice in a label (review of step 2 of plan 15)`
- 8d2f01c `docs: outcome of the review of step 2 of plan 15`, which adds the Outcome to `review-step-2.md`

## What I ran

I ran everything in my own `git worktree` at 7d19825, under the scratchpad, with the main checkout's `node_modules` symlinked in. I didn't run anything in the main working tree or change it, and I removed the worktree afterwards.

- `npm run typecheck` is clean.
- `npm test` passes all 345 tests in 19 files. I ran the full suite three times, and it passed each time.
- `npx vitest run` on `generate.test.ts` and `generate-script.test.ts` with the verbose reporter passes all 42 tests. It also gave the timings in finding 1.

## Round 1's findings

1. **Repeated halogen (should fix): fixed.**
   - `src/puzzle/generate.ts:51-53` collects the halogen groups. If a symbol is written twice, the label isn't read.
   - The spec now says "Each symbol is written once." (`docs/spec/puzzle.md:146`)
   - `tests/unit/puzzle/generate.test.ts:105-106` adds `CF2F-CH3` and `CClBrCl-CH3`. Both stop with "can't read".
   - No other case gets through. Hydrogens after halogens and a repeated H were already refused by the pattern.
2. **"difficulty 1" not tested (should fix): fixed.**
   - `tests/unit/puzzle/generate-script.test.ts:32-33` checks `solution: [[0,1,1]],` and `rows: 1, cols: 2, // difficulty 1: 1 Slots, 0 empty`.
   - Together they cover the rest of the spec example at `docs/spec/puzzle.md:155`.
3. **Halothane order (note): kept.** A note may be kept, and the reason given is sound.
4. **Cases that pass at (a) (note): fixed.** The plan (`docs/plans/15-halogens-on-atoms/README.md:94`) names the other three cases and says why they pass at (a).
5. **Comment on hydrogens (note): fixed** at `src/puzzle/generate.ts:157`.
6. **Long comments (note): fixed.**
   - `scripts/generate.ts:6-9` is reflowed into short sentences.
   - The `findLayout` doc comment (`src/puzzle/generate.ts:21-40`) is now three short paragraphs.
7. **Timings (note): fixed.** Pipobroman and Idoxuridine are in `generate.test.ts:40-45`. Step 4 (b) now runs only Sucralose by hand. The timing this added is the subject of finding 1 below.

## Findings

1. **should fix**: the Idoxuridine test takes about 4 s, close to Vitest's default timeout of 5 s. `tests/unit/puzzle/generate.test.ts:43`
   - The test calls `findLayout` twice: once for the Bonds and once for the Bonds written with hydrogens. So it costs about twice the time of one script run.
   - My timings for this test at 7d19825, on a 12-core machine:
     - 3979 ms when only the two generator test files ran.
     - 4040 ms and 4079 ms in two full `npm test` runs.
     - 4106 ms when it ran alone with `-t Idoxuridine`.
   - Pipobroman's test took about 1.0 s.
   - `vitest.config.ts` sets no `testTimeout`, and the test passes none. On a slower or busy machine this test can fail with a timeout. That would make `npm test` and `npm run check` fail now and then, and decision 0010 makes `npm run check` the gate before merging.
   - The plan's note (`docs/plans/15-halogens-on-atoms/README.md:95`) says Idoxuridine takes "2 s". That is one script run, not what the test costs.
   - Possible fixes:
     - give this test case a longer timeout
     - compare the layout with fixed numbers instead of a second `findLayout` run
     - leave Idoxuridine to the run by hand in step 4, as Sucralose is

2. **note**: the plan's timing sentence doesn't count the second run either. `docs/plans/15-halogens-on-atoms/README.md:95`
   - It says the two Puzzles were moved in "as they take 0.6 s and 2 s". Each test runs the generator twice, so they take about 1 s and 4 s.
   - This sentence needs updating along with whatever fixes finding 1.

## Checked with no finding

- The new check builds the `Set` from the symbol of each group (`g[1]`), so `CF2F` and `CClBrCl` are refused. A label with different halogens, such as `CHBrCl`, is still read.
- The fix changes only what step 2 (b) names, `generate.ts` and `scripts/generate.ts`, plus the spec sentence, the tests and the plan. No interface changes.
- No new decision is needed.
- The Outcome has one line per finding. The only finding it keeps is a note, and that line gives the reason.
- The plan's step 2 is marked `[DONE]` with a link to the review, in the same format as step 1 and plan 14.

## Outcome

1. Fixed in `8e48417`: the test of the five layouts has a timeout of 20 s.
2. Fixed in `8e48417`: the plan says each case runs the search twice, about 1 s and 4 s.
