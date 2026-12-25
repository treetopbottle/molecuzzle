# Decisions

Any decision made about the project.

One short entry per decision. Don't renumber or rewrite: mark one `Superseded by NNNN` instead, or `Partly superseded by NNNN` when a later one changes only part of it. A correction that keeps the choice, such as a path or a name, is made in place. An open question is `Undecided`. Make sure to add each entry to the index, under its category. Entries stay in number order below the index. There is no 0014: it was dropped before it was merged. 0040 was renumbered from 0039 before it was pushed, as plan 17 already used 0039.

## Index

### Game

What the Player does and what the rules are.

- [0001: A simplified valence model](#0001)
- [0002: Every hydrogen is an Atom on the Grid](#0002)
- [0003: All Puzzles are open](#0003)
- [0004: Show solution doesn't solve a Puzzle](#0004)
- [0008: Every Puzzle has exactly one solution](#0008)
- [0015: Every Puzzle in progress is kept, until it is solved or reset](#0015)
- [0017: A solved Puzzle keeps its Puzzle Progress, until it is reset](#0017)
- [0018: New Puzzles go at the end](#0018)
- [0019: Grids of at most 6 rows by 5 columns](#0019)
- [0020: New Puzzles are harder, and unlike the others](#0020)
- [0021: Puzzles are in order of difficulty](#0021)
- [0022: Removed Puzzles are kept, and not added again](#0022)
- [0023: Hydrogens are drawn on their Atom, not placed on the Grid](#0023)
- [0024: Puzzles have loops](#0024)
- [0025: Atoms don't show what they need, and may have too many Bonds](#0025)
- [0027: The panel shows the open Puzzle's difficulty, as a number](#0027)
- [0031: A shown solution isn't saved](#0031)
- [0032: Removed Puzzles are deleted](#0032)
- [0033: Puzzles need no loops](#0033)
- [0034: Making an empty Slot weaker gives a triple Bond](#0034)
- [0035: Show solution opens a view of its own, and the Player can still solve the Puzzle](#0035)
- [0036: Halogens are drawn on their Atom, as hydrogens are](#0036)
- [0038: The limit for look-alikes grows with the size of the larger layout](#0038)
- [0039: Puzzles are in Collections, and the first one is a tutorial](#0039)
- [0041: The panel names the open Puzzle's Collection, and what a tutorial Puzzle teaches](#0041)
- [0042: Kitchen and fruit comes before In the lab](#0042)
- [0043: Each Collection after the first has 15 Puzzles](#0043)
- [0044: A solved Puzzle opens with its solution, and its Puzzle Progress isn't saved](#0044)
- [0045: Each page has an address and is in the browser's history](#0045)
- [0046: The menu's buttons stay in one spot, and one turns into the way back](#0046)

### Technical

How the code and its data are built.

- [0005: Global Progress lives in the browser](#0005)
- [0006: ES modules, built into one HTML file](#0006)
- [0011: Three components, wired in one place](#0011)
- [0012: Schemas as JSON files, checked by the tests](#0012)
- [0016: Global Progress keeps its key while it only gains fields](#0016)
- [0026: The generator places Atoms in line with their partners, and backs up](#0026)
- [0028: Each component's interface is a file of types, in the terms of the side that uses them](#0028)
- [0029: TypeScript, checked by tsc and run as it is](#0029)
- [0030: The look is one theme, in `src/ui/theme.ts`](#0030)
- [0037: New Puzzles start from SMILES, read by our own code](#0037)
- [0040: Candidates take their SMILES from PubChem, with the double Bonds written out](#0040)

### Testing and publishing

How changes are checked and shared.

- [0007: Vitest for the components, Playwright for the built page](#0007)
- [0009: A GitHub Pages build per branch, from a gh-pages branch](#0009)
- [0010: Failing checks block production, not branch builds](#0010)
- [0013: Screenshots in the spec, made in a container](#0013)

<a id="0001"></a>
## 0001: A simplified valence model

Accepted (2026-11-10). Partly superseded by [0025](#0025): its Why on the badge; the valence model stays.

Each Element has one valence, the number of Bonds it needs; there are no charges, ions or lone pairs.

- **Why:** a Player can learn the rule in a minute ("C needs 4"), and the badge on each Atom shows how many it still needs.
- **Cost:** Molecules that need formal charges can't be Puzzles: carbon monoxide, nitric acid, nitro groups, salts. Nor can those where an Element has another number of Bonds than its one valence, such as S with 4 or 6 in DMSO, sulfuric acid or SF₆. Puzzles are chosen to fit.
- **Alternatives:** formal charges and lone pairs: closer to real chemistry, but much harder to show and to reason about.

<a id="0002"></a>
## 0002: Every hydrogen is an Atom on the Grid

Accepted (2026-11-10). Superseded by [0023](#0023).

Every H is an Atom on the Grid that the Player bonds, instead of hydrogens being implied as in skeletal formulas.

- **Why:** the puzzle is "every Atom gets exactly its Bonds"; an H can take only one, so it is part of what the Player reasons from, and hiding it would hide part of the puzzle.
- **Cost:** bigger Grids (13 Atoms for Alanine, 19 for Valine), which limits how big a Molecule can be, especially on a phone.
- **Alternatives:** implicit hydrogens: smaller Grids, but each Atom would need its H count shown, and fewer Bonds would be left to reason about.

<a id="0003"></a>
## 0003: All Puzzles are open

Accepted (2026-11-10). Partly superseded by [0018](#0018), which [0021](#0021) superseded in turn: the order is easiest first again, measured by difficulty. Partly superseded by [0039](#0039) too: the Puzzles are in Collections, and only each Collection after the first is easiest first.

No Puzzle is locked; the order, easiest first, only suggests a path.

- **Why:** a stuck Player can skip ahead, and someone who knows the basics can jump in.
- **Cost:** less sense of progression.
- **Alternatives:** unlock one by one: frustrating, and the Show solution button undercuts it anyway.

<a id="0004"></a>
## 0004: Show solution doesn't solve a Puzzle

Accepted (2026-11-15). Partly superseded by [0015](#0015): Show solution writes the Puzzle Progress to Global Progress, but never a solved mark. Since [0031](#0031) it writes nothing again. Superseded by [0035](#0035).

Show solution shows the answer on the Board and changes nothing in Global Progress: an unsolved Puzzle stays unsolved, until the Player clicks Reset and builds it.

- **Why:** a stuck Player can learn from the answer and still solve every Puzzle, while ✓ still means "built it myself".
- **Cost:** Global Progress doesn't tell which Puzzles were solved only after seeing the solution.
- **Alternatives:** a "Solution seen" mark: an extra state to show and store, and a mark that stays on Puzzles the Player solved afterwards. Counting it as solved: ✓ means nothing. No solution button: Players get stuck.

<a id="0005"></a>
## 0005: Global Progress lives in the browser

Accepted (2026-11-10)

Global Progress is kept in `localStorage`, in the format of [Global Progress](spec/schemas.md#global-progress); the game works without it.

- **Why:** no server or accounts; the built file opens from disk ([0006](#0006)).
- **Cost:** Global Progress is per browser and device, and goes when site data is cleared.
- **Alternatives:** a server with accounts: hosting and personal data for a small game.

<a id="0006"></a>
## 0006: ES modules, built into one HTML file

Accepted (2026-11-11). Partly superseded by [0029](#0029): the code is TypeScript, not plain JavaScript; esbuild still bundles it into one file.

The code is plain JavaScript in ES modules in `src/`; `npm run build` bundles them with esbuild and inlines the bundle and CSS into `dist/index.html`. Dependencies are for development only.

- **Why:** modules are components with small interfaces that tests import directly; the built file still opens from disk, offline, with no server.
- **Cost:** a build step and Node.js to develop; `dist/` isn't in git, so playing needs a build.
- **Alternatives:** loading `src/` as modules in the browser: needs a server, since browsers don't load modules from `file://`. A framework: more than the page needs.

<a id="0007"></a>
## 0007: Vitest for the components, Playwright for the built page

Accepted (2026-11-11)

Puzzle, Storage, the UI (in happy-dom) and the wiring in `src/app.ts` (with fakes) are tested with Vitest; the built page with Playwright in Chromium, at 1280×800 and, for layout, 390×844. Expected results are inline snapshots: the Board drawn as text (`tests/helpers/draw.ts`) and accessibility snapshots of the page. A test's name starts with the rule ids it covers.

- **Why:** inline snapshots read like the spec's examples; testing the page through roles and names also keeps the Board usable with a screen reader and keys.
- **Cost:** two test runners; Playwright needs a Chromium download or `CHROMIUM_PATH`.
- **Alternatives:** `node:test`: no inline snapshots. Only Playwright: slower, and rules are hard to reach through the page.

<a id="0008"></a>
## 0008: Every Puzzle has exactly one solution

Accepted (2026-11-11)

A solver (`src/puzzle/solver.ts`) counts the solutions of a Grid; a test checks each Puzzle has exactly one, and that it is the one Show solution shows. Any Puzzle Progress where every Atom is complete and all join up is then that solution, so the game doesn't compare Molecules.

- **Why:** a logic puzzle needs one answer to reason towards; with it, the game never has to match the Puzzle Progress against a Molecule.
- **Cost:** some Molecules can't be Puzzles: any ring of alternating Bonds, such as Benzene, has two solutions. So has any even ring whose Bonds can be made one stronger and one weaker in turn, down to no Bond, while every Atom keeps its count and all stay joined: a purine such as adenine or guanine, or a β-lactam fused to a second ring, as in penicillin (found while making plan 09).
- **Alternatives:** accept any valid Puzzle Progress and name it: back to matching Molecules, and Puzzles with many answers.

<a id="0009"></a>
## 0009: A GitHub Pages build per branch, from a gh-pages branch

Accepted (2026-11-11)

GitHub Actions builds every push, and `scripts/publish-pages.sh` commits the build to the `gh-pages` branch: `main` at the root, other branches in `branches/<name>/`. Pages serves that branch.

- **Why:** anyone can try a branch from a link, without installing anything; every branch that builds is published, so work in progress can be tried too.
- **Cost:** a `gh-pages` branch that grows with every publish, and our own script to keep it; Pages has to be set to deploy from that branch once, by hand. The tests don't run on GitHub ([0010](#0010)).
- **Alternatives:** `actions/deploy-pages`: replaces the whole site on each deploy, so only one branch can be online. Netlify or Vercel previews: another service and account.

<a id="0010"></a>
## 0010: Failing checks block production, not branch builds

Accepted (2026-11-15)

The Pages workflow doesn't run the tests: every branch that builds is published. GitHub Pages is staging, the build of `main` at the root of the site included; there is no production yet. Failing checks, those of `npm run check` and any added to it later, block merging to `main`, and so production, once there is one that `main` is deployed to. `npm run check` must pass before a merge to `main`.

- **Why:** a branch build is continuous delivery: it is there to try a change, also one that doesn't pass its checks yet, while it is fixed. `main` is what production will be deployed from, so only that has to pass every check.
- **Cost:** a branch build can be broken. Nothing on GitHub enforces the checks yet: they are run by hand before merging, and a push straight to `main` is published to GitHub Pages without them.
- **Alternatives:** run the tests in the Pages workflow and publish only passing builds: a change with a failing check can't be tried from a link. Run the checks on GitHub and require them for `main`: enforced, but with few or no pull requests not worth setting up yet.

<a id="0011"></a>
## 0011: Three components, wired in one place

Accepted (2026-11-15). Since [0028](#0028), the Element symbols are also written out in `puzzle/api.ts`, and `tsc` checks in the Glue that the UI has a look for each of the Puzzle's; the valences and the undo limit stay copies that nothing checks.

The code is three components: Puzzle (`src/puzzle/`: the Puzzles, the rules, the solver and the generator), Storage (`src/storage/`: what is kept in the browser) and UI (`src/ui/`: the page, what it shows and what the Player does). A component imports only from itself. `src/browser.ts` and `src/app.ts` are not a component: they import the components and wire them together, handing each what it needs from the others as arguments, and add nothing of their own, so they have no spec: what they do is in the features they wire. The rules produce no text for the Player: they give a status or a reason, and the UI words it. The spec has a file per component.

- **Why:** each component can be read, specified and tested on its own, and replaced: `app.ts` gets the storage and the Puzzles passed in, so tests can pass their own.
- **Cost:** more files and folders for a small game; every text goes through the UI, also for a status the rules already know. What two components both need is written in each: the Element symbols in the Puzzle's `elements.ts` and the UI's `elements.ts` and in the Puzzle schema, the valences in `puzzle/elements.ts` and in the rule the panel shows (since plan 08 the key of the panel gets them from the Glue, so only the rule's text is a copy), and the undo limit in `game.ts`, `global-progress.ts` and the Global Progress schema. A new Element means changing all of those, and the spec.
- **Alternatives:** the flat `src/` as it was: fewer files, but the boundaries were only in comments, and the wiring was mixed with the panel's DOM. A framework or a container for dependency injection: more than the page needs ([0006](#0006)). The wiring as a fourth component: but it adds nothing and has no spec.

<a id="0012"></a>
## 0012: Schemas as JSON files, checked by the tests

Accepted (2026-11-15). Since [0028](#0028), the formats are also types, written by hand: a second description, as this entry's Alternatives warn, kept together only as far as the same data is checked by both: the tests check the data against the schemas, and `tsc` checks it against the types where the code holds it, such as `PUZZLES`; nothing compares a type with its schema, so a constraint only one of them has, such as a range, can differ unseen.

The schemas are JSON Schema files in `docs/spec/schemas/`, described in [schemas.md](spec/schemas.md). The tests check the data against them with Ajv: every Puzzle, the Bonds of a game, and the stored Global Progress.

- **Why:** a schema that is checked stays true; a JSON file can be read by the tests, and by any tool in any language.
- **Cost:** a development dependency; the schemas are outside the Markdown, so schemas.md links them instead of showing them. The page itself still checks what it loads by hand, as Ajv isn't part of it; the tests check that it agrees with the schema.
- **Alternatives:** schemas inline in schemas.md, as before: one place to read, but unchecked, or the tests have to parse Markdown. Checks written by hand in JavaScript: no dependency, but a second description of each format, which can drift from the schema. Schemas in `src/`, next to the code of their component: but the spec links them, and no code reads them.

<a id="0013"></a>
## 0013: Screenshots in the spec, made in a container

Accepted (2026-11-15)

The [UI spec](spec/ui.md) shows the page and its parts as screenshots. Playwright compares the page with them at its default tolerance, and only inside Playwright's own image, of the same version as `@playwright/test`, in Podman or Docker; the README has the commands.

- **Why:** the spec shows the look, which words can't. The image fixes the browser, the fonts and the rendering, so the same commit gives the same pixels on every machine, and a screenshot changes only with the page or with `@playwright/test`, in the same commit.
- **Cost:** taking or checking screenshots needs Podman or Docker, and so does `npm run check`, which checks them. Updating `@playwright/test` means remaking the screenshots. On an arm machine the image runs emulated, and slowly. Images in git, a new copy with every change.
- **Alternatives:** a tolerance instead of a container: no Podman or Docker, but a different font moves glyphs by whole pixels, which no colour threshold absorbs, and small changes go unseen. A wider tolerance than the default can still be set in the config, if this turns out too strict. The browser on each machine: no setup, but every system update can change the pixels. Only accessibility snapshots, as before: they don't show the look.

<a id="0015"></a>
## 0015: Every Puzzle in progress is kept, until it is solved or reset

Accepted (2026-11-15). Partly superseded by [0017](#0017): solving keeps the Bonds, but still ends the undo history. Since [0044](#0044), solving removes the saved Bonds again, and resetting a solved Puzzle saves an entry with no Bonds. Partly superseded by [0031](#0031): whether the solution was shown isn't kept, and nothing is kept while it is shown. Since [0035](#0035), Show solution doesn't change the Puzzle Progress. There is no shown solution to keep.

Global Progress keeps, for every Puzzle in progress, its Bonds, whether the solution was shown, and its undo history, after every change. Solving or resetting a Puzzle removes them, and its undo history in the game too: Reset can't be undone. Show solution now writes to Global Progress, but never a solved mark: the Global Progress of [0004](#0004) is the solved marks.

- **Why:** a Player can leave any Puzzle, or lose the browser, and come back to it as they left it, Undo included. Keeping whether the solution is shown stops a reload from counting a shown solution as solved ([0004](#0004)). Once a Puzzle is solved its Puzzle Progress tells nothing more, and Reset is how a Player starts again, so both end what is kept.
- **Cost:** Reset can't be undone, so it asks first; after solving there is nothing to undo. Up to 101 lists of Bonds per Puzzle in the browser, all rewritten on every change, and a full storage keeps no newer change; a Puzzle left half done stays there until it is solved or reset. With the game in two tabs, the last one to save wins. An older build without this, such as an old branch build, drops the Puzzles in progress on its next save, as the origin is shared ([0009](#0009)).
- **Alternatives:** only the open Puzzle's Puzzle Progress: less to store, but leaving a Puzzle loses it, and Undo after a reload. Puzzle Progress without the undo history: smaller, but nothing to undo after coming back. Reset that Undo brings back, as before: then only solving ends the history. Reset that Undo brings back until the page closes, without keeping that: less final, but the Puzzle Progress after a reload isn't the one before it. Saves that read what is stored first and change only what their page changed: two tabs keep each other's Global Progress, but more code for a rare case.

<a id="0016"></a>
## 0016: Global Progress keeps its key while it only gains fields

Accepted (2026-11-21). Partly superseded by [0017](#0017): the key also stays when a field holds more entries, as long as older builds still read each entry right. The key it named was `molecuzzle-v2`; [0023](#0023) changed the meaning of the stored Bonds, so Global Progress moved to `molecuzzle-v3`. The next release moved it to `molecuzzle-v4`, so that solved Puzzles are not remembered, and renaming its field `boards` to `puzzleProgress` (2026-11-30) to `molecuzzle-v5`: only testers had played, so they start again, and no code reads the old name. [0031](#0031) dropped the field `revealed` from each entry (2026-12-04), so it moved to `molecuzzle-v6`: older builds need the field and would drop every entry without it, and an old entry that has it set, with the solution's Bonds, would load as solved.

Global Progress stays under its key when a change only adds an optional field to it, as `puzzleProgress`, then `boards`, did ([0015](#0015)). Only a field that changes its name, meaning or format gets a new key.

- **Why:** older Global Progress is still valid Global Progress, so no Player loses their solved Puzzles, and there is no migration code.
- **Cost:** an older build on the same origin ([0009](#0009)) loads the Global Progress and drops the fields it doesn't know on its next save. The key says nothing about which fields there are.
- **Alternatives:** a new key for every change: older builds keep their own Global Progress, but every Player starts over, unless the new build reads the old key. A version field inside Global Progress, with a migration for each version: exact, but code for every change, more than an optional field needs.

<a id="0017"></a>
## 0017: A solved Puzzle keeps its Puzzle Progress, until it is reset

Superseded by [0044](#0044). Accepted (2026-11-21)

Solving a Puzzle keeps its Puzzle Progress in Global Progress, with nothing to undo, so it opens again solved; only Reset removes it. A Puzzle marked solved with no Puzzle Progress kept opens with no Bonds.

- **Why:** going back to a solved Puzzle shows the Molecule the Player built, and its name and fact, as a collection; Reset, which asks first, is how a Player plays it again. A solved Puzzle Progress is the solution ([0008](#0008)), so it can't be wrong. The key stays ([0016](#0016)): `puzzleProgress`, then `boards`, holds more Puzzles, but its entries keep their format, and an older build opens a solved entry as solved.
- **Cost:** one more entry in Global Progress per solved Puzzle, a few Bonds each. Puzzles solved before this have no Puzzle Progress kept, so they open with no Bonds until they are solved again. Playing a solved Puzzle again takes a Reset. An older build on the same origin ([0009](#0009)) removes a solved Puzzle Progress the next time it opens that Puzzle.
- **Alternatives:** open every Puzzle marked solved with its `solution`, with nothing kept: also works for Puzzles solved before, but then a Reset needs a mark of its own in Global Progress, or the solution is back the next time it opens. Open solved Puzzles with no Bonds, as before: nothing to see of what was solved.

<a id="0018"></a>
## 0018: New Puzzles go at the end

Accepted (2026-11-21). Superseded by [0021](#0021).

New Puzzles are added after the last one, easiest first among themselves, instead of between the Puzzles by how hard they are. A Puzzle keeps its number once it is published.

- **Why:** a Player who has solved the first Puzzles finds the new ones after them, not scattered among solved ones; the numbers in the spec, the tests and the Players' heads stay the same. Global Progress is by the Puzzles' ids ([schemas](spec/schemas.md#global-progress)), so it would survive either way.
- **Cost:** the whole list is no longer easiest first ([0003](#0003)): a batch of easy Puzzles can follow hard ones, as the Puzzles with new Elements follow Alanine.
- **Alternatives:** keep the whole list easiest first, renumbering the Puzzles after each insert: the best path for a new Player, but every number in the spec and the tests moves, and a returning Player has to look for what is new. Groups or chapters of Puzzles: a clear path per group, but a new part of the UI.

<a id="0019"></a>
## 0019: Grids of at most 6 rows by 5 columns

Accepted (2026-11-21). Its reasons are partly from before [0023](#0023) and [0024](#0024): with the hydrogens on their Atoms, Grids are smaller, and Puzzles grow harder by their loops, not by empty Slots. Valine, its example, is removed; Citric acid's 6 by 3 and Glucose's 3 by 5 now come nearest the limit, and the hex grid of its cost is in the backlog. The limit and the sizes on the screen still hold. Since [0026](#0026) Molecules of up to 25 Atoms have layouts on 6 by 5, and at plan 09 nine Puzzles used all of it, such as N-Acetylneuraminic acid and Prostaglandin E2; what still waits for the hex grid is the Molecules with no layout there. Since [Input.06](spec/ui.md#board) a tap on an Atom does nothing. So this decision's reason against smaller cells is now about the Slots: the parts between the balls would get too short to tap.

No Puzzle's Grid is wider than 5 columns or taller than 6 rows, and the generator looks for no larger ones unless it is told to.

- **Why:** on a phone, 390 px wide, the Board shrinks to fit ([Layout.01](spec/ui.md#main-menu)). At 5 columns a C or an O is 36 px across, 62% of its size on a computer, still large enough to see and to tap next to; at 6 columns it would be about 30 px. A Board of 6 rows by 5 columns is then about 400 px tall, so it fits on the screen with its status line; on a computer, at 1280×800, it fits too, if only just. Larger and harder Puzzles have to grow by more Atoms on the same Grid, with more Slots left empty, not by a bigger Grid.
- **Cost:** some Molecules don't fit, or have no layout with exactly one solution in that size: Valine, with 19 Atoms, has layouts only on the full 6 by 5. Larger Molecules wait for a Grid with more neighbours per Atom, such as the hex grid in the backlog ([decision 0002](#0002)'s cost).
- **Alternatives:** larger Grids that scroll sideways on a phone: goes against Layout.01, and the Board is hard to see whole. Zooming or panning the Board: more UI, and the Player loses sight of the Molecule. Smaller cells for large Grids: the Atoms get too small to tap.

<a id="0020"></a>
## 0020: New Puzzles are harder, and unlike the others

Accepted (2026-11-21). Partly superseded by [0021](#0021), which measures how hard every Puzzle is, in place of a threshold for Puzzles 22 to 28, and by [0022](#0022), which removed the look-alikes of the batch before (Halothane stays, Iodoethane went). Its Puzzle numbers are those from before plan 06, and its Puzzle.05 was that threshold; the id now names the difficulty. Since [0023](#0023), "the same valence" means the same need, valence minus hydrogens: CH₂, NH and O all need 2, so Morpholine and 1,4-Dioxane are look-alikes, and its "Cl for H" no longer came up until [0036](#0036). Partly superseded by [0036](#0036), which puts the halogens on their Atoms. The need is then the valence minus the hydrogens and halogens. So CH₂Cl and CH₃ both need 1. Partly superseded by [0038](#0038): its limit of 9 points is replaced by one that grows with the larger layout. A test now checks it.

A batch of larger Puzzles is made harder by the Slots its solution leaves empty: Puzzles 22 to 28 each leave at least 5 ([Puzzle.05](spec/puzzle.md#puzzle)). And no new Puzzle's layout is another's, or nearly so, turned, flipped, or with other symbols of the same valence.

- **Why:** an empty Slot is a Bond the Player has to rule out, so it counts the reasoning a Puzzle asks for, and it is what the generator already makes as large as it can. 5 is more than any Puzzle before but Alanine, and lets Lactic acid, the smallest, open the batch. A layout the Player has solved before plays the same with S for O or Cl for H, so it adds nothing.
- **Cost:** Lactic acid isn't harder than Alanine. Each later batch needs its own rule. Whether layouts are alike is checked while a batch is made, not by a test: for this batch, by a script that isn't kept, which found no new layout with more than 9 of its points on Atoms of the same valence in another Puzzle, under any turn, flip or shift. In the batch before, Puzzles 16, 17, 18, 19 and 21 are the layouts of 5, 3, 6, 6 and 20 with other symbols; they stay, as that batch adds Elements, not harder logic.
- **Alternatives:** the number of Atoms alone: a larger Grid of easy Bonds isn't harder. A difficulty from the solver, such as the steps a Player needs: nearer to how hard a Puzzle feels, but new code and a measure to tune. A threshold of 6: Lactic acid and Ethyl acetate drop out. A test that no two layouts are alike: the batch before would need five exceptions.

<a id="0021"></a>
## 0021: Puzzles are in order of difficulty

Accepted (2026-11-21). [0024](#0024) counted loops in place of empty Slots; that is undone (2026-11-22, below). Since [0027](#0027) the panel shows the difficulty, the last of its Alternatives. Since [0033](#0033) Puzzles need no loops, so Puzzle.08 is gone. Partly superseded by [0039](#0039): the order by difficulty holds within each Collection after the first, not in the whole list.

Every Puzzle has a difficulty, its Slots plus twice those its solution leaves empty ([Puzzle.05](spec/puzzle.md#puzzle)), and the list is in that order, easiest first. A new Puzzle goes where its difficulty puts it, after those of the same difficulty, and the Puzzles after it move up a number.

- **Why:** the list is a path from easy to hard ([0003](#0003)), so its order should follow one measure, not when a Puzzle was added. Each Slot is a connection the Player looks at; an empty one is also a Bond to rule out, and that reasoning is what makes a Puzzle hard, so it counts twice. Both are counted from the Puzzle, with no judgement, and the generator prints the difficulty of a layout it finds.
- **Cost:** adding a Puzzle renumbers those after it, and the examples, tests and screenshots that name them. Global Progress is by id ([schemas](spec/schemas.md#global-progress)), so Players keep it, but a Player's next unsolved Puzzle can turn up among solved ones. The measure doesn't see how a Bond's order follows from its neighbours, so Puzzles of the same difficulty can feel different, and a tie goes to the Puzzle that was there first.
- **Since 0024:** the difficulty is the Slots plus twice those the solution leaves empty again. Counting loops counted a Molecule's own ring as a choice though the Player only traces it: Cyclohexanol and Cyclohexane-1,4-dione, one empty Slot each, were found too easy in play at 12 and 13, level with Serine and Benzoquinone. Counted by empty Slots they are 10 and 11, and Morpholine and Cyclohexene drop to 9, so they now come before Glycerol; Biotin, 32, comes before N-Acetylglucosamine, 33. Puzzle.08, at least 2 loops, stays.
- **Alternatives:** new Puzzles at the end, easiest first per batch ([0018](#0018)): stable numbers, but a hard batch is followed by an easy one, and "easiest" was a judgement. Empty Slots alone: a larger Grid with as few left empty isn't easier. A difficulty from the solver, such as the steps a Player needs: nearer to how hard a Puzzle feels, but new code and a measure to tune. Showing the difficulty to the Player: not asked for yet.

<a id="0022"></a>
## 0022: Removed Puzzles are kept, and not added again

Accepted (2026-11-21). Superseded by [0032](#0032). Partly superseded by [0024](#0024): after the tutorial, a new Puzzle earns its place with at least 2 loops. Its Cost's numbers are from before plan 07. Since then some Puzzles are removed for the layouts tried, such as Threonine and Valine, whose loops close on CH₃ and OH, and the formula check keeps out more isomers, such as 1,4-Dioxane, which has Ethyl acetate's formula. They stay barred all the same: the check stays one simple test, and a Molecule whose loops close on one-Bond Atoms gives little to choose in any layout. To add one again, a plan takes it out of the table of removed Puzzles, with why. Cyclohexanol and Cyclohexane-1,4-dione went too, after play (2026-11-22): rings on a narrow ladder with one empty Slot, too easy for their difficulty; N-Acetylglucosamine and Biotin, harder than Citric acid, took their place.

Eight easy Puzzles were taken out of the game: those with no empty Slot, nothing to rule out, beyond the first Puzzles that teach single, double and triple Bonds, and those that are another Puzzle's layout with other symbols ([0020](#0020)). The same holds for a new Puzzle: it earns its place by being unlike the others and having something to rule out, and only the first Puzzles, the tutorial, may have nothing. They are kept in `src/puzzle/removed.ts`, and listed in the [spec](spec/puzzle.md#puzzle) with why; a test checks no Puzzle has the id or the formula of a removed one ([Puzzle.06](spec/puzzle.md#puzzle)).

- **Why:** the list starts with a short run of easy Puzzles to learn the rules, single, double and triple Bonds and the first empty Slot, and then gets harder, without a long stretch of Puzzles that teach nothing new. Keeping the removed ones, with why, stops them coming back, and keeps their layouts if they are ever wanted.
- **Cost:** Iodine has no Puzzle left, though it stays an Element. A Player who solved a removed Puzzle keeps its mark and Puzzle Progress in Global Progress, under an id the game no longer knows ([GlobalProgress.01](spec/storage.md#global-progress), [GlobalProgress.03](spec/storage.md#global-progress)); the score counts only Puzzles in the game ([List.02](spec/ui.md#main-menu)), so "Solved k of 20" can go down. The formula check also keeps out a different Molecule with a removed one's formula, an isomer of it. Whether a new Puzzle is unlike the others is still judged when it is made: with the look-alikes gone, a test of it would need no exceptions, and is in the backlog.
- **Alternatives:** delete them with no record: one could be added again. A section of extra Puzzles: they stay in the game, still easy, and need a place in the UI. Mark them as removed in `puzzles.ts`: the game would have to skip them.

<a id="0023"></a>
## 0023: Hydrogens are drawn on their Atom, not placed on the Grid

Accepted (2026-11-21). Amended (2026-11-22): the removed Puzzles have new layouts too. Partly superseded by [0032](#0032): the removed Puzzles are deleted, so its Cost's `removed.ts` and its amendment's new layouts for them are gone.

Every hydrogen is bonded to its Atom from the start. It isn't an Atom on the Grid, and the Player can't change it; the Board draws it as a small white ball on a short thin line beside its Atom, and an Atom needs its valence minus its hydrogens in Bonds to other Atoms ([Puzzle.07](spec/puzzle.md#puzzle)).

- **Why:** the hydrogens gave nothing to think about. An H has one Bond, and its partner was nearly always the Atom next to it. In the 20 Puzzles before this, of the 110 Atoms with one Bond (105 H, and Halothane's F, Cl and Br), 97 had a single nearest Atom with more than one Bond along their Slots, and it was their partner; a Slot between two such Atoms is never a Bond; and the obvious moves of [0024](#0024) solved 12 of the 20 outright. Without them the Board is the Molecule's skeleton, and the reasoning is about its loops and Bond orders. Drawing the hydrogens, rather than writing CH₃ on the ball, keeps them visible and shows they are already bonded; the prototype in `prototypes/implicit-hydrogens.html` first wrote CH₃ on the ball, which looked odd, and now draws them.
- **Cost:** every Puzzle needs a new layout, and Molecules of only one or two Atoms besides their hydrogens, such as Water and Formaldehyde, can't be Puzzles any more. A Puzzle's format changes: each Atom gains its hydrogens. The Bonds stored for the old layouts mean others now, so Global Progress moves to a new key, as [0016](#0016) asks, and Players start again; what is under the old key stays in the browser, read only by builds from before this change on the same origin ([0009](#0009)). The removed Puzzles, those of [0022](#0022) and those removed with this change, are kept in `removed.ts` in the new format, with new layouts of exactly one solution, so that one could be moved back as it is; their old layouts, with their hydrogens as Atoms, are only in the history. Ammonia and Water are one Atom each, with nothing to bond. The Board is harder to read for a Player who counted H balls, and each Atom draws up to three small balls.
- **Alternatives:** keep every H on the Grid ([0002](#0002)) and make better layouts: a lot of generator work for hydrogens that still teach nothing. Write CH₃ on the ball: compact, but it reads as a formula, not as Atoms. Show only a number of hydrogens: less to draw, but the Bonds they make aren't seen. Carry over the solved marks of the four Puzzles whose ids stay, Acetic acid, Glycine, Glycerol and Serine: their layouts changed, so the ✓ would be on a Puzzle Progress the Player never built, and code to read the old key would stay for four marks.

<a id="0024"></a>
## 0024: Puzzles have loops

Accepted (2026-11-21). Superseded by [0033](#0033). Its count of loops in the difficulty is undone by [0021](#0021) (2026-11-22): the difficulty counts empty Slots again. Its Cost is out of date on two points: S has Puzzles, such as Biotin, Cystine and Glutathione; and some Puzzles have Slots that cross, Biotin, N-Acetylneuraminic acid and Glutathione, and since plan 09 eight of its ten, so Bonds that cross come up in the game. Since [0036](#0036) the halogens have Puzzles again, on their Atoms.

A loop of Slots is a choice; without one, every Slot has to get a Bond to join the Atoms up, and only the Bond orders are left to find. So every Puzzle after a tutorial of three has at least 2 loops ([Puzzle.08](spec/puzzle.md#puzzle)), and a Puzzle's difficulty was its Slots plus twice its loops: its Slots minus its Atoms plus 1.

- **Why:** the Player in the prototype found the Puzzles with loops, such as citric acid, the good ones, and the ones without them a matter of connecting everything and filling in what is left. Counting loops rather than empty Slots also counts the choice round a ring, where no Slot stays empty but each could have; for a Molecule with no ring the two are the same. The tutorial teaches single, double and triple Bonds and the first loop.
- **Cost:** a loop that closes on an Atom with one Bond to give, such as CH₃, OH or F, is decided at once, so loops alone don't make a Puzzle hard: Threonine and Valine have 3, and in the layouts tried the obvious moves solve them. Those moves are what a Player sees without trying anything: two Atoms with one Bond each never bond; a Bond is at most what the smaller of its Atoms needs, and at most triple; each Slot of an Atom takes at least what the Atom needs minus what its other Slots can still give, and at most what it needs minus what they must give; and a Bond rules out the Slots it crosses. Whether they solve a Puzzle is checked with a script while a batch is made, not by a test, and such Puzzles are left out. That leaves the halogens with no Puzzle for now, as the Molecules tried close their loops on them, and S too, as its one candidate, Cysteine, is Serine's layout. No ring of 3 Atoms fits the Grid, as three Atoms can't each share a row or a column with both others; rings of 4, 5 and 6 can, as a Slot may span empty points. No Puzzle chosen has Slots that cross, so for now Bonds that cross ([Bond.05](spec/puzzle.md#bond)) don't come up in the game; the rule, its message and the panel's rule on it stay, for later Puzzles whose layouts have such Slots (in the backlog).
- **Alternatives:** empty Slots, as before ([0021](#0021)): the same for most Molecules, but blind to rings; chosen again after play, as a ring that is only traced isn't a choice. A difficulty from a solver that plays like a Player, the Slots its obvious moves leave open: nearer to how hard a Puzzle feels, but new code and a measure to tune; the script used to choose this set does a simple version. Loops of 1: more Puzzles fit, but many with a single loop closed on a CH₃.

<a id="0025"></a>
## 0025: Atoms don't show what they need, and may have too many Bonds

Accepted (2026-11-22). Amended (2026-11-22): the numbers of Atoms with too few and with too many Bonds are not shown. Amended (2026-12-04): the rules and the status no longer count them either, so Valence.03 is gone, and its Cost's sentence that they keep them is out of date. No screen shows the counts, so they were code and tests for a hint that isn't planned yet; that hint can use what each Atom needs ([Valence.01](spec/puzzle.md#valence)), and add a rule of its own when it is made.

An Atom shows no badge and doesn't glow when it is complete, and a Bond can be made on an Atom that has all its Bonds, so it has too many. A Puzzle has a Bond Budget, the Bonds of its solution, shown as the Bonds used of it; going over it only means the Puzzle isn't solved ([Board.02](spec/ui.md#board), [Board.05](spec/ui.md#status-box), [Bond.04](spec/puzzle.md#bond), [Puzzle.09](spec/puzzle.md#puzzle)). A key in the panel shows each Element's number of Bonds ([Panel.05](spec/ui.md#valence-key)).

- **Why:** with a badge on every Atom and a refusal where one is full, the Player never had to count: the Puzzle was nearly always solved by following the badges, and Players found the Puzzles too easy. Now the Player counts hydrogens and Bonds, and has to try: an extra Bond where it is surely needed, before the one that isn't is taken away. Letting the Player go over, instead of refusing, allows that, and cycling a Bond up past a triple to none removes one that was too strong. The key makes the number of Bonds an Element needs easy to find.
- **Cost:** the Player gets less help, for the Puzzles that were meant as a tutorial too (the first three are easy enough). The Bonds used of the Bond Budget are the one number left, and it says little: Bonds used equal to the Bond Budget is not solved. A first version also showed the numbers of Atoms with too few and with too many Bonds; those changed with every Bond and told at once whether it was right, so they are gone, and the rules and the status keep them ([Valence.03](spec/puzzle.md#valence), [Check.02](spec/puzzle.md#check)) for a hint that marks which Atoms (backlog). A screen reader hears no more of an Atom than its place and hydrogens, and the Bonds used. Nothing stops a Puzzle Progress of nonsense, such as a triple Bond in every Slot; it is just not solved. Solving doesn't change, so [Puzzle.01](spec/puzzle.md#puzzle) and the solutions, the difficulty, and Global Progress, with its solved marks and its Puzzle Progress, stay as they are; a Puzzle Progress saved before is still one that can be on the Grid.
- **Alternatives:** keep the badges and only add the Bond Budget: the Player still follows the badges. A hard limit at the Bond Budget, no Bond made past it: the Player can't add before removing, and its count would be the same as the badges when one runs out. A hint button that marks the Atoms, limited per Puzzle: left for later, as it undoes much of this. The Bond Budget as the way to win: it follows from every Atom having exactly its Bonds, so it adds no rule.

<a id="0026"></a>
## 0026: The generator places Atoms in line with their partners, and backs up

Accepted (2026-11-24)

The search for layouts, `findLayout`, places each Atom in line with its partners already placed, inside the Grid, and goes back when one has no place ([Generate.03](spec/puzzle.md#generate)).

- **Why:** it placed the Atoms as a tree, each next to one partner, so a ring closed only if its last Atom happened to land in line with its first, and the layout had to fit 6 by 5 only once it was done. For Molecules with two rings or more, such as Caffeine and Sucrose, it found no layout in 400,000 tries; most tries ran into a dead end or grew too large. Placed in line and inside the Grid, every try that finishes closes its rings and fits, and Sucrose has layouts in 2,000 tries.
- **Cost:** the same arguments give other layouts than before, so the examples of [Generate.01](spec/puzzle.md#generate) change; the Puzzles keep their layouts, which are data. A try takes far longer than before, more the more Atoms, so the default is 2,000 tries instead of 20,000: measured while making plan 09, about half a second for Caffeine, 14 Atoms, and 5 to 30 s for its Puzzles of 16 to 25 Atoms. Fewer tries can miss a smaller or emptier layout that more would find.
- **Alternatives:** more tries of the old search: 400,000 found none. Layouts made by hand: slow, and nothing checks that the best one is kept. A Grid with more neighbours, such as the hex grid in the backlog: rings fit more easily, but every Puzzle's layout has to change.

<a id="0027"></a>
## 0027: The panel shows the open Puzzle's difficulty, as a number

Accepted (2026-11-24). Since [0039](#0039) the list is in Collections, so the difficulty falls between two Collections and inside Everyday molecules. The Puzzles list shows the range of each Collection. Partly superseded by [0041](#0041): the line also names the Collection, as "<Collection> · Difficulty <d>". Since [0046](#0046) the number of the Puzzle is in the menu, and the difficulty is under the title of the Puzzle page.

Under "Puzzle <n> of <N>" the panel shows "Difficulty <d>", the open Puzzle's difficulty ([Puzzle.05](spec/puzzle.md#puzzle), [Panel.01](spec/ui.md#title)).

- **Why:** the Player asked to see it, to know how hard a Puzzle is before starting it. The number is the one the list is ordered by, so it never falls along the list, and it needs no scale or names to keep up to date as Puzzles are added. The panel has the open Puzzle already; the Player chose it over the list.
- **Cost:** the number has no unit, and its meaning, Slots plus twice the empty ones, isn't explained on the page; a Player sees only that larger is harder. Two Puzzles of about the same number can still feel different ([0021](#0021)'s cost). The list doesn't show it, so to compare Puzzles the Player opens them. The line takes room at the top of the panel, which pushes the actions down on a phone; they still end well within the screen. A new measure of difficulty, such as one from a solver (backlog), would change the numbers Players have seen.
- **Alternatives:** in the list, on each button: compare at a glance, but wider buttons on a phone. Words or stars, such as Easy, Medium and Hard: easier to read, but bands to choose and move as harder Puzzles come. Only its number, "Puzzle 18 of 30": nothing to add, but it says nothing of how much harder one is than the one before.

<a id="0028"></a>
## 0028: Each component's interface is a file of types, in the terms of the side that uses them

Accepted (2026-11-27)

Each component has an `api.ts`: the types of what it offers, the types of what it needs from the others, written in its own terms, and re-exports of the values the Glue uses. A component imports nothing from another, not even a type; the Glue imports only `app.ts` and the `api.ts` files, and there `tsc` checks that what one component offers fits what another needs. A test checks the imports. Tests and scripts are not components, and import any file.

- **Why:** the interfaces were JSDoc in the files that use them, partly `object` and `Function`, and nothing checked them; the UI typed the game it is given with a type from the Puzzle, across [0011](#0011)'s boundary. TypeScript compares types by their shape, so a component can say exactly what it needs and still import only from itself, and the Glue, where the values already meet, is where the types meet. What drifted unseen now fails `tsc`: a status the rules add and the UI doesn't word, a field a Puzzle Progress entry in Storage lacks, an Element the UI has no look for.
- **Cost:** a type both sides use is written twice, once by each, such as the status; one more file per component, and the Glue's imports go through it. The JSON schemas stay the description of the data that is stored or written by hand, so a Puzzle's format is in its schema and in its type: the tests check the data against the schema, `tsc` against the type. Values copied between components, such as the valences in the panel's rule and the undo limit, stay copies: a type can't check them. Between components the types are trusted, and only data from outside is checked when it runs: the shape of saved Bonds is Storage's to check, not the game's, so Global Progress from anywhere else must go through Storage's checks too.
- **Alternatives:** types owned by the side that offers them, imported by the side that uses them: one copy, but a component imports from another. Types made from the JSON schemas: one source for the data, but a generator, and it covers only the data, not the functions between components. One shared file of types, such as `src/types.ts`, that every component and the Glue import: one copy of each type, the status included, but a fourth module that every component depends on, so they no longer import only from themselves ([0011](#0011)), and a change for one component is a change to all. JSDoc typedefs that nothing checks: no tool, but they drift as the JSDoc did. An `index.ts` for the values next to `api.ts` for the types: two files per component, with nothing checked that one doesn't check.

<a id="0029"></a>
## 0029: TypeScript, checked by tsc and run as it is

Accepted (2026-11-27)

The code, the tests and the Node scripts are TypeScript, strict, in only the syntax that can be erased (`erasableSyntaxOnly`): no enums, namespaces or parameter properties. `tsc` only checks (`noEmit`); esbuild bundles the code for the page, Vitest and Playwright run the tests, and Node runs the scripts with its type stripping, so nothing is compiled first and an import names its `.ts` file. tsc reads no `.js` file: an import of one fails the check, and any other goes unseen, so `tests/unit/typescript.test.ts` checks that `src/`, `tests/` and `scripts/` have none.

- **Why:** with the interfaces of [0028](#0028) as types, the code that offers them is checked against them too, not only the Glue that wires them; JSDoc says it at much greater length. Erasable syntax keeps the code JavaScript with types, so each tool runs it as it ran the JavaScript, with no build of its own.
- **Cost:** a newer Node, for type stripping: 22.18 instead of 22.12, the first Node 22 that strips types with no flag and no warning. Every file was renamed, so its history needs `git log --follow`. The page's elements are typed as the kind the code says they are (`querySelector<SVGSVGElement>`), which neither tsc nor the DOM checks; passing the class, `$("board", SVGSVGElement)`, would check it with `instanceof`, for one more argument at every lookup. esbuild and Node don't check types: a type error shows only in `npm run typecheck`, so a branch build ([0010](#0010)) may have one. `noUncheckedIndexedAccess` is off, so an index into an array is trusted; on, nearly every lookup of an Atom or a Bond needs a check or a `!`. Node's types are those of the oldest Node the README names, so `tsc` flags an API newer than that; `@types/node` 22.18's don't fit happy-dom's, so `skipLibCheck` is on, and no dependency's declaration files are checked. One `tsconfig` for everything, so Node's types, such as `process`, are seen in `src/` too, and `tsc` doesn't flag Node-only code in the page; the end-to-end tests run the built page.
- **Alternatives:** JavaScript with JSDoc types, checked by `checkJs`: no renames, but the types are comments, and strict it found 207 errors before the bodies were typed. The scripts run through a loader such as `tsx`, or with `--experimental-strip-types`: Node 22.12 would do, but a dependency, or a flag on every command. TypeScript compiled by `tsc`: any syntax, but a compile step before the scripts and the tests run. Only the interfaces as types, with JavaScript bodies: the bodies unchecked.

<a id="0030"></a>
## 0030: The look is one theme, in `src/ui/theme.ts`

Accepted (2026-11-28)

Every colour of the page, its font and its corners are in one theme object in `src/ui/theme.ts`, with how each Element's ball looks. The UI sets the page's part as CSS variables on the page's root, `--<name>`, when it starts; `style.css` uses only those variables, and `elements.ts` takes the balls from the theme. `tests/unit/ui/theme.test.ts` checks that `style.css` uses each variable and no other, and has no colours or fonts of its own. Sizes, spacing and the Board's geometry stay where they are used.

- **Why:** the look can be changed in one file, and another theme is a copy of `DARK` with other values; its type is `DARK`'s, so `tsc` flags a theme that leaves out a value. The Board's balls are SVG attributes, which can't read CSS variables, so a theme in CSS alone would not hold them, and the tests read their colours from `elements.ts`.
- **Cost:** `style.css` alone has no colours: the page shows them only once the script has run, and to read a rule's colour, look it up in the theme. A theme changes the screenshots ([0013](#0013)), which are then made again. No way to switch themes on the page yet.
- **Alternatives:** the variables in a `:root` block of `style.css` or a `theme.css`, with the balls' colours left in `elements.ts`: plain CSS, but the look in two places. The balls drawn with CSS classes per Element, so all of the theme is CSS: every Element needs its rules, and the tests would read colours from CSS instead of `elements.ts`.

<a id="0031"></a>
## 0031: A shown solution isn't saved

Accepted (2026-12-04). Partly superseded by [0035](#0035): Show solution no longer changes the Puzzle Progress, so there is no rule on what is saved while the solution shows. Global Progress still has no field `revealed`, and the key stays `molecuzzle-v6`.

Global Progress no longer keeps whether a Puzzle's solution was shown. While the solution counts as shown ([Help.01](spec/puzzle.md#help)), the game saves nothing for that Puzzle, so what it saved before Show solution stays ([GlobalProgress.05](spec/storage.md#global-progress)). After a reload, or after the Player comes back from another Puzzle, the Puzzle is as it was before Show solution.

- **Why:** a shown solution is a peek, not progress. Saving its Bonds without the mark would count it as solved after a reload ([0004](#0004)), and the mark was one more field to store and check.
- **Cost:** after a reload the Player can't Undo back from the shown solution, and the Bonds made after Undo while it still counted as shown are lost. A Player who reloads can build the solution they saw and have it marked solved, but a Reset allows that too ([Help.02](spec/puzzle.md#help)). Global Progress moved to the key `molecuzzle-v6` and testers start again ([0016](#0016)). The new build would read an old entry, but one saved while the solution was shown has the solution's Bonds and would open as solved; and older builds on the same origin ([0009](#0009)) need `revealed` in every entry, so they would drop every new one, which [0017](#0017) doesn't allow under the same key.
- **Alternatives:** keep the mark, as before: a reload keeps everything, but a field for a state that is only a peek. Remove the Puzzle's saved Puzzle Progress when the solution is shown: simpler to explain, but a peek wipes the Player's work after a reload.

<a id="0032"></a>
## 0032: Removed Puzzles are deleted

Accepted (2026-12-04). Since [0038](#0038) a test checks that a new Puzzle is unlike the others ([Puzzle.10](spec/puzzle.md#puzzle)).

Puzzles that are taken out of the game are deleted, with their test. `src/puzzle/removed.ts`, its table in the spec and Puzzle.06 are gone. Nothing stops a removed Puzzle from coming back.

- **Why:** the removed Puzzles were 26 layouts to keep valid and test, for a game that never shows them. Whether a new Puzzle is good enough is judged when it is made, by its difficulty ([0021](#0021)) and by how unlike the others it is ([0020](#0020)).
- **Cost:** a Molecule that was taken out, or its isomer, can be added again by mistake. Why each one went is now only in the git history and in the plans that removed them, such as plans 06 and 07.
- **Alternatives:** keep them, as in [0022](#0022): a record that keeps them out, but code and tests for Puzzles that aren't played. Keep only the table of names and reasons in the spec: no code, but a list that no test checks.

<a id="0033"></a>
## 0033: Puzzles need no loops

Accepted (2026-12-04). Since [0039](#0039) Puzzles with no empty Slot come first in their Collection, not in the list. Everyday molecules has some on purpose, in the order of what they teach.

A Puzzle no longer needs loops of Slots. Puzzle.08, which asked for at least 2 loops after the first three Puzzles, is gone, and the generator no longer prints the loops. A new Puzzle earns its place by its difficulty ([0021](#0021)) and by being unlike the others ([0020](#0020)).

- **Why:** the difficulty already counts the Slots that the solution leaves empty, and those are the choices that loops were meant to give. A rule on loops kept out Molecules whose loops close on one-Bond Atoms, such as the halogens, though the difficulty would place them.
- **Cost:** a Puzzle with no loop has no empty Slot, so every Slot gets a Bond and only the Bond orders are left to find. Its difficulty is low, so such Puzzles come first in the list, but nothing keeps them out.
- **Alternatives:** keep Puzzle.08, as in [0024](#0024): fewer Puzzles that teach nothing new, but a second measure next to the difficulty. A smallest difficulty for a new Puzzle: one measure, but a number to choose.

<a id="0034"></a>
## 0034: Making an empty Slot weaker gives a triple Bond

Accepted (2026-12-04)

Weaker wraps as stronger does: an empty Slot made weaker gets a triple Bond, unless it crosses a Bond ([Bond.05](spec/puzzle.md#bond), [Bond.06](spec/puzzle.md#bond)). So a right-click, Backspace, Delete or - on an empty Slot makes a triple Bond ([Input.01](spec/ui.md#board), [Input.02](spec/ui.md#board)).

- **Why:** stronger and weaker are then the same cycle, none, single, double, triple, in the two directions, and neither one ever does nothing. A triple Bond takes one change instead of three.
- **Cost:** a stray right-click or key on an empty Slot makes a triple Bond, 3 more Bonds used, where it did nothing before; Undo takes it back. The panel's rule has to say that right-click goes the other way ([Panel.04](spec/ui.md#how-to-play)).
- **Alternatives:** do nothing, as before: safe, but weaker is then not the reverse of stronger. A single Bond: the same as a click, so two inputs for one thing and no way round the cycle backwards.

<a id="0035"></a>
## 0035: Show solution opens a view of its own, and the Player can still solve the Puzzle

Accepted (2026-12-04). Partly superseded by [0045](#0045): the solution is a page with an address, and it is in the browser's history. Solution.06 is gone.

Show solution no longer puts the solution on the Player's Board. It opens a separate view with the solution, and the Player goes back to their own Board from there ([Help.01](spec/puzzle.md#help), [Solution.01](spec/ui.md#solution-page)). Nothing records that the solution was seen. If the Player then builds the Molecule, the Puzzle is solved ([Help.02](spec/puzzle.md#help)). Show solution no longer asks first. The solution view is not an entry in the browser's history ([Solution.06](spec/ui.md#solution-page)). This replaces [0004](#0004) and the rule of [0031](#0031) on what is saved while the solution shows. Global Progress and its key `molecuzzle-v6` stay as they are. A shown solution was never saved, so every saved entry still means the same ([0016](#0016)).

Help stays in the Puzzle's spec, because it is a rule of the game. The Glue carries it out by leaving the game alone, so its tests are in `app.test.ts`, as for [GlobalProgress.05](spec/storage.md#global-progress).

- **Why:** a stuck Player can look at the answer while their Board stays as it is, with nothing to undo. The status `revealed`, the rule on when a shown solution ends and the rules on what is saved while it shows were the hardest part of the spec to explain and test. They all go. Show solution changes nothing on the Board, so it needs no question. Going back takes one click. The view stays out of the browser's history, because an entry there has to be kept in step by every way back.
- **Cost:**
  - ✓ no longer means "solved without looking". A Player can look and then copy the solution onto their Board. A Reset or a reload after Show solution allowed that before too ([0031](#0031)). So little is lost.
  - The Player can't see the solution and their own Board at the same time. To fix their Board, they go back and forth between the two views.
  - The page gets a second view to build and test.
  - A stray click on Show solution shows the solution at once, so the Player sees the answer without meaning to.
  - The browser's Back on the solution view leaves the game instead of going back to the Board. This is also true of the back gesture on a phone. The Board is saved, so opening the game again shows it.
- **Alternatives:**
  - Keep the status `revealed` until the Player resets. A copied solution then isn't marked solved. But a peek at an empty Board needs its own rule, and Reset must then work on an empty Board.
  - A lasting mark that the solution was seen, such as a chip "Solution shown". It is one more thing to show and store. It also stays on a Puzzle that the Player solved later.
  - Keep the solution on the Board, as before. It replaces the Player's work until they Undo.
  - Show the solution in a dialog over the Board. It leaves less room for the drawing and the fact on a phone.
  - Keep the question "Show the solution?". It guards against a stray click, but it is one more step for a peek that changes nothing.
  - Give the solution view an entry in the browser's history, with the same address or a hash such as `#solution`. Then Back goes back to the Board. But "← Back to my board", Escape and "Next puzzle →" must then keep the history in step. After a reload on the view, an extra entry stays, and Back seems to do nothing.

<a id="0036"></a>
## 0036: Halogens are drawn on their Atom, as hydrogens are

Accepted (2026-12-04)

No Element with a valence of 1 is on the Grid. The halogens F, Cl, Br and I are bonded to their Atom from the start, as hydrogens are ([0023](#0023), [Puzzle.07](spec/puzzle.md#puzzle)). A Puzzle gives an Atom's halogens in a field of their own, next to its count of hydrogens.

- **Why:** a halogen on the Grid is an Atom with one Bond, just as a hydrogen was. In the Puzzles before [0023](#0023), such an Atom's partner was nearly always the Atom next to it. Halothane's F, Cl and Br were among them. So a halogen on the Grid gives little to think about. On its Atom it still makes the Molecules more varied. Puzzles can have F, Cl, Br and I again, in Molecules such as a drug, a sweetener or a pool tablet. If an Atom has no halogens, the field is left out. So the data of the 30 Puzzles doesn't change, and the hydrogens are read as before.
- **Cost:**
  - A halogen adds no reasoning. A Puzzle with halogens plays like one with hydrogens in their place.
  - Molecules in which a halogen is bonded to H or to another halogen, such as HCl and Cl₂, can't be Puzzles.
  - The need of [0020](#0020) also subtracts the halogens. So CF₃ and CH₃ both need 1, and a layout with one in place of the other is a look-alike.
  - The Board draws up to three small balls beside an Atom, of four more colours. Some of them have two letters.
  - The key of the panel shows only the Elements on the Grid. A Player who doesn't know chemistry learns from the rule on valence that a Cl counts as one Bond, not from the key.
  - Puzzle data gives what is bonded to an Atom from the start in two ways: a count of hydrogens and a list of halogens.
- **Alternatives:**
  - Keep the halogens on the Grid. [0033](#0033) allows this again, but each halogen is an Atom whose one Bond is nearly always obvious.
  - One list of the hydrogens and halogens in place of the count of hydrogens, such as `["H", "H", "Cl"]`. It is one way for both, but every Puzzle and every use of the hydrogens changes.
  - A count per halogen, such as `{ "Cl": 2 }`. It is shorter for CCl₃. But a list has one item per small ball, in the order the Board draws them, and the schema can't check the order of an object's keys.
  - Put F, Cl, Br and I in the key, with one stick each. The key would show that a halogen counts as one Bond. But the key is for the Atoms the Player bonds, and a halogen's Bond is already made, as a hydrogen's is.

<a id="0037"></a>
## 0037: New Puzzles start from SMILES, read by our own code

Accepted (2026-12-04)

A candidate for a new Puzzle is written as a name and a SMILES, the text form of a Molecule. `scripts/candidates.ts` reads a file of them and does the rest of the work for each: its Bonds, its layout and how alike it is to the Puzzles ([Generate.04 to Generate.08](spec/puzzle.md#generate)). Our own code reads the SMILES. It reads only the part that the game can have.

- **Why:**
  - The list should grow to about 100 Puzzles, so a batch is dozens of candidates. Writing their Bonds by hand is slow, and a Bond written wrong is easy to miss.
  - Every chemistry database gives a Molecule's SMILES, so a candidate takes a minute to add.
  - The game has no charges or Elements with more than one valence ([0001](#0001)). The SMILES come from PubChem, so the reader needs no aromatic atoms ([0040](#0040)). So the part to read is small: about 150 lines.
  - The look-alike check of [0020](#0020) was a script that wasn't kept, in plans 05, 07, 09 and 15. In the tool it is code with tests.
  - The report notes a candidate with the formula of a Puzzle, but doesn't reject it. Such an isomer is another Molecule with its own layout, so it may make a good Puzzle. But the Player sees the same formula twice, so the developer decides.
- **Cost:**
  - The tool still doesn't pick the candidates or write the facts. Those are now most of the work of a batch.
  - The tool keeps the layout with the highest difficulty. That is not always the Puzzle that plays best. Of two level layouts it keeps the smaller Grid, as that fits a phone better ([0019](#0019)).
  - A search takes 5 to 30 s for a large Molecule. So the tool runs the searches in parallel, and it runs 3 seeds unless it is told more. A batch of dozens then takes minutes.
  - `src/puzzle/` gets two more files that the game doesn't use. `generate.ts` and `solver.ts` are already such files. They are there because the test of [Puzzle.10](spec/puzzle.md#puzzle) uses `alike.ts`.
- **Alternatives:**
  - A chemistry library, such as OpenChemLib in JavaScript or RDKit in Python. It reads all of SMILES and could fetch structures, but it is a large dependency for the small part we need. RDKit is also another language.
  - Keep writing Bonds by hand, with a script that only runs the seeds. Less code, but a batch of dozens stays slow.
  - Print the layout of every seed and let the developer choose. More choice, but a batch of dozens gives a report too long to read.
  - Put `smiles.ts` and `alike.ts` in `scripts/`. Then `src/puzzle/` keeps only what the game and its tests use. But the test of Puzzle.10 uses `alike.ts`, so a test of the game would import from `scripts/`.

<a id="0038"></a>
## 0038: The limit for look-alikes grows with the size of the larger layout

Accepted (2026-12-05)

Two layouts are look-alikes if they share more than half of the Atoms of the larger one, and also at least 10 points or all its points but one ([Generate.06](spec/puzzle.md#generate)). The limit is the most points two layouts may share without being look-alikes. From 11 to 19 Atoms it is 9, the old limit of [0020](#0020). From 20 Atoms it grows by 1 for every 2 Atoms, to 12 at 24 or 25 Atoms. From 3 to 10 Atoms it is 2 less than the Atoms of the larger layout, and at 2 Atoms it is 1. A test checks that no two Puzzles are look-alikes ([Puzzle.10](spec/puzzle.md#puzzle)).

- **Why:**
  - The list should grow to about 100 Puzzles, many of them with 20 Atoms or more on the 6 by 5 Grid. Two large layouts share many points by chance. This was measured on the 36 Puzzles, with the Atoms of each shuffled over its points, taking the most of 5 shuffles per pair. In one run, two layouts shared up to 6 points by chance if the larger had up to 13 Atoms, up to 9 with 14 to 19 Atoms and up to 10 with 20 to 25 Atoms. In 35 more runs, made for the review of plan 16, it was 7 to 10 with 14 to 19 Atoms and 9 to 12 with 20 to 25 Atoms.
  - So a limit of 9 rejects large layouts that are unlike each other. In those 35 runs, 0 to 11 shuffled pairs of the 630 went over it. In the same runs, 3 runs had one pair over this rule's limit, and the others none. In 30 more runs of only one shuffle per pair, 1 pair went over this rule's limit in 1 run. Its part for small layouts added none.
  - Cystine and Glutathione share 10 points. That is half of Glutathione's 20 Atoms, so they aren't look-alikes. With the limit of 9 they were the one pair over it, and a test would need an exception.
  - The limit still catches what [0020](#0020) is for. A layout with other symbols of the same need shares all its points. A small layout one point away from another shares all its points but one. An example is Morpholine and a copy of it with one CH₂ written as CH₃. Without that part of the rule, layouts of fewer than 10 Atoms would never be look-alikes.
- **Cost:**
  - A large layout may hold the whole layout of a Puzzle of up to half its size. For example, a layout of 24 Atoms may hold all 12 points of another Puzzle. The Player then meets that layout again, but most of the larger one is new.
  - From 20 Atoms, the most shared by chance often reaches the limit, and now and then goes over it. So a large new layout may be rejected by chance. The tool then keeps the layout of another seed if one isn't a look-alike.
  - The numbers come from 36 Puzzles. With 100 the most shared by chance may grow, and the limit may have to grow with it.
  - The test measures every pair of Puzzles: 4950 pairs at 100 Puzzles. With a count that measures each shift once, the review of step 2 of plan 16 measured 1 to 2 s for 100 layouts of 24 Atoms.
  - A rule in three parts is harder to explain than one number.
- **Alternatives:**
  - Keep more than 9 points, as in [0020](#0020). It is one number, but it rejects more by chance as layouts grow, and Cystine and Glutathione break it.
  - A share of the smaller layout, such as 70%. A small Puzzle shares all its points with almost any large one, so it would be a look-alike of nearly every Puzzle. With a floor of 10 points that is gone, but Cystine and Glutathione share 71% of Cystine and 10 points, so they would be look-alikes.
  - A limit measured against chance for each pair, by shuffling. It is nearer to what "alike" means, but slow, and the result depends on the random shuffles.

<a id="0039"></a>
## 0039: Puzzles are in Collections, and the first one is a tutorial

Accepted (2026-12-05). Partly superseded by [0042](#0042): Kitchen and fruit comes second and In the lab third. Since [plan 18](plans/18-fifteen-per-collection/README.md) there are 101 Puzzles, and every Collection after the first has 15. So In the lab no longer holds only three small Puzzles, but Morpholine's fact still fits it poorly. Two things it says about the order of the Collections are no longer true. Medicine cabinet's hardest Puzzle is now harder than that of Building blocks of life. And the order now happens to follow each Collection's hardest Puzzle ([0042](#0042)).

The Puzzles are in Collections, each with a theme ([Puzzle.11](spec/puzzle.md#puzzle)). The Puzzles list shows a heading per Collection, with the range of its difficulty ([List.03](spec/ui.md#collections)). The first Collection, Everyday molecules, is in the order of what each Puzzle teaches. Each other Collection is in order of difficulty, as [0021](#0021) says.

- **Why:**
  - The list should grow to about 100 Puzzles, which is too many for one list. A Collection can be finished on its own. So a Player has goals on the way to 100.
  - A theme ties the facts of a Collection together.
  - Everyday molecules teaches the rules one at a time. So the other Collections don't each need their own easy start.
  - Its Puzzles have a difficulty of at most 25. Each should teach one thing, without a long search for the one solution.
  - The Molecules of Everyday molecules are ones a Player knows, such as the alcohol in wine and the gas in fizzy drinks. So the first Puzzles also show that chemistry is all around.
  - A range per Collection lets a Player pick a Collection by how hard it is. The range is worked out from the Puzzles, so it stays right when a Puzzle is added.
- **Cost:**
  - The Puzzles get new numbers now. The numbers run on through all the Collections, so a new Puzzle still renumbers all the Puzzles after its place.
  - The list as a whole is no longer from easy to hard ([0003](#0003)). A Player who goes through it with › meets a hard Puzzle at the end of one Collection and then an easy one.
  - A returning Player's ✓ marks end up spread over the Collections. [0018](#0018) weighed the same problem for new Puzzles.
  - The cap of 25 is a judgement. If no seed gives an easier layout, it keeps out a Molecule that teaches something new.
  - In the lab holds three small Puzzles that fit no other theme. Its theme is weaker than the others'. Morpholine's fact is about power stations, so it doesn't fit the lab well either.
  - Which Collection a Molecule goes in is a judgement. The order of Everyday molecules is a judgement too, and no test can check it.
  - The order of the Collections is chosen by hand, and no measure gives it. The tutorial comes first. In the lab comes second, as its Puzzles are as small as the tutorial's. The others follow no rule: Building blocks of life comes before Medicine cabinet, though its hardest Puzzle is harder. A new Collection is placed by hand too.
- **Alternatives:**
  - Everyday molecules also in order of difficulty. A test could check it. But Ethylene and Nitrogen have one Slot each, so their difficulty of 1 would put them before Ethanol's single Bonds, at 2. A Puzzle that teaches something new, such as halogens, may also score lower than one that only repeats what came before. A tutorial should still put it later.
  - Collections by difficulty, such as Easy, Medium and Hard. This is simpler, but it only cuts the list into pieces. It gives no theme, and no Collection has a range of difficulty.
  - Collections by what they add, such as C, H and O first, then N, then rings and then halogens. This teaches well, but each Collection is harder than the one before it. [0018](#0018) named groups or chapters as an alternative for the same reason.
  - A fixed range per Collection, written by hand, such as "difficulty 10–30". It shows what a Collection is meant to be, but it can be wrong once a Puzzle is added.
  - Deleting the small Puzzles that fit no theme, in place of In the lab. There would be fewer Puzzles to look after. But Players would lose their ✓ for them ([0032](#0032)).
  - The Collections in order of their hardest or their easiest Puzzle. A rule would place a new Collection. But by the easiest Puzzle, Kitchen and fruit would go last and three Collections would tie at 11. By the hardest, In the lab would go before the tutorial.
  - Numbers within each Collection, such as "Sugars 3". A new Puzzle would renumber only its own Collection. But the panel, the names of the buttons and the solution view would all change, so it is left for later.
  - The Collection as a field of each Puzzle. Then the names and the order of the Collections need another place, and the Puzzles of a Collection could be spread through the list.

<a id="0040"></a>
## 0040: Candidates take their SMILES from PubChem, with the double Bonds written out

Accepted (2026-12-05)

The developer copies each candidate's SMILES from PubChem, from its field `SMILES`. The reader of [0037](#0037) doesn't read aromatic atoms, such as the `c` of `c1ccccc1` ([Generate.05](spec/puzzle.md#generate)).

- **Why:**
  - A SMILES with aromatic atoms doesn't say where the double Bonds of a ring are. A reader would have to work them out. That is the hard part of reading SMILES, and it would make the reader much longer.
  - PubChem writes out every double Bond, also in rings. On 2026-12-05 it gave Uracil as `C1=CNC(=O)NC1=O`, Fluorouracil as `C1=C(C(=O)NC(=O)N1)F` and Caffeine as `CN1C=NC2=C1C(=O)N(C(=O)N2C)C`.
  - PubChem has nearly every Molecule that could be a Puzzle, with its name, so one source is enough.
  - The layout depends on the order of the atoms in the SMILES, as the Atoms and Bonds are listed in that order ([Generate.04](spec/puzzle.md#generate) and [Generate.01](spec/puzzle.md#generate)). With one source, the same Molecule always gets the same SMILES and so the same report.
- **Cost:**
  - SMILES from other sources often can't be read. RDKit, ChEMBL and Wikipedia write the ring of Fluorouracil with aromatic atoms, as `O=c1[nH]cc(F)c(=O)[nH]1`. Such a SMILES gives "aromatic atom c", and the developer looks the Molecule up in PubChem.
  - A Molecule that isn't in PubChem has to be written with its double Bonds by hand.
  - The tool counts on PubChem keeping this form. If PubChem starts to write aromatic atoms, the reader has to learn them.
- **Alternatives:**
  - Read aromatic atoms, and work out the double Bonds with the game's own rule: every Atom gets its valence. A ring with two ways, such as Benzene, has two solutions, so it can't be a Puzzle anyway ([0008](#0008)). Any source would do, but the reader needs rules for the hydrogens of aromatic atoms, such as `[nH]`, and a search for the double Bonds.
  - Let the developer convert other SMILES with a tool such as RDKit or Open Babel. Any source would do, but the developer has to install another program.
  - Fetch the SMILES from PubChem by name in the tool. Less copying, but the tool then needs the network, and its tests would too.

<a id="0041"></a>
## 0041: The panel names the open Puzzle's Collection, and what a tutorial Puzzle teaches

Accepted (2026-12-05). Since [0045](#0045) the Puzzles list and the rules are on pages of their own. The headings of the Collections are still out of sight while the Player uses ‹ and ›. The line on what is new now pushes down the Board and its buttons.

The panel shows the Collection of the open Puzzle next to its difficulty, as "Everyday molecules · Difficulty 2" ([Panel.01](spec/ui.md#title)). A Puzzle of Everyday molecules also shows what it teaches, as "New: a triple bond" ([Panel.06](spec/ui.md#title)).

- **Why:**
  - ‹ and › go from one Collection into the next ([0039](#0039)). The Puzzles list is at the bottom of the panel, below the rules and the actions. So while the Player uses ‹ and ›, its headings are out of sight. Without the name the Player can't tell when a new Collection starts.
  - Everyday molecules is in the order of what each Puzzle teaches, but the page didn't say so. A line on what is new tells the Player what to look for.
  - The line shows before the Puzzle is solved. That is when the Player needs it.
  - Next to the difficulty the Collection takes no new line.
- **Cost:**
  - The line on what is new takes room at the top of the panel. It pushes the rules, the actions and the Puzzles list down by one line.
  - It gives a hint, such as "a slot that stays empty". In a tutorial that is meant.
  - Each new Puzzle of Everyday molecules needs its own words, and a test checks that they are there.
  - The words are in two places: in `src/puzzle/puzzles.ts` and in the spec's table. A test checks that they match.
- **Alternatives:**
  - The Collection in the header or in the solution view. The header is far from ‹ and ›, and the solution view is seen only after Show solution.
  - A line on what is new only before the Puzzle is solved. Then a solved Puzzle no longer says why it is there.
  - What each Puzzle teaches in the Puzzles list, beside its button. It shows the whole tutorial at once, but the buttons would no longer fit in rows.

<a id="0042"></a>
## 0042: Kitchen and fruit comes before In the lab

Accepted (2026-12-05)

Kitchen and fruit is the second Collection and In the lab the third ([Puzzle.11](spec/puzzle.md#puzzle)). The order is still chosen by hand, as [0039](#0039) says.

- **Why:**
  - The user asked for it.
  - With 15 Puzzles each, the hardest Puzzle of Kitchen and fruit has a difficulty of 32 and that of In the lab 52. So the second Collection doesn't climb as high so soon after the tutorial.
- **Cost:**
  - The Puzzles of both Collections get new numbers. Acetonitrile would otherwise keep Puzzle 12, which many examples and tests use. It becomes Puzzle 27.
  - [0039](#0039) put In the lab second as its Puzzles were as small as the tutorial's. Its easiest ones now come after all of Kitchen and fruit.
- **Alternatives:**
  - Keep the order of [0039](#0039). Fewer numbers would move, but nearly all of them move anyway with the new Puzzles.
  - Order the Collections by their hardest Puzzle. Today that gives the same order, as In the lab and Building blocks of life tie at 52. But one new Puzzle could swap two Collections, and then the numbers of both would change. So the order stays chosen by hand.

<a id="0043"></a>
## 0043: Each Collection after the first has 15 Puzzles

Accepted (2026-12-05)

[Plan 18](plans/18-fifteen-per-collection/README.md) gave each Collection after the first 15 Puzzles. Everyday molecules kept its 11.

- **Why:**
  - The user asked for at least 10 Puzzles in each Collection. They said that 15 is fine and that 20 is the most.
  - Equal sizes make no Collection look unfinished.
  - 15 in six Collections and the tutorial make 101, close to the about 100 of [0039](#0039).
  - Everyday molecules is a tutorial, where each Puzzle teaches one thing. More Puzzles there would need new things to teach.
- **Cost:**
  - Some Collections had more good candidates than places, so some Molecules were left out.
  - No test checks the size of a Collection. A later batch has to look here.
- **Alternatives:**
  - 10 in each Collection. Less work and fewer facts to check, but only 76 Puzzles.
  - 20 in each Collection. More to play, but 131 Puzzles, and not every theme has that many good Molecules at hand.
  - Sizes that follow the candidates. The best Molecules would all get in, but some Collections would be twice as long as others.

<a id="0044"></a>
## 0044: A solved Puzzle opens with its solution, and its Puzzle Progress isn't saved

Accepted (2026-12-25)

Solving a Puzzle removes its saved Puzzle Progress. A Puzzle that is marked solved opens with the Bonds of its `solution` ([Page.03](spec/ui.md#puzzle-page), [GlobalProgress.06](spec/storage.md#global-progress)). If the Player resets it, the game saves an entry with no Bonds, so that it opens empty ([GlobalProgress.07](spec/storage.md#global-progress)). This replaces [0017](#0017).

- **Why:**
  - A Puzzle has exactly one solution ([0008](#0008)). So the saved Bonds of a solved Puzzle only repeat what the game already has.
  - Every Puzzle that is marked solved now shows its Molecule, also when its Bonds were never saved.
  - A Reset stays in effect after a reload. The Player can start again later without seeing the solution first.
  - The entry with no Bonds fits the schema as it is, so Global Progress needs no new field. The key stays `molecuzzle-v6` ([0016](#0016)). An entry that an older build saved for a solved Puzzle has the Bonds of the solution, so it still opens as solved.
- **Cost:**
  - An entry with no Bonds now means something: the Player reset a solved Puzzle. The code must not drop it as empty.
  - If a new layout changes a Puzzle's solution, its solved mark stays and the Player sees the new solution. It isn't the one they built.
  - A solved Puzzle that was reset before this change has no entry, so it opens with its solution once more.
  - An older build on the same origin ([0009](#0009)) removes the entry with no Bonds when it opens that Puzzle. The solution then shows again in the new build.
- **Alternatives:**
  - Keep the Bonds of a solved Puzzle, as [0017](#0017) did. Reset then needs no entry, but every solved Puzzle does.
  - Save nothing on a Reset. This is the simplest, but the solution is back when the Player leaves the empty Board and returns.
  - Reset removes the solved mark. Nothing extra is saved, but the Player loses their ✓ by playing again.
  - A field of its own for solved Puzzles that were reset. It is easier to read in the stored data, but it is one more field to check.

<a id="0045"></a>
## 0045: Each page has an address and is in the browser's history

Accepted (2026-12-25)

The Puzzle page, the solution page, the Puzzle overview and How to play each have an address after the `#` ([Page.01](spec/ui.md#navigation)). Each page that the Player opens gets an entry in the browser's history ([Page.04](spec/ui.md#navigation)). This replaces the part of [0035](#0035) that kept the solution out of the history.

- **Why:**
  - The game now has four pages. A Player expects the browser's Back, and the back gesture on a phone, to go to the page before it. With [0035](#0035) it left the game.
  - A reload shows the same page again, and a page can be bookmarked or shared.
  - An address after the `#` needs no server. It also works in the one built file, opened from disk ([0006](#0006)).
- **Cost:**
  - The way back in the menu and the browser's history must stay in step. Without a rule for it, going there and back would fill the history. [Menu.04](spec/ui.md#main-menu) is that rule.
  - Every Puzzle that the Player opens adds an entry. After 20 Puzzles, Back takes 20 clicks to leave the game.
  - Puzzle numbers change when Puzzles are added ([0039](#0039)). An old address can then open another Puzzle.
  - An address can open a solution directly, so a shared link can give the answer away.
- **Alternatives:**
  - No addresses and no history, as before. This is simpler, but Back leaves the game from every page.
  - The Puzzle's id in the address, such as `#puzzle-acetic-acid`. It stays right when the numbers change, but it gives away the name of the mystery molecule.
  - Bonds in the history too. Back would then be a second Undo, and leaving a Puzzle would take many steps.
  - A path for each page, such as `/puzzle/5`. It needs a server that knows the paths, and it doesn't work from disk.

<a id="0046"></a>
## 0046: The menu's buttons stay in one spot, and one turns into the way back

Accepted (2026-12-25)

Every page has the same menu. Its buttons stay in the same spot when the Player goes to another page ([Menu.03](spec/ui.md#main-menu)). If the Player opens a page from the Puzzle page, the button that they clicked turns into the way back to that Puzzle ([Menu.02](spec/ui.md#main-menu)). On a narrow screen the menu is at the bottom of the screen ([Layout.01](spec/ui.md#main-menu)).

- **Why:**
  - The Player often looks something up and goes back, such as a rule on How to play. With the way back in the same spot, that is two clicks without moving the mouse or the finger.
  - A Player who comes from another page than the Puzzle page didn't leave a Puzzle just now. A way back there would be a surprise, and "Puzzle <n>" in the menu still opens the Puzzle.
  - On a phone the bottom of the screen is the easiest to reach with a thumb.
- **Cost:**
  - The menu always takes 56 px of a phone's screen, so less is left for the Board.
  - Each button is as wide as its longest text, "← Puzzle 101" included. On the narrowest phones the texts are small.
  - The same button has two names. The Player has to notice that it changed.
- **Alternatives:**
  - A separate back button. It always means the same, but it needs room on a phone, and it isn't where the Player just clicked.
  - Only the browser's Back. It needs no button, but it isn't easy to find for every Player.
  - A menu that opens from one button. It takes less room, but each page is then one click further away.
