# 17: Collections in the Puzzles list

Status: Draft

The list should grow to about 100 Puzzles. One long row of numbers is then hard to take in. So the Puzzles are put in Collections, each with a theme, such as Kitchen and fruit or Sugars. The Puzzles list shows a heading per Collection with its range of difficulty, and the Puzzles of that Collection under it.

The first Collection, Everyday molecules, is a tutorial. Its Puzzles are in the order of what each one teaches. They are Molecules a Player knows, such as the alcohol in wine, the gas in fizzy drinks and the smell of garlic. Today's small Puzzles aren't everyday, so this plan finds new ones with plan 16's tool. In each other Collection the Puzzles are in order of difficulty.

This is a first step towards Collections. The Puzzles keep one list with one number each, and the panel and the solution view don't change. Most Puzzles get a new number.

Plan 16's report says where a candidate would go in the list. This plan changes it to say where in a Collection. It also indents each entry to fit in a Collection.

This slice isn't from the backlog. It was asked for directly. It starts after plan 16 is done, as it uses `scripts/candidates.ts` and changes it.

## Scope

Covers:

- The README: the domain term Collection.
- Puzzle: Puzzle.01 (the order and the number of the Puzzles), Puzzle.11 (new: the Collections and their tables), and every example that names a Puzzle by its number
- Puzzle: Generate.07 (a candidate may name its Collection), Generate.08 (After names a place in the Collection, and the entries are indented to fit in one). Plan 16 writes both rules.
- UI: List.01 (the buttons are under the headings of their Collections), List.02 (the count of Puzzles), List.03 (new: the headings), Panel.01 (the last Puzzle's number), and every example that names a Puzzle by its number
- Schemas: its example of Global Progress names Puzzles by number.
- The narrative: its first Puzzles and Serine's number.
- [Decision 0039](../../decisions.md#0039), on Collections and their order. It is in `docs/decisions.md` with this plan. It partly supersedes [decision 0021](../../decisions.md#0021), which ordered the whole list by difficulty. The difficulty itself stays as 0021 says. It also changes the note on [decision 0003](../../decisions.md#0003), which said that the list is easiest first.

Left out:

- New Puzzles outside Everyday molecules. Another plan adds them with plan 16's tool.
- The Collection in the panel, in the solution view or in the header. The panel still shows "Puzzle <n> of <N>". ‹ and › still go through all Puzzles in order, from one Collection into the next.
- A count per Collection, such as "3 of 7 solved". The header keeps "Solved <k> of <N>".
- Locking a Collection until the one before it is solved. All Puzzles stay open ([decision 0003](../../decisions.md#0003)).
- A text per Puzzle of Everyday molecules that says what it teaches. The spec's table says it, but the page doesn't.
- The overview of all Puzzles in `prototypes/ui-redesign.html`. It stays in the backlog. Its overview could later show the Collections as cards.

## Design

### Everyday molecules

Each Puzzle of Everyday molecules teaches one thing. Acetic acid (vinegar) and Trichloroisocyanuric acid (pool tablets) are everyday already, so they stay. The other places get a new Puzzle. For each place there are candidates, in order of preference:

| Teaches | Candidates, first choice first |
|---|---|
| single Bonds | Ethanol `CCO`, Hydrogen peroxide `OO`, Ethylene glycol `OCCO` |
| a double Bond | Ethylene `C=C`, Formaldehyde `C=O` |
| a triple Bond | Nitrogen `N#N`, Acetylene `C#C` |
| two double Bonds on one Atom | Carbon dioxide `O=C=O` |
| where the double Bond goes | Acetic acid, Puzzle now |
| a Slot that stays empty | Lactic acid `CC(O)C(=O)O`, Isopropanol `CC(C)O`, Acetone `CC(=O)C`, Urea `NC(=O)N` |
| a ring | Menthol `CC(C)C1CCC(C)CC1O`, Caprolactam `O=C1CCCCCN1` |
| a ring with a double Bond | Limonene `CC1=CCC(CC1)C(=C)C`, Carvone `CC1=CCC(CC1=O)C(=C)C` |
| double Bonds in a ring and on it | Ascorbic acid (vitamin C) `OCC(O)C1OC(=O)C(O)=C1O`, Maltol `CC1=C(O)C(=O)C=CO1` |
| halogens on the Atoms | Trichloroisocyanuric acid, Puzzle now |
| sulfur | Diallyl disulfide (garlic) `C=CCSSCC=C`, Ethanethiol `CCS` |

The SMILES above show which Molecule is meant. Step 1 takes each SMILES from PubChem ([decision 0040](../../decisions.md#0040)). It runs `node scripts/candidates.ts` on all the candidates. For each place it keeps the first candidate that:

- is ok in the report
- has a difficulty of at most 25, so that it stays a tutorial
- for "a Slot that stays empty", has a layout that leaves a Slot empty. That is, its difficulty is more than its Slots.

If no candidate of a place passes, the place is left out. Then the numbers below move down. Step 1 writes the Puzzles it keeps into this plan, with their layouts and their facts.

Draft facts. Step 1 checks each against a source before it goes in:

| Molecule | Fact |
|---|---|
| Ethanol | The alcohol in beer and wine. Yeast makes it from sugar. |
| Ethylene | Ripe fruit gives off this gas. It makes other fruit nearby ripen faster. |
| Nitrogen | About 78% of the air is nitrogen. Its triple Bond is so strong that most living things can't use it. |
| Carbon dioxide | The bubbles in fizzy drinks. You breathe out about 1 kg of it a day. |
| Lactic acid | Bacteria make it from the sugar in milk. It makes yoghurt sour. |
| Menthol | It gives mint its cool feel. It sets off the same nerves that sense cold. |
| Limonene | The smell of orange and lemon peel. |
| Ascorbic acid | Vitamin C. Sailors on long voyages without fresh fruit got scurvy from too little of it. |
| Diallyl disulfide | Part of the smell of garlic. It forms when garlic is cut or crushed. |

The five small Puzzles that leave Everyday molecules:

- Glycine goes to Building blocks of life. It is the simplest amino acid.
- 1,4-Benzoquinone goes to Nature's signals. Bombardier beetles spray it to warn off their attackers.
- Acetonitrile, Morpholine and Cyclohexene fit no theme. They go into a new Collection, In the lab. Acetonitrile is a common solvent in labs. Morpholine keeps the steam pipes of power stations from rusting. Cyclohexene is the classic lab test for a double Bond. No Puzzle is deleted, so no Player loses a ✓ ([decision 0032](../../decisions.md#0032)).

### The Collections

The order of the Collections and of the Puzzles in them, if every place of Everyday molecules gets its first choice:

| # | Collection | Molecule | Difficulty | Was |
|---|---|---|---|---|
| 1 | Everyday molecules | Ethanol | step 1 | new |
| 2 | | Ethylene | step 1 | new |
| 3 | | Nitrogen | step 1 | new |
| 4 | | Carbon dioxide | step 1 | new |
| 5 | | Acetic acid | 3 | 2 |
| 6 | | Lactic acid | step 1 | new |
| 7 | | Menthol | step 1 | new |
| 8 | | Limonene | step 1 | new |
| 9 | | Ascorbic acid | step 1 | new |
| 10 | | Trichloroisocyanuric acid | 15 | 10 |
| 11 | | Diallyl disulfide | step 1 | new |
| 12 | In the lab | Acetonitrile | 2 | 1 |
| 13 | | Morpholine | 9 | 4 |
| 14 | | Cyclohexene | 9 | 5 |
| 15 | Kitchen and fruit | Malic acid | 17 | 11 |
| 16 | | Tartaric acid | 21 | 12 |
| 17 | | Citric acid | 27 | 17 |
| 18 | Building blocks of life | Glycine | 7 | 3 |
| 19 | | Serine | 12 | 9 |
| 20 | | Glutamic acid | 21 | 13 |
| 21 | | Biotin | 32 | 18 |
| 22 | | Cystine | 34 | 21 |
| 23 | | Pantothenic acid | 35 | 22 |
| 24 | | Uridine | 36 | 23 |
| 25 | | Carnosine | 37 | 24 |
| 26 | | Tetraglycine | 43 | 26 |
| 27 | | Glutathione | 52 | 31 |
| 28 | Medicine cabinet | Fluorouracil | 11 | 8 |
| 29 | | Halomon | 21 | 14 |
| 30 | | Pipobroman | 26 | 16 |
| 31 | | Idoxuridine | 32 | 19 |
| 32 | | Streptozotocin | 42 | 25 |
| 33 | Sugars | Glycerol | 11 | 6 |
| 34 | | Glucose | 24 | 15 |
| 35 | | N-Acetylglucosamine | 33 | 20 |
| 36 | | Sucralose | 45 | 28 |
| 37 | | N-Acetylneuraminic acid | 51 | 29 |
| 38 | | Sucrose | 57 | 33 |
| 39 | | Picrocrocin | 57 | 34 |
| 40 | Nature's signals | 1,4-Benzoquinone | 11 | 7 |
| 41 | | Abscisic acid | 43 | 27 |
| 42 | | Retinol | 51 | 30 |
| 43 | | Domoic acid | 55 | 32 |
| 44 | | Mugineic acid | 58 | 35 |
| 45 | | Prostaglandin E2 | 67 | 36 |

There are then 45 Puzzles. Prostaglandin E2 stays the last one.

Some Molecules could go in two Collections. These are the choices:

- Halomon comes from a seaweed. Its fact is about tests against tumours, so it is in Medicine cabinet.
- Glycerol is a sugar alcohol. It is glyceraldehyde, the simplest sugar, with two more hydrogens. It is the easy start of Sugars.
- Picrocrocin gives saffron its taste. It is a sugar joined to another part, so it is in Sugars. In Kitchen and fruit it would make the range 17–57.
- Sucralose is a sweetener, so it could go in Kitchen and fruit. It is sucrose with three chlorines, so it is in Sugars beside Sucrose.
- Glutamic acid gives the taste umami, so it could go in Kitchen and fruit. It is an amino acid, so it is in Building blocks of life.
- Biotin and Pantothenic acid are vitamins, which the body needs as building blocks. So they are in Building blocks of life.
- Retinol is vitamin A too. But in the eye it becomes the Molecule that turns light into a signal for the brain. So it is in Nature's signals.
- Domoic acid is a poison that algae make. It acts on the signals between nerve cells, so it is in Nature's signals.
- Ascorbic acid is vitamin C. It is in Everyday molecules, as it teaches double Bonds in a ring and on it.

The headings with their ranges, as List.03 gives them:

- Everyday molecules (difficulty from step 1)
- In the lab (difficulty 2–9)
- Kitchen and fruit (difficulty 17–27)
- Building blocks of life (difficulty 7–52)
- Medicine cabinet (difficulty 11–42)
- Sugars (difficulty 11–57)
- Nature's signals (difficulty 11–67)

The range is the lowest and the highest difficulty of the Collection's Puzzles. It is worked out from the Puzzles, not written by hand. So it stays right when a Puzzle is added. If all the Puzzles of a Collection have the same difficulty, the heading shows one number, such as "(difficulty 12)".

Global Progress keeps its key. It stores Puzzles by id ([schemas](../../spec/schemas.md#global-progress)), so every Player keeps their solved Puzzles and their Bonds. A Player's open Puzzle stays open under its new number.

### The spec

- The README gets the domain term "Collection: a group of Puzzles with a theme. Example: Kitchen and fruit, with Malic acid, Tartaric acid and Citric acid". It doesn't say how the list shows them, so it is true from step 2 on.
- Puzzle.01 starts: "There are 45 Puzzles, in the order of their Collections ([Puzzle.11](#puzzle)). In Everyday molecules, they are in the order of what each one teaches. A new Puzzle there goes after the Puzzles that teach what it needs. In every other Collection, they are ordered by difficulty ([Puzzle.05](#puzzle)), from easy to hard. A new Puzzle there goes after those of its Collection with the same difficulty ([decisions 0021](../decisions.md#0021) and [0039](../decisions.md#0039))." Then "Each Puzzle:" and its four bullets stay as they are. Its table moves to Puzzle.11. The count is 45 if step 1 keeps a Puzzle for every place.
- Puzzle.11, new: "Collections (Puzzle.11): Every Puzzle is in exactly one Collection, and every Collection has at least one Puzzle. The Collections are in the order of the tables below. The Puzzles are numbered from 1, through the Collections in order ([decision 0039](../decisions.md#0039))." Below it is a table per Collection, under a heading with its name. Each table has the columns #, Molecule, Formula and Difficulty, as the table of Puzzle.01 has now. The table of Everyday molecules also has the column Teaches.
- List.01: the buttons are under the headings of their Collections.
- List.03, new: "Collections (List.03): The Puzzles list is a group named "Puzzles". Each Collection has a heading with its name and its range of difficulty, such as "Kitchen and fruit (difficulty 17–27)". The range is from its easiest Puzzle to its hardest ([Puzzle.05](puzzle.md#puzzle)). If they are the same, it is one number, such as "(difficulty 12)". The buttons of the Collection's Puzzles are under its heading. Their list is named by the heading."
- Generate.07 and Generate.08 as in "The candidates report" below.

The examples that name a Puzzle by its number change in step 2. Each keeps its Molecule, under its new number. For example, Input.01's "Puzzle 1, Acetonitrile" becomes "Puzzle 12, Acetonitrile". These examples are about the first or the last Puzzle as such, so they take the new one:

- Page.01: Puzzle 1 at the start, in `page-start.png`, is Ethanol.
- Page.02: an unknown open Puzzle opens Puzzle 1, Ethanol.
- Panel.01: ‹ is disabled on Puzzle 1, with Ethanol's difficulty. The last is "Puzzle 45 of 45".
- List.02 and the header: "Solved <k> of 45".
- Solution.04: Prostaglandin E2, Puzzle 45, has no "Next puzzle →".
- The narrative: Noor's first Puzzle is Ethanol and the next is Ethylene. Noor skips ahead to Serine, Puzzle 19.

### The candidates report

Plan 16 writes Generate.07 and Generate.08. This plan changes three things in them:

- A line of the file is a name, a tab and a SMILES. It may end with another tab and the name of a Collection. If that name isn't a Collection's, or the line has more tabs, the script names the line and stops with status 1. It does the same now for a line with no tab.
- After: if the candidate names a Collection after the first, After names the Puzzle of that Collection that it would go after by its difficulty, such as "15 Malic acid". If it would go before all of them, After is "first in <Collection>". If it names Everyday molecules, After is "by what it teaches", as that order is chosen by hand ([Puzzle.01](../../spec/puzzle.md#puzzle)). If it names no Collection, After is empty. The other candidates still aren't counted.
- The entry: `{` and `},` get 6 spaces and the lines inside them 8. So the entry fits in a Collection's `puzzles` in `puzzles.ts`, as in the layout below.

```ts
export const COLLECTIONS: Collection[] = [
  {
    name: "Everyday molecules",
    puzzles: [
      {
        id: "ethanol", name: "Ethanol", formula: "C2H6O",
        ...
      },
```

The spec's example of Generate.08 is a file of four lines. After step 2, Acetic acid is Puzzle 5, so its row becomes "already Puzzle 5". Ethanol is Puzzle 1, so its row becomes "already Puzzle 1". If step 1 didn't keep Ethanol, the step uses the Puzzles' new numbers as they are. Halothane gets the Collection Medicine cabinet. Its difficulty of 1 is lower than Fluorouracil's 11, so its After is "first in Medicine cabinet". A fifth line is added: Acetaldehyde `CC=O` with Everyday molecules. Its After is "by what it teaches".

### The code

The Puzzle component:

- `puzzle/api.ts` gets `interface Collection { name: string; puzzles: Puzzle[] }`. It re-exports `COLLECTIONS` beside `PUZZLES`.
- `puzzle/puzzles.ts` becomes `export const COLLECTIONS: Collection[]`, with each Collection's Puzzles in it, in the order above. `PUZZLES` is `COLLECTIONS.flatMap(c => c.puzzles)`. So the order is written down once. Its top comment gives the rules of Puzzle.01 and Puzzle.11. No Puzzle that is there now changes its Atoms, solution or fact.

The UI component:

- `ui/api.ts` gets `interface CollectionInfo { name: string; size: number; easiest: number; hardest: number }`. `size` is the number of its Puzzles. `easiest` and `hardest` are the lowest and the highest difficulty. `View` gains `collections: CollectionInfo[]`, in order. The Puzzles of the first are the first `size` of `View.puzzles`, and so on.
- `index.html`: the "Puzzles" eyebrow becomes `<h2 id="puzzlesHeading" class="eyebrow">Puzzles</h2>`. `<ol id="puzzles" class="puzzle-list" aria-label="Puzzles">` becomes `<div id="puzzles" role="group" aria-labelledby="puzzlesHeading">`. So the list is still named "Puzzles", and its headings are under a heading of its own.
- `ui/puzzle-list.ts`: `renderPuzzleList` takes the `div` and the Collections. Per Collection it makes an `<h3 class="collection">` with the heading, and an `<ol class="puzzle-list">`. The `ol` has `aria-labelledby` with the id of its heading, so the text is in one place. The buttons are as now, with their numbers counted on across the Collections.
- `style.css`: `h2.eyebrow` has no margin and the size of `.eyebrow`, so "Puzzles" looks as it does now. `.collection` is the size and colour of `.legend`, with some space above it. `.puzzle-list` stays as it is.
- `ui/ui.ts` passes `view.collections` on.
- The Collections come in every `View`, though they don't change while the game runs. The key comes once, through `UiOptions`. But the Collections go with the Puzzles, which also come in every `View`, and the Glue makes both.

The Glue:

- `AppDeps.puzzles` becomes `collections: Collection[]`. `startApp` flattens them into its list of Puzzles. It makes the `CollectionInfo`s once, with `difficulty`, and passes them in every `View`. So the UI still imports nothing from the Puzzle component.
- `browser.ts` passes `COLLECTIONS`.

The scripts:

- `scripts/candidates.ts` reads the Collection of a line and works out After from `COLLECTIONS`, as in "The candidates report". It indents the entries as shown there.

`docs/architecture.md`:

- Step 2, the Puzzle component: `api.ts` offers `Collection` and re-exports `COLLECTIONS` too. The label of `puzzles.ts` is "the Puzzles, in Collections".
- Step 3, the Glue and the UI: the Glue is given the Collections (`AppDeps`). It uses `difficulty` for the panel and for the ranges of the Collections. The UI's `View` has the Collections. The label of `puzzle-list.ts` is "the list of Puzzles, by Collection".

### Decision 0039

[Decision 0039](../../decisions.md#0039) has the why, the cost and the alternatives. It is in `docs/decisions.md` with this plan, with its notes on 0003 and 0021.

## Steps

1. **Everyday molecules found.** No rule ids. Write the candidates of "Everyday molecules" in `docs/plans/17-collections/everyday.tsv`, each with its SMILES from PubChem. Run `node scripts/candidates.ts docs/plans/17-collections/everyday.tsv` and keep its report as `everyday-report.md` in the same folder. Choose a Puzzle for each place, as in Design. Check each fact against a source, and name the source in the plan. Write the Puzzles you keep into this plan: a table with the Grid, Slots, difficulty and seed, and the final facts. Fix the numbers in the table of the Collections, and the count of 45, if a place is left out. Note it in the plan if a place has no Puzzle.
2. **The Puzzles in Collections.** Puzzle.01, Puzzle.11, List.02, Panel.01; every example that names a Puzzle by its number; the README, the schemas' example and the narrative.
   - (a) Spec and tests. The README, Puzzle.01, Puzzle.11 and its tables. The examples, as in "The spec" in Design. Tests:
     - `puzzles.test.ts`: the Puzzles in the order of the table of the Collections, with their difficulty. The names of the Collections in their order, with the numbers of their Puzzles. Every Puzzle is in exactly one Collection, every Collection has a Puzzle, and `PUZZLES` is the Puzzles of `COLLECTIONS` in order. In every Collection after the first, the difficulty never goes down. The test of Puzzle.04 uses the new indexes. The new Puzzles get their tests of format, formula and one solution from the tests that run over every Puzzle. The test of Puzzle.10 (plan 16) checks that none of them is a look-alike.
     - `app.test.ts`: the open Puzzle `1-4-benzoquinone` gives its new index.
     - Every unit and end-to-end test that uses a Puzzle by its number, its index or its id: `ui.test.ts`, `solution.test.ts`, `panel.test.ts`, `check.spec.ts`, `narrative.spec.ts`, `global-progress.spec.ts`, `screenshots.spec.ts`, `puzzle.spec.ts`, `phone.spec.ts`, `layout.spec.ts` and any other. Search the tests for `PUZZLES[`, for "Puzzle " with a number, for "of 36" and for the ids of the Puzzles that move, as this list may miss some.
   - (b) Implementation: `api.ts` and `puzzles.ts` as in Design, with the new Puzzles of step 1 and their facts. The Puzzle part of `docs/architecture.md`. Remake the screenshots that show a Puzzle's number or Puzzle 1: `page-start.png`, `page-solved.png`, `page-phone.png`, `panel-mystery.png`, `panel-solved.png`, `list.png` and `solution.png`. Look at each.

   This step stays whole. If the new Puzzles came in a step of their own, it would renumber the same examples and tests again. Most of the diff moves text. The review of (b) uses `git diff --color-moved` to check that no Puzzle that was there changed its data.
3. **Headings in the Puzzles list.** List.01, List.03.
   - (a) Spec and tests. List.01 and List.03 as in Design. List.03's example: when the game opens, the group "Puzzles" has the seven headings of Design, in order. Under "In the lab (difficulty 2–9)" are the buttons of Puzzles 12 to 14. The List.01 screenshot is made again. Tests:
     - `puzzle-list.test.ts`: two made-up Collections give two `h3` headings, each with its range and its list of buttons, numbered on across them. A Collection whose Puzzles have one difficulty shows one number. Each list is named by its heading. The test of List.01 changes to pass a `div` and one Collection, and its buttons stay the same.
     - `app.test.ts`: the Glue passes the Collections with their sizes and ranges, and the Puzzles in order.
     - `ui.test.ts`: the page shows the headings of the real Collections in a group named "Puzzles". Its test of List.01 finds the list by `[aria-label="Puzzles"]`, which changes.
     - The end-to-end tests that find the list as one `ol` or by the name "Puzzles". The helper `openPuzzle` in `tests/e2e/helpers.ts` does, and almost every end-to-end test uses it. Search the unit and the end-to-end tests for `#puzzles` and `"Puzzles"`.
   - (b) Implementation: `ui/api.ts`, `puzzle-list.ts`, `index.html`, `style.css`, `ui.ts`, `app.ts`, `browser.ts` and the Glue and UI parts of `docs/architecture.md`. Remake the screenshots that show the list (`list.png`, `page-start.png`, `page-solved.png`, `page-phone.png`, `panel-mystery.png` and `panel-solved.png`) and look at each. On the phone, check that the headings wrap and the page doesn't scroll sideways.
4. **The report knows the Collections.** Generate.07, Generate.08.
   - (a) Spec and tests. Generate.07: a line may name a Collection, and a name that isn't a Collection's stops the script. Generate.08: After and the indent of the entries, with the example of Design. Tests in `candidates-script.test.ts`:
     - the example, with its table and its entries at the new indent
     - a candidate of at most 12 Atoms in Medicine cabinet, with a difficulty from 12 to 20, has After "28 Fluorouracil". Choose the Molecule when writing the test.
     - a line with an unknown Collection, and a line with three tabs, each stop the script with status 1 and name the line
     - a line with no Collection has an empty After
   - (b) Implementation: `scripts/candidates.ts`.
5. **Finish.** No rule ids. The spec is written in steps 2 to 4, and the decision with this plan. Check that they still say what was done. Set `Status: Done` in the plan and the table.

Each step that has rule ids writes its spec changes first, in its (a) commit. It also changes the end-to-end tests that its change breaks, so `npm run check` passes after it.
