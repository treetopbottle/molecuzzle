# 17: Collections in the Puzzles list

Status: Done (2026-12-05)

The list should grow to about 100 Puzzles. One long row of numbers is then hard to take in. So the Puzzles are put in Collections, each with a theme, such as Kitchen and fruit or Sugars. The Puzzles list shows a heading per Collection with its range of difficulty, and the Puzzles of that Collection under it.

The first Collection, Everyday molecules, is a tutorial. Its Puzzles are in the order of what each one teaches. They are Molecules a Player knows, such as the alcohol in wine, the gas in fizzy drinks and the smell of garlic. Today's small Puzzles aren't everyday, so this plan finds new ones with plan 16's tool. In each other Collection the Puzzles are in order of difficulty.

This is a first step towards Collections. The Puzzles keep one list with one number each, and the panel and the solution view don't change. Most Puzzles get a new number.

Plan 16's report says where a candidate would go in the list. This plan changes it to say where in a Collection. It also indents each entry to fit in a Collection.

This slice isn't from the backlog. It was asked for directly. It starts after plan 16 is done, as it uses `scripts/candidates.ts` and changes it.

## Scope

Covers:

- The README: the domain term Collection, and the example of Puzzle, which names Glycine's number.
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

The SMILES above show which Molecule is meant. Step 1 takes each SMILES from PubChem ([decision 0040](../../decisions.md#0040)). It runs `node scripts/candidates.ts` with 3 seeds on one file. The first choices come first in the file, in the order of the places, and then the other candidates. The report checks each candidate against the earlier ones that are ok. So no first choice is rejected as a look-alike of a fallback. For each place step 1 keeps the first candidate that:

- is ok in the report
- has a difficulty of at most 25, so that it stays a tutorial. The report keeps the hardest layout of the seeds. So if an ok candidate is over 25, step 1 runs it alone with `seeds` 1 and then 2, which can give an easier layout.
- for "a Slot that stays empty", has a layout that leaves a Slot empty. That is, its difficulty is more than its Slots.

If no candidate of a place passes, the place is left out. Then step 1 runs the script once more on a file with only the Puzzles it keeps, in the order of the places. Each must be ok, with the same layout as before. Step 1 writes them into this plan, with their layouts and their facts.

Ethanol, Ethylene and Lactic acid were Puzzles before, and so were the fallbacks Formaldehyde, Acetone and Urea. Earlier plans took them out ([decision 0022](../../decisions.md#0022)). Ethylene and Formaldehyde have two Atoms and one Slot. Ethanol, Acetone and Urea leave no Slot empty. A tutorial may have such Puzzles, as each teaches one thing. Lactic acid's one loop closed on its CH₃ and OH, which gives little to choose. Since [decision 0033](../../decisions.md#0033) no Puzzle needs loops, and it is in the tutorial for its empty Slot. So they come back on purpose, not by mistake ([decision 0032](../../decisions.md#0032)). Global Progress isn't affected, as its key changed after they were taken out.

Found in step 1. Every first choice passed, so no place is left out. The candidates are in [everyday.tsv](everyday.tsv), and the report of all 20 is [everyday-report.md](everyday-report.md). Run on only the nine kept, the script gave each the same layout as before. Their layouts are in that report.

| Molecule | Grid | Slots | Difficulty | Seed |
|---|---|---|---|---|
| Ethanol | 3×1 | 2 | 2 | 1 |
| Ethylene | 2×1 | 1 | 1 | 1 |
| Nitrogen | 2×1 | 1 | 1 | 1 |
| Carbon dioxide | 1×3 | 2 | 2 | 1 |
| Lactic acid | 2×4 | 6 | 8 | 1 |
| Menthol | 5×3 | 14 | 20 | 2 |
| Limonene | 3×5 | 12 | 16 | 1 |
| Ascorbic acid | 6×4 | 16 | 24 | 2 |
| Diallyl disulfide | 3×3 | 10 | 16 | 1 |

Lactic acid's difficulty of 8 is more than its 6 Slots, so its layout leaves a Slot empty. That Slot is CH₃ 1,1 to OH 2,1. It is ruled out only because CH₃─OH would split off as a Molecule of its own. So the new layout gives as little to choose as the old one, which is fine for the tutorial. Ascorbic acid's layout has two empty rows. Its seed 1 gives a 6×3 Grid without them, with difficulty 21. The rule above keeps the hardest layout, so it is seed 2. The user chose to keep it on 2026-12-05, as difficulty 24 is better. The cost is a Grid of 24 points for 12 Atoms, with two empty rows. Seed 1 is one column narrower, so on a phone the Atoms of seed 2 are drawn about a quarter smaller. Two Bonds cross both empty rows: O 2,2 to C 6,2, and the double Bond C 3,3 to C 6,3.

The facts. Each was checked on 2026-12-05 against English Wikipedia. The Source names the page, with its section after a comma. A `;` is between two pages.

| Molecule | Fact | Source |
|---|---|---|
| Ethanol | The alcohol in drinks such as beer and wine. Yeast makes it from sugar. | Ethanol |
| Ethylene | Ripe fruit gives off this gas. It makes other fruit nearby ripen faster. | Ethylene (plant hormone), History |
| Nitrogen | About 78% of the air is nitrogen. Its triple bond is so strong that most living things can't use it. | Nitrogen; Nitrogen fixation |
| Carbon dioxide | The bubbles in fizzy drinks. You breathe out about 1 kg of it a day. | Carbon dioxide, Beverages and Human physiology |
| Lactic acid | Bacteria make it from the sugar in milk. It makes yoghurt sour. | Yogurt; Lactic acid |
| Menthol | It gives mint its cool feel. It sets off the same nerves that sense cold. | Menthol, Biological properties |
| Limonene | Part of the smell of orange and lemon peel. | Limonene, In plants |
| Ascorbic acid | Vitamin C. Sailors on long voyages without fresh fruit got scurvy from too little of it. | Vitamin C; Scurvy |
| Diallyl disulfide | Part of the smell of garlic. Crushing garlic makes allicin, which breaks down into it. | Diallyl disulfide |

In `puzzles.ts` each new fact names its Molecule, as most facts there do, such as "Ethanol is the alcohol in drinks such as beer and wine." The facts write "bond" in lower case, as the others there do.

The five small Puzzles that leave Everyday molecules:

- Glycine goes to Building blocks of life. It is the simplest amino acid.
- 1,4-Benzoquinone goes to Nature's signals. Bombardier beetles spray it to drive off their attackers.
- Acetonitrile, Morpholine and Cyclohexene fit no theme. They go into a new Collection, In the lab. Acetonitrile is a common solvent in labs. Cyclohexene is the Molecule on which the classic lab test for a double Bond is shown, with bromine water. Morpholine keeps the steam pipes of power stations from rusting, so it fits the lab less well. It is there as a small Molecule from industry. No Puzzle is deleted, so no Player loses a ✓ ([decision 0032](../../decisions.md#0032)).

### The Collections

The order of the Collections and of the Puzzles in them. Every place of Everyday molecules got its first choice in step 1.

| # | Collection | Molecule | Difficulty | Was |
|---|---|---|---|---|
| 1 | Everyday molecules | Ethanol | 2 | new |
| 2 | | Ethylene | 1 | new |
| 3 | | Nitrogen | 1 | new |
| 4 | | Carbon dioxide | 2 | new |
| 5 | | Acetic acid | 3 | 2 |
| 6 | | Lactic acid | 8 | new |
| 7 | | Menthol | 20 | new |
| 8 | | Limonene | 16 | new |
| 9 | | Ascorbic acid | 24 | new |
| 10 | | Trichloroisocyanuric acid | 15 | 10 |
| 11 | | Diallyl disulfide | 16 | new |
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

- Everyday molecules (difficulty 1–24)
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
- Puzzle.01 starts: "There are 45 Puzzles, in the order of their Collections ([Puzzle.11](#puzzle)). In Everyday molecules, they are in the order of what each one teaches. A new Puzzle there goes after the Puzzles that teach what it needs. Every Puzzle of Everyday molecules has a difficulty of at most 25, so that the Collection stays a tutorial. In every other Collection, they are ordered by difficulty ([Puzzle.05](#puzzle)), from easy to hard. A new Puzzle there goes after those of its Collection with the same difficulty ([decisions 0021](../decisions.md#0021) and [0039](../decisions.md#0039))." Then "Each Puzzle:" and its four bullets stay as they are. Its table moves to Puzzle.11.
- Puzzle.11, new: "Collections (Puzzle.11): Every Puzzle is in exactly one Collection, and every Collection has at least one Puzzle. The Collections are in the order of the tables below. The Puzzles are numbered from 1, through the Collections in order ([decision 0039](../decisions.md#0039))." Below it is a table per Collection, under a heading with its name. Each table has the columns #, Molecule, Formula and Difficulty, as the table of Puzzle.01 has now. The table of Everyday molecules also has the column Teaches.
- List.01: the buttons are under the headings of their Collections.
- List.03, new: "Collections (List.03): The Puzzles list is a group named "Puzzles". Each Collection has a heading with its name and its range of difficulty, such as "Kitchen and fruit (difficulty 17–27)". The range is from its easiest Puzzle to its hardest ([Puzzle.05](puzzle.md#puzzle)). If they are the same, it is one number, such as "(difficulty 12)". The buttons of the Collection's Puzzles are under its heading. Their list is named by the heading."
- Generate.07 and Generate.08 as in "The candidates report" below.

The examples that name a Puzzle by its number change in step 2. Each keeps its Molecule, under its new number. For example, Input.01's "Puzzle 1, Acetonitrile" becomes "Puzzle 12, Acetonitrile". An example that goes on to the next Puzzle names the new next one. So in Solution.04, "Next puzzle →" from Puzzle 12, Acetonitrile, shows Puzzle 13. These examples are about the first or the last Puzzle as such, so they take the new one:

- Page.01: Puzzle 1 at the start, in `page-start.png`, is Ethanol.
- Page.02: an unknown open Puzzle opens Puzzle 1, Ethanol.
- Panel.01: ‹ is disabled on Puzzle 1, with Ethanol's difficulty of 2. The last is "Puzzle 45 of 45".
- List.01 and List.02: the list starts with "Puzzle 1: Ethanol, solved", "Puzzle 2" and "Puzzle 3", and the header is "Solved 1 of 45".
- Solution.04: Prostaglandin E2, Puzzle 45, has no "Next puzzle →".
- The narrative: its first paragraph is written again from Ethanol's layout of step 1. Noor makes Ethanol's single Bonds, and the line under the board counts up to its Bond Budget [Board]. Next puzzle brings Ethylene, where the Slot takes two clicks for a double Bond [Bond]. Then Noor skips ahead to Serine, Puzzle 19. `narrative.spec.ts` follows the narrative.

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

The new Puzzles of step 2 change what plan 16's report gives for some of its examples and tests. Step 2 fixes them, so that `npm run check` passes after it:

- The spec's example of Generate.08 is a file of four lines. Acetic acid is Puzzle 5, so its row becomes "already Puzzle 5". Ethanol is Puzzle 1, so its row becomes "already Puzzle 1". After step 2 the list isn't in order of difficulty, so step 2 writes the After that the script then gives. For Halothane that is "2 Ethylene". Step 4 gives After its new meaning.
- The test of the same id uses "Acetaldehyde" and "acetaldehyde" in place of Ethanol.
- The test of a look-alike uses a Molecule that isn't a Puzzle in place of Ascorbic acid. It has 10 to 12 Atoms, and with `seeds` 1 its second line is a look-alike of its first. Step 2 chooses it when writing the test.
- The examples of plan 16 that name a Puzzle by number or count the Puzzles, such as the format row's After "27 Abscisic acid" or "measured on the 36 Puzzles", take the new numbers if they are in the spec.

Step 4 then changes the example once more. Halothane gets the Collection Medicine cabinet. Its difficulty of 1 is lower than Fluorouracil's 11, so its After is "first in Medicine cabinet". A fifth line is added: Acetaldehyde `CC=O` with Everyday molecules. Its After is "by what it teaches". Step 4 checks that Acetaldehyde is ok, and if it isn't, it takes another small Molecule that isn't a Puzzle.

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
- `scripts/generate.ts` keeps its indent of 2 spaces. It prints only `rows`, `atoms` and `solution`, not a whole entry, and Generate.01's examples and tests show that indent. New Puzzles now come from `scripts/candidates.ts`. The top comment of `puzzles.ts` says that layouts come from either script.

`docs/architecture.md`:

- Step 2, the Puzzle component: `api.ts` offers `Collection` and re-exports `COLLECTIONS` too. The label of `puzzles.ts` is "the Puzzles, in Collections".
- Step 3, the Glue and the UI: the Glue is given the Collections (`AppDeps`). It uses `difficulty` for the panel and for the ranges of the Collections. The UI's `View` has the Collections. The label of `puzzle-list.ts` is "the list of Puzzles, by Collection".

### Decision 0039

[Decision 0039](../../decisions.md#0039) has the why, the cost and the alternatives. It is in `docs/decisions.md` with this plan, with its notes on 0003 and 0021.

## Steps

1. **Everyday molecules found.** `[DONE]` ([review](review-step-1.md)) No rule ids. Write the candidates of "Everyday molecules" in `docs/plans/17-collections/everyday.tsv`, each with its SMILES from PubChem. Run `node scripts/candidates.ts docs/plans/17-collections/everyday.tsv` and keep its report as `everyday-report.md` in the same folder. Choose a Puzzle for each place, as in Design. Check each fact against a source, and name the source in the plan. Write the Puzzles you keep into this plan: a table with the Grid, Slots, difficulty and seed, and the final facts. If a place is left out, fix every number and name in Design and Steps that moves with it: the table of the Collections, the count of 45, the numbers of the examples and tests, and "15 Malic acid" and "28 Fluorouracil". If Ethanol isn't kept, fix the examples that name the first Puzzle too. Note in the plan which place has no Puzzle.
2. **The Puzzles in Collections.** `[DONE]` ([review](review-step-2.md), [round 2](review-step-2-2.md)) Puzzle.01, Puzzle.11, List.02, Panel.01; every example that names a Puzzle by its number; the README (its term and its example "Puzzle 3, Glycine", which becomes 18), the schemas' example and the narrative; the examples of plan 16 in Generate.06 to Generate.08.
   - (a) Spec and tests. The README, Puzzle.01, Puzzle.11 and its tables. The examples, as in "The spec" in Design. Tests:
     - `puzzles.test.ts`: the Puzzles in the order of the table of the Collections, with their difficulty. The names of the Collections in their order, with the numbers of their Puzzles. Every Puzzle is in exactly one Collection, every Collection has a Puzzle, and `PUZZLES` is the Puzzles of `COLLECTIONS` in order. In every Collection after the first, the difficulty never goes down. The test of Puzzle.04 uses the new indexes. The new Puzzles get their tests of format, formula and one solution from the tests that run over every Puzzle. The test of Puzzle.10 (plan 16) checks that none of them is a look-alike.
     - `app.test.ts`: the open Puzzle `1-4-benzoquinone` gives its new index.
     - Every unit and end-to-end test that uses a Puzzle by its number, its index or its id: `ui.test.ts`, `solution.test.ts`, `panel.test.ts`, `check.spec.ts`, `narrative.spec.ts`, `global-progress.spec.ts`, `screenshots.spec.ts`, `puzzle.spec.ts`, `phone.spec.ts`, `layout.spec.ts`, `bonding.spec.ts`, `reset.spec.ts` and any other.
     - The tests that use Puzzle 1 right after the page opens, as Acetonitrile. `phone.spec.ts` and `global-progress.spec.ts` click its Slot "C 1,1 to C 2,1". The test of reduced motion in `screenshots.spec.ts` expects the 3 hydrogens of its CH₃.
     - The tests of plan 16 that the new Puzzles change, as in "The candidates report".

     Search the tests for `PUZZLES[`, `openPuzzle(page, `, `start(page)`, "Puzzle " with a number, "of 36" and the ids of the Puzzles that move, as this list may miss some.
   - (b) Implementation: `api.ts` and `puzzles.ts` as in Design, with the new Puzzles of step 1 and their facts, and the top comment of `puzzles.ts`. The Puzzle part of `docs/architecture.md`. Remake the screenshots that show a Puzzle's number or Puzzle 1: `page-start.png`, `page-solved.png`, `page-phone.png`, `panel-mystery.png`, `panel-solved.png`, `list.png` and `solution.png`. Look at each.

   This step stays whole. If the new Puzzles came in a step of their own, it would renumber the same examples and tests again. Most of the diff moves text. The review of (b) uses `git diff --color-moved --color-moved-ws=allow-indentation-change` to check that no Puzzle that was there changed its data. Every entry moves 4 spaces deeper, so a plain `--color-moved` shows it as changed.
3. **Headings in the Puzzles list.** `[DONE]` ([review](review-step-3.md), [round 2](review-step-3-4-2.md)) List.01, List.03.
   - (a) Spec and tests. List.01 and List.03 as in Design. List.03's example: when the game opens, the group "Puzzles" has the seven headings of Design, in order. Under "In the lab (difficulty 2–9)" are the buttons of Puzzles 12 to 14. The text of List.01's example of the screenshot changes. The screenshot itself is made again in (b). Tests:
     - `puzzle-list.test.ts`: two made-up Collections give two `h3` headings, each with its range and its list of buttons, numbered on across them. A Collection whose Puzzles have one difficulty shows one number. Each list is named by its heading. The test of List.01 changes to pass a `div` and one Collection, and its buttons stay the same.
     - `app.test.ts`: the Glue passes the Collections with their sizes and ranges, and the Puzzles in order.
     - `ui.test.ts`: the page shows the headings of the real Collections in a group named "Puzzles". Its test of List.01 finds the list by `[aria-label="Puzzles"]`, which changes.
     - The end-to-end tests that find the list as one `ol` or by the name "Puzzles". The helper `openPuzzle` in `tests/e2e/helpers.ts` does, and almost every end-to-end test uses it. Search the unit and the end-to-end tests for `#puzzles` and `"Puzzles"`.
   - (b) Implementation: `ui/api.ts`, `puzzle-list.ts`, `index.html`, `style.css`, `ui.ts`, `app.ts`, `browser.ts` and the Glue and UI parts of `docs/architecture.md`. Remake the screenshots that show the list (`list.png`, `page-start.png`, `page-solved.png`, `page-phone.png`, `panel-mystery.png` and `panel-solved.png`) and look at each. On the phone, check that the headings wrap and the page doesn't scroll sideways.
4. **The report knows the Collections.** `[DONE]` ([review](review-step-4.md), [round 2](review-step-3-4-2.md)) Generate.07, Generate.08.
   - (a) Spec and tests. Generate.07: a line may name a Collection, and a name that isn't a Collection's stops the script. Generate.08: After and the indent of the entries, with the example of Design. Tests in `candidates-script.test.ts`:
     - the example, with its table and its entries at the new indent
     - a candidate of at most 12 Atoms in Medicine cabinet, with a difficulty from 12 to 20, has After "28 Fluorouracil". Choose the Molecule when writing the test.
     - a line with an unknown Collection, and a line with three tabs, each stop the script with status 1 and name the line
     - a line with no Collection has an empty After
   - (b) Implementation: `scripts/candidates.ts`.
5. **Finish.** `[DONE]` ([review](review-decisions.md), [round 2](review-decisions-2.md), [round 3](review-decisions-3.md)) No rule ids. The spec is written in steps 2 to 4, and the decision with this plan. Check that they still say what was done. Set `Status: Done (<date>)` in the plan and the table.

Each step that has rule ids writes its spec changes first, in its (a) commit. It also changes the end-to-end tests that its change breaks, so `npm run check` passes after it.
