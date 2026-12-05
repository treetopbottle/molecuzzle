# 17: Collections in the Puzzles list

Status: Draft

The list should grow to about 100 Puzzles. One long row of numbers is then hard to take in. So the Puzzles are put in Collections, each with a theme, such as Kitchen and fruit or Sugars. The Puzzles list shows a heading per Collection with its range of difficulty, and the Puzzles of that Collection under it. The first Collection, Everyday molecules, is a tutorial. Its Puzzles are in the order of what each one teaches. In each other Collection the Puzzles are in order of difficulty.

This is a first step towards Collections. The Puzzles keep one list with one number each, and the panel and the solution view don't change. The 36 Puzzles are put in six Collections, and most of them get a new number.

This slice isn't from the backlog. It was asked for directly.

## Scope

Covers:

- The README: the domain term Collection.
- Puzzle: Puzzle.01 (the order of the Puzzles), Puzzle.11 (new: the Collections and their tables), Puzzle.04 (its example's Puzzle numbers), Check.03 (Glycerol is Puzzle 25), Help.01 (Serine is Puzzle 11)
- UI: List.01 (the buttons are under the headings of their Collections), List.03 (new: the headings), Board.01 (Halomon is Puzzle 21 and Glucose is Puzzle 26), Solution.01 (Serine is Puzzle 11)
- The narrative: Serine is Puzzle 11.
- A new decision, 0039, on Collections and their order. It supersedes the part of [decision 0021](../../decisions.md#0021) that orders the whole list by difficulty. The difficulty itself stays as 0021 says.

Left out:

- New Puzzles. Another plan adds them. Everyday molecules gets the truly everyday Molecules there, such as Ethanol and Acetone. Morpholine, Cyclohexene and 1,4-Benzoquinone are in it now because they are small, not because they are everyday. They may move to another Collection once it has enough small Puzzles.
- The Collection in the panel, in the solution view or in the header. The panel still shows "Puzzle <n> of <N>". ‹ and › still go through all Puzzles in order, from one Collection into the next.
- A count per Collection, such as "3 of 7 solved". The header keeps "Solved <k> of <N>".
- Locking a Collection until the one before it is solved. All Puzzles stay open ([decision 0003](../../decisions.md#0003)).
- A text per Puzzle of Everyday molecules that says what it teaches. The spec's table says it, but the page doesn't.
- The overview of all Puzzles in `prototypes/ui-redesign.html`. It stays in the backlog. Its overview could later show the Collections as cards.
- Global Progress keeps its key. It stores Puzzles by id ([schemas](../../spec/schemas.md#global-progress)), so every Player keeps their solved Puzzles and their Bonds. A Player's open Puzzle stays open under its new number.
- Plan 16's report names the Puzzle a candidate goes after by its difficulty in the whole list. After this plan that is only true within a Collection. Plan 16 is a Draft. Whichever of the two plans is done second adapts this column, for example to name the Collection too.

## Design

### The Collections

The order of the Collections and of the Puzzles in them:

| # | Collection | Molecule | Difficulty | Was |
|---|---|---|---|---|
| 1 | Everyday molecules | Acetonitrile | 2 | 1 |
| 2 | | Acetic acid | 3 | 2 |
| 3 | | Glycine | 7 | 3 |
| 4 | | Morpholine | 9 | 4 |
| 5 | | Cyclohexene | 9 | 5 |
| 6 | | 1,4-Benzoquinone | 11 | 7 |
| 7 | | Trichloroisocyanuric acid | 15 | 10 |
| 8 | Kitchen and fruit | Malic acid | 17 | 11 |
| 9 | | Tartaric acid | 21 | 12 |
| 10 | | Citric acid | 27 | 17 |
| 11 | Building blocks of life | Serine | 12 | 9 |
| 12 | | Glutamic acid | 21 | 13 |
| 13 | | Biotin | 32 | 18 |
| 14 | | Cystine | 34 | 21 |
| 15 | | Pantothenic acid | 35 | 22 |
| 16 | | Uridine | 36 | 23 |
| 17 | | Carnosine | 37 | 24 |
| 18 | | Tetraglycine | 43 | 26 |
| 19 | | Glutathione | 52 | 31 |
| 20 | Medicine cabinet | Fluorouracil | 11 | 8 |
| 21 | | Halomon | 21 | 14 |
| 22 | | Pipobroman | 26 | 16 |
| 23 | | Idoxuridine | 32 | 19 |
| 24 | | Streptozotocin | 42 | 25 |
| 25 | Sugars | Glycerol | 11 | 6 |
| 26 | | Glucose | 24 | 15 |
| 27 | | N-Acetylglucosamine | 33 | 20 |
| 28 | | Sucralose | 45 | 28 |
| 29 | | N-Acetylneuraminic acid | 51 | 29 |
| 30 | | Sucrose | 57 | 33 |
| 31 | | Picrocrocin | 57 | 34 |
| 32 | Nature's signals | Abscisic acid | 43 | 27 |
| 33 | | Retinol | 51 | 30 |
| 34 | | Domoic acid | 55 | 32 |
| 35 | | Mugineic acid | 58 | 35 |
| 36 | | Prostaglandin E2 | 67 | 36 |

Puzzles 1 to 5, 29 and 36 keep their numbers. So most examples on the first Puzzles and on the last one stay as they are.

Some Molecules could go in two Collections. These are the choices:

- Glycine is the simplest amino acid, but it is the first Puzzle with a Slot that stays empty. So it teaches that in Everyday molecules.
- Trichloroisocyanuric acid is in pool tablets. It is the first Puzzle with halogens in Everyday molecules.
- Halomon comes from a seaweed. Its fact is about tests against tumours, so it is in Medicine cabinet.
- Glycerol isn't a sugar, but it is the backbone that sugars and fats are built on. It is the easy start of Sugars.
- Picrocrocin gives saffron its taste. It is a sugar joined to another part, so it is in Sugars. In Kitchen and fruit it would make the range 17–57.
- Biotin and Pantothenic acid are vitamins, which the body needs as building blocks. So they are in Building blocks of life.

What each Puzzle of Everyday molecules teaches. This is the spec's table in Puzzle.11. The order happens to be the order of difficulty too, but that isn't the rule.

| # | Molecule | Teaches |
|---|---|---|
| 1 | Acetonitrile | a triple Bond |
| 2 | Acetic acid | a double Bond, and where it goes |
| 3 | Glycine | a Slot that stays empty |
| 4 | Morpholine | a ring |
| 5 | Cyclohexene | a ring with a double Bond |
| 6 | 1,4-Benzoquinone | double Bonds in a ring and on it |
| 7 | Trichloroisocyanuric acid | halogens on the Atoms |

The headings with their ranges, as List.03 gives them:

- Everyday molecules (difficulty 2–15)
- Kitchen and fruit (difficulty 17–27)
- Building blocks of life (difficulty 12–52)
- Medicine cabinet (difficulty 11–42)
- Sugars (difficulty 11–57)
- Nature's signals (difficulty 43–67)

The range is the lowest and the highest difficulty of the Collection's Puzzles. It is worked out from the Puzzles, not written by hand. So it stays right when a Puzzle is added. If all the Puzzles of a Collection have the same difficulty, the heading shows one number, such as "(difficulty 12)".

### The spec

- The README gets the domain term "Collection: a group of Puzzles with a theme. The Puzzles list shows each Collection under its own heading. Example: Kitchen and fruit, with Malic acid, Tartaric acid and Citric acid".
- Puzzle.01 becomes: "There are 36 Puzzles, in the order of their Collections ([Puzzle.11](#puzzle)). In Everyday molecules, they are in the order of what each one teaches. In every other Collection, they are ordered by difficulty ([Puzzle.05](#puzzle)), from easy to hard. A new Puzzle goes after those of its Collection with the same difficulty ([decisions 0021](../decisions.md#0021) and [0039](../decisions.md#0039))." Its table of 36 moves to Puzzle.11.
- Puzzle.11, new: "Collections (Puzzle.11): Every Puzzle is in exactly one Collection. The Collections are in the order of the tables below. The Puzzles are numbered from 1, through the Collections in order ([decision 0039](../decisions.md#0039))." Below it is a table per Collection, under a heading with its name. Each table has the columns #, Molecule, Formula and Difficulty, as the table of Puzzle.01 has now. The table of Everyday molecules also has the column Teaches.
- List.01: the buttons are under the headings of their Collections.
- List.03, new: "Collections (List.03): Each Collection has a heading with its name and its range of difficulty, such as "Kitchen and fruit (difficulty 17–27)". The range is from its easiest Puzzle to its hardest ([Puzzle.05](puzzle.md#puzzle)). If they are the same, it is one number, such as "(difficulty 12)". The buttons of the Collection's Puzzles are under its heading. The list of these buttons is named after the Collection."
- The examples that name a Puzzle that moves, as in Scope.

### The code

The Puzzle component:

- `puzzle/api.ts` gets `interface Collection { name: string; puzzles: Puzzle[] }`. It re-exports `COLLECTIONS` beside `PUZZLES`.
- `puzzle/puzzles.ts` becomes `export const COLLECTIONS: Collection[]`, with each Collection's Puzzles in it, in the order above. `PUZZLES` is `COLLECTIONS.flatMap(c => c.puzzles)`. So the order is written down once. Its top comment gives the rules of Puzzle.01 and Puzzle.11. No Puzzle's Atoms, solution or fact change.

The UI component:

- `ui/api.ts` gets `interface CollectionInfo { name: string; size: number; easiest: number; hardest: number }`. `size` is the number of its Puzzles. `easiest` and `hardest` are the lowest and the highest difficulty. `View` gains `collections: CollectionInfo[]`, in order. The Puzzles of the first are the first `size` of `View.puzzles`, and so on.
- `index.html`: `<ol id="puzzles" class="puzzle-list" aria-label="Puzzles">` becomes `<div id="puzzles">`. The "Puzzles" eyebrow above it stays.
- `ui/puzzle-list.ts`: `renderPuzzleList` takes the `div` and the Collections. Per Collection it makes an `<h2 class="collection">` with the heading, and an `<ol class="puzzle-list">` named by the Collection's name (`aria-label`). The buttons are as now, with their numbers counted on across the Collections. `h2` is used because the page has an `h1` for the Molecule and no other heading in the panel.
- `style.css`: `.collection` is the size and colour of `.legend`, with some space above it. `.puzzle-list` stays as it is.
- `ui/ui.ts` passes `view.collections` on.

The Glue:

- `AppDeps.puzzles` becomes `collections: Collection[]`. `startApp` flattens them into its list of Puzzles. It makes the `CollectionInfo`s once, with `difficulty`, and passes them in every `View`. So the UI still imports nothing from the Puzzle component.
- `browser.ts` passes `COLLECTIONS`.
- `docs/architecture.md`: the Glue gets the Collections, and `puzzle-list.ts` is "the list of Puzzles, by Collection".

### Decision 0039: Puzzles are in Collections

- **Why:** about 100 Puzzles is too many for one list. A Collection of about 20 can be finished on its own, so a Player has goals on the way to 100. A theme ties the facts of a Collection together. Everyday molecules teaches the rules one at a time, so the other Collections don't each need their own easy start. A range per Collection lets a Player pick a Collection by how hard it is.
- **Cost:** the Puzzles get new numbers now, and a new Puzzle renumbers all the Puzzles after its place. The list as a whole is no longer from easy to hard. A Player who goes through it with › meets a hard Puzzle at the end of one Collection and then an easy one. Which Collection a Molecule goes in is a judgement. The order of Everyday molecules is a judgement too, and no test can check it.
- **Alternatives:**
  - Collections by difficulty, such as Easy, Medium and Hard. This is simpler, but it only cuts the list into pieces. It gives no theme, and no Collection has a range of difficulty.
  - Collections by what they add, such as C, H and O first, then N, then rings and then halogens. This teaches well, but each Collection is harder than the one before it.
  - A fixed range per Collection, written by hand, such as "difficulty 10–30". It would show what a Collection is meant to be. But it can be wrong once a Puzzle is added.
  - The Collection as a field of each Puzzle. Then the order of the Collections and their names need another place, and the Puzzles of a Collection could be spread through the list.

## Steps

1. **The Puzzles in Collections.** Puzzle.01, Puzzle.11, Puzzle.04, Check.03, Help.01, Board.01, Solution.01; the README and the narrative; decision 0039.
   - (a) Spec and tests. The README, Puzzle.01, Puzzle.11 and its tables, decision 0039 and the note on [decision 0021](../../decisions.md#0021) that 0039 partly supersedes it. The new numbers in the examples of Puzzle.04 (Glucose 26, Citric acid 10, N-Acetylglucosamine 27, N-Acetylneuraminic acid 29), Check.03 (Glycerol 25), Help.01 and Solution.01 (Serine 11), Board.01 (Halomon 21, Glucose 26) and the narrative (Serine 11). Tests:
     - `puzzles.test.ts`: the 36 in the order of the table above, with their difficulty. The names of the Collections in their order, with the numbers of their Puzzles. Every Puzzle is in exactly one Collection, and `PUZZLES` is the Puzzles of `COLLECTIONS` in order. In every Collection after the first, the difficulty never goes down. The test of Puzzle.04 uses the new indexes.
     - `ui.test.ts`, `solution.test.ts` and the end-to-end tests that use a Puzzle past 5 by number or by index: `check.spec.ts`, `narrative.spec.ts`, `screenshots.spec.ts` and any other. Search the tests for `PUZZLES[` and for "Puzzle " with a number, as this list may miss some.
   - (b) Implementation: `api.ts` and `puzzles.ts` as in Design. Remake `solution.png`, which shows "Puzzle 11 · Difficulty 12", and look at it. The other screenshots show Puzzles that keep their numbers, so they don't change.
2. **Headings in the Puzzles list.** List.01, List.03.
   - (a) Spec and tests. List.01 and List.03 as in Design. List.03's example: when the game opens, the list has the six headings of Design, in order. Under "Everyday molecules (difficulty 2–15)" are the buttons of Puzzles 1 to 7, and under "Kitchen and fruit (difficulty 17–27)" those of Puzzles 8 to 10. The List.01 screenshot is made again. Tests:
     - `puzzle-list.test.ts`: two made-up Collections give two headings, each with its range and its list of buttons, numbered on across them. A Collection whose Puzzles have one difficulty shows one number. The lists are named after their Collections. The test of List.01 still passes with one Collection.
     - `app.test.ts`: the Glue passes the Collections with their sizes and ranges, and the Puzzles in order.
     - `ui.test.ts`: the page shows the headings of the real Collections.
     - The end-to-end tests that find the list as one `ol` or by the name "Puzzles". Search for `#puzzles` and `"Puzzles"`.
   - (b) Implementation: `ui/api.ts`, `puzzle-list.ts`, `index.html`, `style.css`, `ui.ts`, `app.ts`, `browser.ts` and `docs/architecture.md`. Remake the screenshots that show the list (`list.png`, `page-start.png`, `page-solved.png`, `page-phone.png`, `panel-mystery.png` and `panel-solved.png`) and look at each. On the phone, check that the headings wrap and the page doesn't scroll sideways.
3. **Finish.** No rule ids. The spec is written in steps 1 and 2, and the decision in step 1. Check that they still say what was done. Set `Status: Done` in the plan and the table.

Each step writes its spec changes first, in its (a) commit. It also changes the end-to-end tests that its change breaks, so `npm run check` passes after it.
