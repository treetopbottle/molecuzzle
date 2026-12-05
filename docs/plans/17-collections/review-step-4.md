# Review of step 4 of plan 17: The report knows the Collections

Commits reviewed: 06f820a (test: the candidates report knows the Collections (Generate.07, Generate.08)) and 8e0e09c (feat: the candidates report says where a candidate goes in its Collection).

Checked: at 8e0e09c, in a separate worktree, `CHROMIUM_PATH=/usr/bin/chromium npm run check` passes 541 unit, 47 end-to-end and 13 screenshot tests. At 06f820a the example, Kojic acid, the empty After and the two tests that use the new example fail, as expected. A line may end with a tab and a Collection. A line with no tab, more than two, or an unknown Collection stops the script with status 1 and names the line. After follows the Design: the last Puzzle of the Collection that isn't harder, "first in <Collection>", "by what it teaches" and empty. The entry has 6 and 8 spaces. Acetaldehyde is ok, and the spec's table and entries match the test. No stale text about the old After or the 4-space indent remains.

## Findings

1. **should fix**, docs/spec/puzzle.md:360: "And Halothane, with a difficulty of 1, would go before Puzzle 28, Fluorouracil, with 11, so it is first in Medicine cabinet" has five commas and three ideas. CONTRIBUTING.md allows one comma per sentence.
2. **note**, docs/spec/puzzle.md:222: the After bullet has two sentences with two commas each. Its subject also changes: "the Collection that its line names", then "If it names Everyday molecules", where "it" is the candidate, then "If the line names no Collection". Saying "the line" every time would be clearer. The plan's Design has the same wording.
3. **note**, tests/unit/puzzle/candidates-script.test.ts:89: the test of an unknown Collection or three tabs passes at 06f820a, as the old script stopped on any second tab. This is acceptable: the outcome didn't change, the spec gives no message, and the test still guards the new code. A known Collection is covered by the example test, which fails at 06f820a.
4. **note**, tests/unit/puzzle/candidates-script.test.ts:138: no test pads a Collection name with spaces, though Generate.07 says the script trims each part. The code trims all three (`scripts/candidates.ts:75`).
5. **note**, scripts/candidates.ts:8-9: the header comment now says what the script does, which resolves round 2's finding 1 of step 2. Its lines are wrapped unevenly.
6. **note**, scripts/candidates.ts:167: `afterIn` takes Everyday molecules to be `collection === 0`. This agrees with the spec, as Puzzle.11 puts it first and a test of Puzzle.11 checks the order.

## Outcome

1. Fixed in 56604ce: the line is three sentences, each with at most one comma.
2. Fixed in 56604ce: the bullet says "the line" each time, and no sentence has more than one comma.
3. Kept: the outcome of the rule didn't change, and the test guards the new code.
4. Fixed in 56604ce: the test of trimming pads Kojic acid's Collection, which gives "28 Fluorouracil".
5. Fixed in 56604ce: the comment is wrapped evenly.
6. Kept: Puzzle.11's test checks that Everyday molecules comes first.
