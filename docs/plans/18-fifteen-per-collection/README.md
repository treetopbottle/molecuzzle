# 18: Fifteen Puzzles in each Collection

Status: Active

There are 45 Puzzles. Five of the seven Collections have fewer than 10. The user asked on 2026-12-05 for at least 10 in each Collection. They added that 15 is fine and that 20 is the most.

This plan adds 56 Puzzles. Each Collection after the first then has 15, so there are 101. It takes the backlog item on more Puzzles in these Collections.

The user also asked to swap Kitchen and fruit with In the lab. Kitchen and fruit then comes second and In the lab third ([decision 0042](../../decisions.md#0042)).

## Scope

Covers:

- Puzzle: Puzzle.01 (101 Puzzles), Puzzle.11 (the order of the Collections and their tables) and every example that names a Puzzle by its number or counts the Puzzles
- UI: every example that names a Puzzle by its number, counts the Puzzles or gives a Collection's range, such as Panel.01, Panel.06, List.02, List.03 (also the order of the headings) and Solution.04
- The README's example of Puzzle, the schemas' example of Global Progress and the narrative
- The examples and tests of Generate.06 to Generate.08, where a new Puzzle changes what the script says

Left out:

- Everyday molecules. It has 11 Puzzles, each for one thing it teaches. More of them would need new things to teach ([decision 0039](../../decisions.md#0039)).
- Changes to the rules, the tools or the page. No other Collection moves.
- A decision on the choice of Puzzles. They are chosen as these decisions say: [0021](../../decisions.md#0021), [0033](../../decisions.md#0033), [0038](../../decisions.md#0038), [0039](../../decisions.md#0039) and [0040](../../decisions.md#0040).

## Design

### The candidates

`node scripts/candidates.ts` ran with 3 seeds on the 144 candidates in [candidates.tsv](candidates.tsv). Each SMILES is from PubChem. The report is [candidates-report.md](candidates-report.md). From the candidates that are ok, 56 were chosen. The choice is a judgement:

- The Molecule fits the theme of its Collection.
- It has a fact worth telling.
- The new Puzzles of a Collection spread over easy and hard ones.

[chosen.tsv](chosen.tsv) has the 56 with the names of their Puzzles. Its report is [chosen-report.md](chosen-report.md). All 56 are ok there, so none is a look-alike of another Puzzle ([Puzzle.10](../../spec/puzzle.md#puzzle)). Run with their PubChem names, they got the same layouts as in the report of all candidates.

Some names are shorter than PubChem's, so that they fit a phone:

- Tromethamine is the buffer Tris.
- Diazabicycloundecene is 1,8-Diazabicyclo[5.4.0]undec-7-ene, known as DBU.
- Dicyclohexylcarbodiimide is N,N'-Dicyclohexylcarbodiimide, known as DCC.
- Ribose, Deoxyribose, Fructose and Glucuronic acid leave out the letters that name their form. The SMILES says which form it is.
- 9-Oxodecenoic acid is the (2E)-9-oxodec-2-enoic acid of the queen bee.

For Molecules such as Artemisinin, Testosterone and Cytidine, none of the seeds 1 to 3 found a layout.

Three of the new Puzzles were Puzzles before and were taken out. They come back on purpose ([decision 0032](../../decisions.md#0032)):

- Ethyl acetate and Alanine each had one loop, closed on a CH₃. Puzzles no longer need loops ([decision 0033](../../decisions.md#0033)). Their new layouts each leave a Slot empty.
- Cysteine had Serine's layout with S for O. Its new layout is not a look-alike of Serine or of another Puzzle.

Some Molecules could go in two Collections. These are the choices:

- Gamma-Aminobutyric acid is an amino acid. It is in Nature's signals, as nerve cells use it as a signal.
- Quinic acid is in coffee, so it is in Kitchen and fruit.
- Lactose is the sugar of milk. It is in Sugars.
- EDTA is also a food additive and a medicine. It is in In the lab.
- Thymine and Thymidine are parts of DNA, so they are in Building blocks of life.

### The new Puzzles

| Molecule | Id | Formula | Atoms | Grid | Slots | Difficulty | Seed |
|---|---|---|---|---|---|---|---|
| N,N-Dimethylformamide | `n-n-dimethylformamide` | C₃H₇NO | 5 | 4×2 | 4 | 4 | 1 |
| Ethyl acetate | `ethyl-acetate` | C₄H₈O₂ | 6 | 2×4 | 6 | 8 | 1 |
| Triethylamine | `triethylamine` | C₆H₁₅N | 7 | 4×2 | 8 | 12 | 1 |
| Acetic anhydride | `acetic-anhydride` | C₄H₆O₃ | 7 | 3×3 | 8 | 12 | 1 |
| Dicyclohexylcarbodiimide | `dicyclohexylcarbodiimide` | C₁₃H₂₂N₂ | 15 | 5×4 | 21 | 31 | 2 |
| Tromethamine | `tromethamine` | C₄H₁₁NO₃ | 8 | 3×3 | 10 | 16 | 1 |
| Dithiothreitol | `dithiothreitol` | C₄H₁₀O₂S₂ | 8 | 2×4 | 10 | 16 | 1 |
| Maleic anhydride | `maleic-anhydride` | C₄H₂O₃ | 7 | 2×5 | 7 | 7 | 1 |
| Meldrum's acid | `meldrum-s-acid` | C₆H₈O₄ | 10 | 3×5 | 12 | 16 | 2 |
| Diazabicycloundecene | `diazabicycloundecene` | C₉H₁₆N₂ | 11 | 3×5 | 14 | 18 | 1 |
| Oxalyl chloride | `oxalyl-chloride` | C₂Cl₂O₂ | 4 | 4×1 | 3 | 3 | 1 |
| EDTA | `edta` | C₁₀H₁₆N₂O₈ | 20 | 5×5 | 30 | 52 | 1 |
| Isoamyl acetate | `isoamyl-acetate` | C₇H₁₄O₂ | 9 | 3×4 | 11 | 17 | 1 |
| Linalool | `linalool` | C₁₀H₁₈O | 11 | 4×4 | 14 | 22 | 1 |
| Furaneol | `furaneol` | C₆H₈O₃ | 9 | 5×3 | 10 | 12 | 1 |
| Allyl isothiocyanate | `allyl-isothiocyanate` | C₄H₅NS | 6 | 4×2 | 6 | 8 | 1 |
| Sorbic acid | `sorbic-acid` | C₆H₈O₂ | 8 | 2×5 | 9 | 13 | 1 |
| Oxalic acid | `oxalic-acid` | C₂H₂O₄ | 6 | 4×2 | 6 | 8 | 1 |
| Caffeine | `caffeine` | C₈H₁₀N₄O₂ | 14 | 6×5 | 18 | 24 | 1 |
| Theobromine | `theobromine` | C₇H₈N₄O₂ | 13 | 6×4 | 16 | 20 | 2 |
| Quinic acid | `quinic-acid` | C₇H₁₂O₆ | 13 | 4×5 | 17 | 25 | 1 |
| Nootkatone | `nootkatone` | C₁₅H₂₂O | 16 | 6×4 | 22 | 32 | 1 |
| Beta-Ionone | `beta-ionone` | C₁₃H₂₀O | 14 | 5×5 | 19 | 29 | 2 |
| 2-Acetyl-1-pyrroline | `2-acetyl-1-pyrroline` | C₆H₉NO | 8 | 4×3 | 9 | 11 | 1 |
| Alanine | `alanine` | C₃H₇NO₂ | 6 | 2×4 | 6 | 8 | 2 |
| Lysine | `lysine` | C₆H₁₄N₂O₂ | 10 | 4×3 | 13 | 21 | 1 |
| Cysteine | `cysteine` | C₃H₇NO₂S | 7 | 4×2 | 8 | 12 | 1 |
| Thymidine | `thymidine` | C₁₀H₁₄N₂O₅ | 17 | 6×5 | 23 | 33 | 1 |
| Thymine | `thymine` | C₅H₆N₂O₂ | 9 | 5×3 | 10 | 12 | 1 |
| Gabapentin | `gabapentin` | C₉H₁₇NO₂ | 12 | 5×3 | 16 | 24 | 1 |
| Metformin | `metformin` | C₄H₁₁N₅ | 9 | 4×3 | 11 | 17 | 1 |
| Oseltamivir | `oseltamivir` | C₁₆H₂₈N₂O₄ | 22 | 6×5 | 33 | 55 | 1 |
| Captopril | `captopril` | C₉H₁₅NO₃S | 14 | 4×5 | 19 | 29 | 1 |
| Penicillamine | `penicillamine` | C₅H₁₁NO₂S | 9 | 3×4 | 11 | 17 | 1 |
| Disulfiram | `disulfiram` | C₁₀H₂₀N₂S₄ | 16 | 4×5 | 23 | 39 | 1 |
| Ethosuximide | `ethosuximide` | C₇H₁₁NO₂ | 10 | 4×4 | 12 | 16 | 1 |
| Ribavirin | `ribavirin` | C₈H₁₂N₄O₅ | 17 | 6×5 | 23 | 33 | 1 |
| Acetylcysteine | `acetylcysteine` | C₅H₉NO₃S | 10 | 3×4 | 13 | 21 | 1 |
| Miglustat | `miglustat` | C₁₀H₂₁NO₄ | 15 | 3×5 | 22 | 36 | 1 |
| Ribose | `ribose` | C₅H₁₀O₅ | 10 | 4×3 | 13 | 19 | 1 |
| Deoxyribose | `deoxyribose` | C₅H₁₀O₄ | 9 | 2×5 | 11 | 17 | 1 |
| Fructose | `fructose` | C₆H₁₂O₆ | 12 | 5×3 | 16 | 24 | 1 |
| Xylitol | `xylitol` | C₅H₁₂O₅ | 10 | 2×5 | 13 | 21 | 1 |
| Erythritol | `erythritol` | C₄H₁₀O₄ | 8 | 2×4 | 10 | 16 | 2 |
| Sorbitol | `sorbitol` | C₆H₁₄O₆ | 12 | 3×4 | 17 | 29 | 1 |
| Lactose | `lactose` | C₁₂H₂₂O₁₁ | 23 | 6×5 | 35 | 57 | 2 |
| Glucuronic acid | `glucuronic-acid` | C₆H₁₀O₇ | 13 | 5×4 | 17 | 25 | 1 |
| Jasmonic acid | `jasmonic-acid` | C₁₂H₁₈O₃ | 15 | 4×5 | 21 | 33 | 1 |
| Bombykol | `bombykol` | C₁₆H₃₀O | 17 | 4×5 | 25 | 43 | 1 |
| 9-Oxodecenoic acid | `9-oxodecenoic-acid` | C₁₀H₁₆O₃ | 13 | 3×5 | 18 | 30 | 1 |
| Frontalin | `frontalin` | C₈H₁₄O₂ | 10 | 6×3 | 11 | 11 | 1 |
| Civetone | `civetone` | C₁₇H₃₀O | 18 | 6×4 | 26 | 42 | 1 |
| Anandamide | `anandamide` | C₂₂H₃₇NO₂ | 25 | 6×5 | 39 | 69 | 1 |
| Kainic acid | `kainic-acid` | C₁₀H₁₅NO₄ | 15 | 5×4 | 21 | 33 | 1 |
| Gamma-Aminobutyric acid | `gamma-aminobutyric-acid` | C₄H₉NO₂ | 7 | 2×4 | 8 | 12 | 1 |
| Geosmin | `geosmin` | C₁₂H₂₂O | 13 | 5×4 | 17 | 23 | 1 |

### The Collections

| Collection | Puzzles now | Puzzles after | Difficulty after |
|---|---|---|---|
| Everyday molecules | 11 | 11 | 1–24 |
| Kitchen and fruit | 3 | 15 | 8–32 |
| In the lab | 3 | 15 | 2–52 |
| Building blocks of life | 10 | 15 | 7–52 |
| Medicine cabinet | 5 | 15 | 11–55 |
| Sugars | 7 | 15 | 11–57 |
| Nature's signals | 6 | 15 | 11–69 |

The new order, with Kitchen and fruit before In the lab. A new Puzzle goes where its difficulty puts it in its Collection, after those with the same difficulty.

| # | Collection | Molecule | Difficulty | Was |
|---|---|---|---|---|
| 1 | Everyday molecules | Ethanol | 2 | 1 |
| 2 |  | Ethylene | 1 | 2 |
| 3 |  | Nitrogen | 1 | 3 |
| 4 |  | Carbon dioxide | 2 | 4 |
| 5 |  | Acetic acid | 3 | 5 |
| 6 |  | Lactic acid | 8 | 6 |
| 7 |  | Menthol | 20 | 7 |
| 8 |  | Limonene | 16 | 8 |
| 9 |  | Ascorbic acid | 24 | 9 |
| 10 |  | Trichloroisocyanuric acid | 15 | 10 |
| 11 |  | Diallyl disulfide | 16 | 11 |
| 12 | Kitchen and fruit | Allyl isothiocyanate | 8 | new |
| 13 |  | Oxalic acid | 8 | new |
| 14 |  | 2-Acetyl-1-pyrroline | 11 | new |
| 15 |  | Furaneol | 12 | new |
| 16 |  | Sorbic acid | 13 | new |
| 17 |  | Malic acid | 17 | 15 |
| 18 |  | Isoamyl acetate | 17 | new |
| 19 |  | Theobromine | 20 | new |
| 20 |  | Tartaric acid | 21 | 16 |
| 21 |  | Linalool | 22 | new |
| 22 |  | Caffeine | 24 | new |
| 23 |  | Quinic acid | 25 | new |
| 24 |  | Citric acid | 27 | 17 |
| 25 |  | Beta-Ionone | 29 | new |
| 26 |  | Nootkatone | 32 | new |
| 27 | In the lab | Acetonitrile | 2 | 12 |
| 28 |  | Oxalyl chloride | 3 | new |
| 29 |  | N,N-Dimethylformamide | 4 | new |
| 30 |  | Maleic anhydride | 7 | new |
| 31 |  | Ethyl acetate | 8 | new |
| 32 |  | Morpholine | 9 | 13 |
| 33 |  | Cyclohexene | 9 | 14 |
| 34 |  | Triethylamine | 12 | new |
| 35 |  | Acetic anhydride | 12 | new |
| 36 |  | Tromethamine | 16 | new |
| 37 |  | Dithiothreitol | 16 | new |
| 38 |  | Meldrum's acid | 16 | new |
| 39 |  | Diazabicycloundecene | 18 | new |
| 40 |  | Dicyclohexylcarbodiimide | 31 | new |
| 41 |  | EDTA | 52 | new |
| 42 | Building blocks of life | Glycine | 7 | 18 |
| 43 |  | Alanine | 8 | new |
| 44 |  | Serine | 12 | 19 |
| 45 |  | Cysteine | 12 | new |
| 46 |  | Thymine | 12 | new |
| 47 |  | Glutamic acid | 21 | 20 |
| 48 |  | Lysine | 21 | new |
| 49 |  | Biotin | 32 | 21 |
| 50 |  | Thymidine | 33 | new |
| 51 |  | Cystine | 34 | 22 |
| 52 |  | Pantothenic acid | 35 | 23 |
| 53 |  | Uridine | 36 | 24 |
| 54 |  | Carnosine | 37 | 25 |
| 55 |  | Tetraglycine | 43 | 26 |
| 56 |  | Glutathione | 52 | 27 |
| 57 | Medicine cabinet | Fluorouracil | 11 | 28 |
| 58 |  | Ethosuximide | 16 | new |
| 59 |  | Metformin | 17 | new |
| 60 |  | Penicillamine | 17 | new |
| 61 |  | Halomon | 21 | 29 |
| 62 |  | Acetylcysteine | 21 | new |
| 63 |  | Gabapentin | 24 | new |
| 64 |  | Pipobroman | 26 | 30 |
| 65 |  | Captopril | 29 | new |
| 66 |  | Idoxuridine | 32 | 31 |
| 67 |  | Ribavirin | 33 | new |
| 68 |  | Miglustat | 36 | new |
| 69 |  | Disulfiram | 39 | new |
| 70 |  | Streptozotocin | 42 | 32 |
| 71 |  | Oseltamivir | 55 | new |
| 72 | Sugars | Glycerol | 11 | 33 |
| 73 |  | Erythritol | 16 | new |
| 74 |  | Deoxyribose | 17 | new |
| 75 |  | Ribose | 19 | new |
| 76 |  | Xylitol | 21 | new |
| 77 |  | Glucose | 24 | 34 |
| 78 |  | Fructose | 24 | new |
| 79 |  | Glucuronic acid | 25 | new |
| 80 |  | Sorbitol | 29 | new |
| 81 |  | N-Acetylglucosamine | 33 | 35 |
| 82 |  | Sucralose | 45 | 36 |
| 83 |  | N-Acetylneuraminic acid | 51 | 37 |
| 84 |  | Sucrose | 57 | 38 |
| 85 |  | Picrocrocin | 57 | 39 |
| 86 |  | Lactose | 57 | new |
| 87 | Nature's signals | 1,4-Benzoquinone | 11 | 40 |
| 88 |  | Frontalin | 11 | new |
| 89 |  | Gamma-Aminobutyric acid | 12 | new |
| 90 |  | Geosmin | 23 | new |
| 91 |  | 9-Oxodecenoic acid | 30 | new |
| 92 |  | Jasmonic acid | 33 | new |
| 93 |  | Kainic acid | 33 | new |
| 94 |  | Civetone | 42 | new |
| 95 |  | Abscisic acid | 43 | 41 |
| 96 |  | Bombykol | 43 | new |
| 97 |  | Retinol | 51 | 42 |
| 98 |  | Domoic acid | 55 | 43 |
| 99 |  | Mugineic acid | 58 | 44 |
| 100 |  | Prostaglandin E2 | 67 | 45 |
| 101 |  | Anandamide | 69 | new |

Anandamide becomes the last Puzzle. Global Progress stores Puzzles by id, so every Player keeps their solved Puzzles and their Bonds.

Lactose has the formula of Sucrose, and Fructose has the formula of Glucose. Both are chosen anyway. They are well-known sugars and their layouts aren't look-alikes.

### The facts

Each fact was checked on 2026-12-05 against English Wikipedia. The Source names the page, with its section after a comma. A `;` is between two pages.

| Molecule | Fact | Source |
|---|---|---|
| Allyl isothiocyanate | Allyl isothiocyanate gives mustard and wasabi their sharp bite. These plants make it when they are crushed or chewed, as a defence. | Allyl isothiocyanate, lead and Biosynthesis |
| Oxalic acid | Oxalic acid is in many foods, such as rhubarb. People also use it to remove rust. | Oxalic acid, lead and Occurrence |
| 2-Acetyl-1-pyrroline | 2-Acetyl-1-pyrroline gives basmati rice and freshly baked bread their smell. Some people say it smells like buttered popcorn. | 2-Acetyl-1-pyrroline |
| Furaneol | Furaneol is also called strawberry furanone. It smells like strawberry when diluted and like caramel when strong. | Furaneol, Odor and occurrence |
| Sorbic acid | Sorbic acid keeps food from spoiling. It was first taken from the unripe berries of the rowan tree. Its name comes from Sorbus, the Latin name of that tree. | Sorbic acid |
| Isoamyl acetate | Isoamyl acetate smells like banana and pear. A honey bee's sting also releases it. The smell calls other bees to sting. | Isoamyl acetate, lead and Natural occurrence |
| Theobromine | Theobromine is the main alkaloid of cacao and tastes bitter. It is why chocolate can poison dogs, which break it down slowly. | Theobromine, lead and Animals |
| Linalool | Linalool smells sweet and flowery. It is found in lavender, coriander and basil. Soaps and perfumes use it. | Linalool, lead and Occurrence |
| Caffeine | Caffeine wakes you up. In plants such as coffee and tea it works as a pesticide against insects. | Caffeine, lead and Natural occurrence |
| Quinic acid | Quinic acid is found in coffee beans. It is also found in the bark of the cinchona tree. | Quinic acid, Occurrence and preparation |
| Beta-Ionone | Beta-ionone is a large part of the smell of roses, though roses hold little of it. It comes from the breakdown of carotenes. | Ionone |
| Nootkatone | Nootkatone is the most prized smell of grapefruit. It also keeps away ticks and mosquitoes. | Nootkatone, lead and Uses |
| Oxalyl chloride | Chemists use oxalyl chloride to turn alcohols into aldehydes and ketones. This is called the Swern oxidation. | Oxalyl chloride, Oxidation of alcohols |
| N,N-Dimethylformamide | N,N-Dimethylformamide is a common solvent in labs, known as DMF. Factories use it to make acrylic fibres. | Dimethylformamide, lead and Applications |
| Maleic anhydride | About half of all maleic anhydride goes into polyester resins. | Maleic anhydride, Plastics & resins |
| Ethyl acetate | Ethyl acetate smells like pear drops. It is used in nail polish remover and to take the caffeine out of coffee. | Ethyl acetate, lead and Uses |
| Triethylamine | Triethylamine is a base that chemists often use. It smells fishy, and it is part of the heavy smell of hawthorn flowers. | Triethylamine, lead and Natural occurrence |
| Acetic anhydride | Acetic anhydride smells strongly of vinegar. It is used to make aspirin. | Acetic anhydride, lead and Applications |
| Tromethamine | Tromethamine keeps the acidity of a solution steady. In labs it is called Tris. Some COVID-19 vaccines contain it. | Tris, lead and Uses |
| Dithiothreitol | Dithiothreitol breaks the bonds between two sulfur atoms in proteins. Labs use it to unfold proteins or to keep such bonds from forming. | Dithiothreitol, Applications |
| Meldrum's acid | Meldrum's acid is named after Andrew Meldrum, who first made it in 1908. He had its structure wrong. The right structure was reported only in 1948. | Meldrum's acid |
| Diazabicycloundecene | Diazabicycloundecene is a strong base that chemists use as a catalyst. They call it DBU. | 1,8-Diazabicyclo(5.4.0)undec-7-ene |
| Dicyclohexylcarbodiimide | Dicyclohexylcarbodiimide joins amino acids together when chemists build peptides. They call it DCC. | N,N'-Dicyclohexylcarbodiimide |
| EDTA | EDTA grips metal ions tightly. It keeps food from losing its colour, and a form of it treats lead poisoning. | Ethylenediaminetetraacetic acid, Food and Medicine |
| Alanine | Alanine is one of the amino acids of proteins. Only leucine is more common in them. | Alanine |
| Cysteine | Cysteine is an amino acid with sulfur. Much of the cysteine that is sold comes from feathers or hog hair. | Cysteine, lead and Industrial sources |
| Thymine | Thymine is one of the four bases of DNA, the T. In RNA, uracil takes its place. | Thymine |
| Lysine | Lysine is an amino acid that your body can't make. You have to get it from food. | Lysine |
| Thymidine | Thymidine is thymine joined to the sugar of DNA. Much of it once came from the sperm of herring. | Thymidine |
| Ethosuximide | Ethosuximide is a medicine against absence seizures. In such a seizure a person is briefly not aware of anything. | Ethosuximide; Absence seizure, lead |
| Metformin | Metformin is the main first medicine for type 2 diabetes. It came out of research on a plant called French lilac. | Metformin, lead and History |
| Penicillamine | Penicillamine treats Wilson's disease. It grips the copper that builds up in the body. The copper then leaves in the urine. | Penicillamine, Medical uses |
| Acetylcysteine | Acetylcysteine thins thick mucus. It is also the remedy for an overdose of paracetamol. | Acetylcysteine |
| Gabapentin | Gabapentin treats nerve pain and epilepsy. It was designed to look like GABA, a signal between nerve cells. Yet it doesn't act on the receptors of GABA. | Gabapentin, lead, Pharmacodynamics and History |
| Captopril | Captopril lowers blood pressure. It was modelled on part of the venom of a Brazilian pit viper. | Captopril, History |
| Ribavirin | Ribavirin is a medicine against viruses, such as those of hepatitis C and Lassa fever. | Ribavirin |
| Miglustat | Miglustat treats Gaucher disease. In this genetic disorder a fatty substance builds up in the body. | Miglustat; Gaucher's disease, lead |
| Disulfiram | Disulfiram makes drinking alcohol feel awful at once. Workers in rubber factories who touched it on the job found that they couldn't stand alcohol. | Disulfiram, lead and Chemistry |
| Oseltamivir | Oseltamivir treats the flu and is sold as Tamiflu. It was first made from shikimic acid. At that time only star anise gave this acid. | Oseltamivir, lead and History |
| Erythritol | Erythritol is a sweetener with almost no calories. Small amounts of it are in watermelons, pears and grapes. | Erythritol, lead and Occurrence |
| Deoxyribose | Deoxyribose is the sugar in DNA. It is ribose with one oxygen atom less. Here it is shown as a chain, but in DNA it forms a ring. | Deoxyribose |
| Ribose | Ribose is the sugar in RNA, where its ring has five atoms. Here it has six. Emil Fischer and Oscar Piloty made its mirror image in 1891, years before ribose was found in nature. | Ribose |
| Xylitol | Xylitol is a sweetener, also called birch sugar. It is dangerous for dogs. | Xylitol, lead and Dogs and other animals |
| Fructose | Fructose is the sugar of fruit and honey. It is about twice as sweet as glucose. | Fructose |
| Glucuronic acid | The body joins glucuronic acid to drugs and other substances, mostly in the liver. They then leave the body more easily. | Glucuronidation |
| Sorbitol | Sorbitol is a sweetener found in apples and berries. Most of it is made from potato starch. | Sorbitol |
| Lactose | Lactose is the sugar of milk. Many adults can't digest it well, as they make less of the enzyme lactase than babies do. | Lactose, lead and Metabolism |
| Frontalin | Frontalin is a pheromone of some bark beetles. Male Asian elephants release it too, when they are ready to mate. | Frontalin |
| Gamma-Aminobutyric acid | Gamma-aminobutyric acid is the main signal that calms down nerve cells in your brain. It is called GABA for short. | GABA |
| Geosmin | Geosmin is part of the smell of rain on dry earth. People can smell it in tiny amounts. | Geosmin |
| 9-Oxodecenoic acid | A queen honey bee makes 9-oxodecenoic acid. It is part of a mix of scents from the queen. This mix stops the workers from raising new queens. | Queen mandibular pheromone, Chemical composition and Workers |
| Jasmonic acid | Jasmonic acid is a plant hormone. When insects attack a plant, it sets off the plant's defences. | Jasmonic acid, Function |
| Kainic acid | Kainic acid comes from some seaweeds. It strongly excites nerve cells. | Kainic acid |
| Civetone | Civetone is the main smell of civet oil, from the African civet. Its musky smell becomes pleasant when it is much diluted. | Civetone |
| Bombykol | A female silkworm moth releases bombykol to attract males. In 1959 it became the first pheromone whose structure was found. | Bombykol |
| Anandamide | Anandamide is named after the Sanskrit word for joy. It acts on the same receptors in the body as cannabis does. | Anandamide |

### Code

`src/puzzle/puzzles.ts` gets the new entries, and Kitchen and fruit moves before In the lab. No interface changes.

If a long name such as Dicyclohexylcarbodiimide makes the page scroll sideways on a phone, `src/ui/style.css` lets the name wrap inside the word. The names and ids stay as in the table above.

## Steps

1. **Facts.** `[DONE]` ([review](review-step-1.md)) No rule ids. Write a fact for each of the 56 Puzzles. Check each against a source and name it in this plan, as plan 17 did.
2. **The Puzzles added.** Puzzle.01, Puzzle.11, Generate.06, Generate.07, Generate.08, List.02, List.03, Panel.01, Panel.06, Solution.04, Layout.01.
   - (a) Spec and tests. The tables of Puzzle.11, Kitchen and fruit first of the two, and the count in Puzzle.01. List.03's example has the headings in the new order. Every example named in Scope takes the new numbers. For example, Acetonitrile becomes Puzzle 27, Serine becomes 44 and the last Puzzle becomes 101, Anandamide. Tests:
     - `puzzles.test.ts` has the new order with the difficulties.
     - `candidates-script.test.ts` and the Generate.08 example take the new numbers. Kojic acid, with a difficulty of 16, then goes after Puzzle 58, Ethosuximide, in Medicine cabinet. The After of Malic acid is 17. 1,4-Benzoquinone is "already Puzzle 87" and Glycine "already Puzzle 42".
     - `phone.spec.ts` (Layout.01): on a phone, solve Dicyclohexylcarbodiimide and open its solution. The page doesn't scroll sideways.
     - Every unit and end-to-end test that uses a Puzzle by its number, its index, the count or a Collection's size or range changes. Search the tests for `PUZZLES[`, `openPuzzle(page, `, `toHaveLength(45)`, `toBe(39)`, "Puzzle " with a number, "of 45", "the 45" and "Fluorouracil". Check the comments in `phone.spec.ts` that call a Puzzle the widest or the one with the most Atoms.
   - (b) Implementation: the entries from `chosen-report.md` go into `puzzles.ts`, each with its fact, and Kitchen and fruit moves before In the lab. Run `candidates-script.test.ts`. Where a new layout changes a result there, fix the test or its Molecule. Check that the tests that run over every Puzzle stay within their timeouts. Remake the screenshots that change and look at each.

   Paused on 2026-12-05 after (a) `bd658ed` and (b) `aa91777`. `npm test`, the end-to-end tests and the screenshot tests passed. Left: the open findings on the facts (in this plan and in `puzzles.ts`), the review of this step, and step 3.

   This step stays whole. Adding one Collection at a time would renumber the same examples again and again.
3. **Finish.** No rule ids. Follow [Finish a plan](../../workflow/finish-a-plan.md): move leftovers to the backlog, check the decisions and have them reviewed. [Decision 0039](../../decisions.md#0039) says that In the lab holds three small Puzzles, so look at that cost. Then set `Status: Done (<date>)` in the plan and the table.

## Outcome of the review of the plan

[Review](review-plan.md). The fixes are in 40e062d.

1. Fixed. The Design says which three come back, and why.
2. Fixed. Step 2 names Generate.06 to Generate.08.
3. Fixed. Step 2 (a) names these changes.
4. Fixed. Step 2 (a) has a phone test, and Code says what happens if a name doesn't fit.
5. Fixed. Decision 0042 says what 32 against 52 shows.
6. Fixed. Decision 0042 names this cost.
7. Fixed.
8. Fixed.
9. Fixed.
10. Fixed.
11. Fixed. Step 2 (a) has the search terms.
12. Fixed. Step 3 follows Finish a plan.
13. Fixed.
