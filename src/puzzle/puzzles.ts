// The Puzzles, in their Collections (Puzzle.11). The Collections are in order,
// and the Puzzles are numbered from 1 through them. In Everyday molecules the
// Puzzles are in the order of what each one teaches, and a new one goes after
// those that teach what it needs. Each has a difficulty of at most 25, and
// `teaches` says what it teaches (Panel.06). In every other Collection they
// are in order of difficulty, easiest first, and a new one goes after those of
// its Collection with the same difficulty (Puzzle.01, decisions 0021 and 0039).
// Atoms are [Element, row, column, hydrogens] or [Element, row, column,
// hydrogens, halogens], in reading order, each with the hydrogens and halogens
// bonded to it from the start; the solution lists [atom, atom, Bond order].
// Layouts come from scripts/candidates.ts or scripts/generate.ts; tests check
// each has exactly this one solution.
import type { Collection, Puzzle } from "./api.ts";

export const COLLECTIONS: Collection[] = [
  {
    name: "Everyday molecules",
    puzzles: [
      {
        id: "ethanol", name: "Ethanol", formula: "C2H6O",
        fact: "Ethanol is the alcohol in drinks such as beer and wine. Yeast makes it from sugar.",
        teaches: "single bonds",
        rows: 3, cols: 1,
        atoms: [["C",0,0,3],["C",1,0,2],["O",2,0,1]],
        solution: [[0,1,1],[1,2,1]],
      },
      {
        id: "ethylene", name: "Ethylene", formula: "C2H4",
        fact: "Ripe fruit gives off ethylene. This gas makes other fruit nearby ripen faster.",
        teaches: "a double bond",
        rows: 2, cols: 1,
        atoms: [["C",0,0,2],["C",1,0,2]],
        solution: [[0,1,2]],
      },
      {
        id: "nitrogen", name: "Nitrogen", formula: "N2",
        fact: "About 78% of the air is nitrogen. Its triple bond is so strong that most living things can't use it.",
        teaches: "a triple bond",
        rows: 2, cols: 1,
        atoms: [["N",0,0,0],["N",1,0,0]],
        solution: [[0,1,3]],
      },
      {
        id: "carbon-dioxide", name: "Carbon dioxide", formula: "CO2",
        fact: "Carbon dioxide makes the bubbles in fizzy drinks. You breathe out about 1 kg of it a day.",
        teaches: "two double bonds on one atom",
        rows: 1, cols: 3,
        atoms: [["O",0,0,0],["C",0,1,0],["O",0,2,0]],
        solution: [[0,1,2],[1,2,2]],
      },
      {
        id: "acetic-acid", name: "Acetic acid", formula: "C2H4O2",
        fact: "Vinegar is acetic acid in water, about 4 to 8% of it.",
        teaches: "where the double bond goes",
        rows: 3, cols: 2,
        atoms: [["O",0,1,0],["C",1,0,3],["C",1,1,0],["O",2,1,1]],
        solution: [[0,2,2],[1,2,1],[2,3,1]],
      },
      {
        id: "lactic-acid", name: "Lactic acid", formula: "C3H6O3",
        fact: "Bacteria make lactic acid from the sugar in milk. It makes yoghurt sour.",
        teaches: "a slot that stays empty",
        rows: 2, cols: 4,
        atoms: [["C",0,0,3],["C",0,1,1],["O",0,2,1],["O",1,0,1],["C",1,1,0],["O",1,3,0]],
        solution: [[0,1,1],[1,2,1],[1,4,1],[3,4,1],[4,5,2]],
      },
      {
        id: "menthol", name: "Menthol", formula: "C10H20O",
        fact: "Menthol gives mint its cool feel. It sets off the same nerves that sense cold.",
        teaches: "a ring",
        rows: 5, cols: 3,
        atoms: [["O",0,0,1],["C",0,2,3],["C",1,0,1],["C",1,1,1],["C",1,2,1],["C",2,0,2],["C",2,1,2],["C",3,0,1],["C",3,1,2],["C",3,2,3],["C",4,0,3]],
        solution: [[0,2,1],[1,4,1],[2,3,1],[2,5,1],[3,4,1],[3,6,1],[4,9,1],[5,7,1],[6,8,1],[7,8,1],[7,10,1]],
      },
      {
        id: "limonene", name: "Limonene", formula: "C10H16",
        fact: "Limonene is part of the smell of orange and lemon peel.",
        teaches: "a ring with a double bond",
        rows: 3, cols: 5,
        atoms: [["C",0,0,3],["C",0,3,0],["C",0,4,2],["C",1,1,1],["C",1,2,2],["C",1,3,1],["C",2,0,3],["C",2,1,0],["C",2,2,2],["C",2,3,2]],
        solution: [[0,1,1],[1,2,2],[1,5,1],[3,4,1],[3,7,2],[4,5,1],[5,9,1],[6,7,1],[7,8,1],[8,9,1]],
      },
      {
        id: "ascorbic-acid", name: "Ascorbic acid", formula: "C6H8O6",
        fact: "Ascorbic acid is vitamin C. Sailors on long voyages without fresh fruit got scurvy from too little of it.",
        teaches: "double bonds in a ring and on it",
        rows: 6, cols: 4,
        atoms: [["C",0,0,2],["C",0,2,1],["O",0,3,1],["O",1,0,1],["O",1,1,0],["C",1,2,1],["C",2,2,0],["O",2,3,1],["O",5,0,0],["C",5,1,0],["C",5,2,0],["O",5,3,1]],
        solution: [[0,1,1],[0,3,1],[1,2,1],[1,5,1],[4,5,1],[4,9,1],[5,6,1],[6,7,1],[6,10,2],[8,9,2],[9,10,1],[10,11,1]],
      },
      {
        id: "trichloroisocyanuric-acid", name: "Trichloroisocyanuric acid", formula: "C3Cl3N3O3",
        fact: "The white tablets that keep swimming pools clean. In water they slowly give off the same germ killer as bleach.",
        teaches: "halogens on the atoms",
        rows: 4, cols: 3,
        atoms: [["O",0,1,0],["N",1,0,0,["Cl"]],["C",1,1,0],["N",1,2,0,["Cl"]],["C",2,0,0],["N",2,1,0,["Cl"]],["C",2,2,0],["O",3,0,0],["O",3,2,0]],
        solution: [[0,2,2],[1,2,1],[1,4,1],[2,3,1],[3,6,1],[4,5,1],[4,7,2],[5,6,1],[6,8,2]],
      },
      {
        id: "diallyl-disulfide", name: "Diallyl disulfide", formula: "C6H10S2",
        fact: "Diallyl disulfide is part of the smell of garlic. Crushing garlic makes allicin, which breaks down into it.",
        teaches: "sulfur",
        rows: 3, cols: 3,
        atoms: [["C",0,0,2],["C",0,1,1],["C",1,0,2],["C",1,1,2],["S",1,2,0],["C",2,0,1],["C",2,1,2],["S",2,2,0]],
        solution: [[0,1,2],[1,3,1],[2,5,2],[3,4,1],[4,7,1],[5,6,1],[6,7,1]],
      },
    ],
  },
  {
    name: "In the lab",
    puzzles: [
      {
        id: "acetonitrile", name: "Acetonitrile", formula: "C2H3N",
        fact: "Acetonitrile has been found around young stars and in comets; on Earth it is a common solvent in labs.",
        rows: 3, cols: 1,
        atoms: [["C",0,0,3],["C",1,0,0],["N",2,0,0]],
        solution: [[0,1,1],[1,2,3]],
      },
      {
        id: "morpholine", name: "Morpholine", formula: "C4H9NO",
        fact: "A little morpholine in the water of power-station boilers keeps their steam pipes from rusting.",
        rows: 3, cols: 2,
        atoms: [["N",0,0,1],["C",0,1,2],["C",1,0,2],["C",1,1,2],["C",2,0,2],["O",2,1,0]],
        solution: [[0,1,1],[0,2,1],[1,3,1],[2,4,1],[3,5,1],[4,5,1]],
      },
      {
        id: "cyclohexene", name: "Cyclohexene", formula: "C6H10",
        fact: "Shaken with orange bromine water, cyclohexene turns it colourless: the classic test for a carbon–carbon double bond.",
        rows: 3, cols: 2,
        atoms: [["C",0,0,2],["C",0,1,2],["C",1,0,2],["C",1,1,2],["C",2,0,1],["C",2,1,1]],
        solution: [[0,1,1],[0,2,1],[1,3,1],[2,4,1],[3,5,1],[4,5,2]],
      },
    ],
  },
  {
    name: "Kitchen and fruit",
    puzzles: [
      {
        id: "malic-acid", name: "Malic acid", formula: "C4H6O5",
        fact: "Malic acid makes green apples sour; its name comes from malum, Latin for apple.",
        rows: 3, cols: 4,
        atoms: [["O",0,1,0],["C",0,2,0],["O",0,3,1],["O",1,1,1],["C",1,2,2],["O",2,0,0],["C",2,1,0],["C",2,2,1],["O",2,3,1]],
        solution: [[0,1,2],[1,2,1],[1,4,1],[3,6,1],[4,7,1],[5,6,2],[6,7,1],[7,8,1]],
      },
      {
        id: "tartaric-acid", name: "Tartaric acid", formula: "C4H6O6",
        fact: "Tartaric acid comes from grapes. In 1848 Louis Pasteur sorted crystals of one of its salts by hand, and found that molecules can be left- or right-handed.",
        rows: 3, cols: 4,
        atoms: [["O",0,1,1],["O",0,2,1],["O",0,3,1],["C",1,1,1],["C",1,2,1],["C",1,3,0],["O",2,0,0],["C",2,1,0],["O",2,2,1],["O",2,3,0]],
        solution: [[0,3,1],[1,4,1],[2,5,1],[3,4,1],[3,7,1],[4,5,1],[5,9,2],[6,7,2],[7,8,1]],
      },
      {
        id: "citric-acid", name: "Citric acid", formula: "C6H8O7",
        fact: "Citric acid makes lemons sour, and is at the heart of the cycle in which your cells burn food for energy.",
        rows: 6, cols: 3,
        atoms: [["O",0,0,0],["O",0,1,1],["C",1,1,0],["O",1,2,0],["C",2,1,2],["C",3,0,0],["C",3,1,0],["O",3,2,1],["O",4,0,1],["C",4,1,2],["O",5,0,0],["C",5,1,0],["O",5,2,1]],
        solution: [[0,5,2],[1,2,1],[2,3,2],[2,4,1],[4,6,1],[5,6,1],[5,8,1],[6,7,1],[6,9,1],[9,11,1],[10,11,2],[11,12,1]],
      },
    ],
  },
  {
    name: "Building blocks of life",
    puzzles: [
      {
        id: "glycine", name: "Glycine", formula: "C2H5NO2",
        fact: "Glycine is the simplest amino acid, one of the building blocks of proteins. Traces have even been found in samples from comets.",
        rows: 3, cols: 2,
        atoms: [["O",0,0,1],["N",0,1,2],["C",1,0,0],["C",1,1,2],["O",2,0,0]],
        solution: [[0,2,1],[1,3,1],[2,3,1],[2,4,2]],
      },
      {
        id: "serine", name: "Serine", formula: "C3H7NO3",
        fact: "Serine is the amino acid at the heart of many enzymes that cut up proteins, such as trypsin in your gut.",
        rows: 4, cols: 2,
        atoms: [["N",0,0,2],["O",0,1,1],["C",1,0,1],["C",1,1,2],["C",2,0,0],["O",2,1,1],["O",3,0,0]],
        solution: [[0,2,1],[1,3,1],[2,3,1],[2,4,1],[4,5,1],[4,6,2]],
      },
      {
        id: "glutamic-acid", name: "Glutamic acid", formula: "C5H9NO4",
        fact: "Glutamic acid gives food its savoury umami taste; its sodium salt is MSG.",
        rows: 4, cols: 3,
        atoms: [["N",0,0,2],["O",0,1,1],["C",1,0,1],["C",1,1,0],["O",1,2,0],["C",2,0,2],["C",2,1,2],["O",3,0,1],["C",3,1,0],["O",3,2,0]],
        solution: [[0,2,1],[1,3,1],[2,3,1],[2,5,1],[3,4,2],[5,6,1],[6,8,1],[7,8,1],[8,9,2]],
      },
      {
        id: "biotin", name: "Biotin", formula: "C10H16N2O3S",
        fact: "Biotin is vitamin B7, which your cells need to build and break down fats; the avidin in raw egg white binds it so tightly that a diet of raw eggs can cause a shortage.",
        rows: 5, cols: 5,
        atoms: [["C",0,0,2],["S",0,1,0],["C",0,2,1],["C",0,4,2],["C",1,0,1],["C",1,2,1],["N",1,3,1],["C",1,4,2],["N",2,0,1],["C",2,3,0],["O",3,2,0],["O",3,3,0],["O",4,1,1],["C",4,2,0],["C",4,3,2],["C",4,4,2]],
        solution: [[0,1,1],[0,4,1],[1,2,1],[2,3,1],[2,5,1],[3,7,1],[4,5,1],[4,8,1],[5,6,1],[6,9,1],[7,15,1],[8,9,1],[9,11,2],[10,13,2],[12,13,1],[13,14,1],[14,15,1]],
      },
      {
        id: "cystine", name: "Cystine", formula: "C6H12N2O4S2",
        fact: "Two cysteines joined by a sulfur–sulfur bond. Such bridges hold hair together, and a perm breaks them and makes them again in a new shape.",
        rows: 4, cols: 4,
        atoms: [["C",0,0,2],["C",0,1,1],["C",0,2,0],["O",0,3,0],["S",1,0,0],["N",1,1,2],["O",1,2,1],["O",1,3,0],["N",2,1,2],["C",2,2,1],["C",2,3,0],["S",3,0,0],["C",3,2,2],["O",3,3,1]],
        solution: [[0,1,1],[0,4,1],[1,2,1],[1,5,1],[2,3,2],[2,6,1],[4,11,1],[7,10,2],[8,9,1],[9,10,1],[9,12,1],[10,13,1],[11,12,1]],
      },
      {
        id: "pantothenic-acid", name: "Pantothenic acid", formula: "C9H17NO5",
        fact: "Pantothenic acid is vitamin B5; its name comes from the Greek for 'from everywhere', as nearly every food has some, and your cells build coenzyme A from it.",
        rows: 5, cols: 4,
        atoms: [["O",0,2,0],["O",1,0,1],["C",1,1,1],["C",1,2,0],["N",1,3,1],["C",2,0,2],["C",2,1,0],["C",2,2,3],["C",2,3,2],["C",3,1,3],["O",3,2,0],["O",4,0,1],["O",4,1,1],["C",4,2,0],["C",4,3,2]],
        solution: [[0,3,2],[1,2,1],[2,3,1],[2,6,1],[3,4,1],[4,8,1],[5,6,1],[5,11,1],[6,7,1],[6,9,1],[8,14,1],[10,13,2],[12,13,1],[13,14,1]],
      },
      {
        id: "uridine", name: "Uridine", formula: "C9H12N2O6",
        fact: "The base uracil on the sugar ribose; with a phosphate added, it is one of the four building blocks of RNA. In DNA, thymine takes uracil's place.",
        rows: 5, cols: 5,
        atoms: [["C",0,0,2],["O",0,1,1],["O",0,2,0],["C",0,3,0],["N",0,4,1],["C",1,0,1],["O",1,2,0],["C",1,3,1],["C",2,3,1],["C",3,0,1],["C",3,1,1],["C",3,2,1],["N",3,3,0],["C",3,4,0],["O",4,0,1],["O",4,1,1],["O",4,4,0]],
        solution: [[0,1,1],[0,5,1],[2,3,2],[3,4,1],[3,7,1],[4,13,1],[5,6,1],[5,9,1],[6,11,1],[7,8,2],[8,12,1],[9,10,1],[9,14,1],[10,11,1],[10,15,1],[11,12,1],[12,13,1],[13,16,2]],
      },
      {
        id: "carnosine", name: "Carnosine", formula: "C9H14N4O3",
        fact: "β-Alanine and histidine joined together. Muscles are full of it, and during a sprint it soaks up the acid that builds up in them.",
        rows: 4, cols: 5,
        atoms: [["C",0,0,1],["N",0,1,1],["O",0,2,0],["C",0,3,0],["C",0,4,2],["C",1,1,1],["N",1,3,1],["C",1,4,2],["N",2,0,0],["C",2,1,0],["C",2,2,2],["C",2,3,1],["N",2,4,2],["O",3,2,1],["C",3,3,0],["O",3,4,0]],
        solution: [[0,1,1],[0,8,2],[1,5,1],[2,3,2],[3,4,1],[3,6,1],[4,7,1],[5,9,2],[6,11,1],[7,12,1],[8,9,1],[9,10,1],[10,11,1],[11,14,1],[13,14,1],[14,15,2]],
      },
      {
        id: "tetraglycine", name: "Tetraglycine", formula: "C8H14N4O5",
        fact: "Four glycines in a chain, linked by the same C═O–NH bond that ties the amino acids of every protein together.",
        rows: 5, cols: 4,
        atoms: [["N",0,0,2],["C",0,1,2],["C",0,2,0],["O",0,3,0],["C",1,1,2],["N",1,2,1],["O",1,3,0],["O",2,0,0],["C",2,1,0],["C",2,2,2],["C",2,3,0],["N",3,1,1],["N",3,2,1],["O",3,3,1],["C",4,1,2],["C",4,2,0],["O",4,3,0]],
        solution: [[0,1,1],[1,2,1],[2,3,2],[2,5,1],[4,5,1],[4,8,1],[6,10,2],[7,8,2],[8,11,1],[9,10,1],[9,12,1],[10,13,1],[11,14,1],[12,15,1],[14,15,1],[15,16,2]],
      },
      {
        id: "glutathione", name: "Glutathione", formula: "C10H17N3O6S",
        fact: "Glutathione is made of glutamic acid, cysteine and glycine, and it is the main antioxidant inside your cells: its SH gives up its hydrogen to neutralise reactive oxygen.",
        rows: 5, cols: 5,
        atoms: [["C",0,0,2],["C",0,1,2],["C",0,2,1],["C",0,3,0],["O",0,4,0],["N",1,2,2],["O",1,3,1],["C",2,0,0],["N",2,1,1],["C",2,3,1],["C",2,4,2],["O",3,0,0],["C",3,1,2],["N",3,2,1],["C",3,3,0],["S",3,4,1],["O",4,0,0],["C",4,1,0],["O",4,2,1],["O",4,3,0]],
        solution: [[0,1,1],[0,7,1],[1,2,1],[2,3,1],[2,5,1],[3,4,2],[3,6,1],[7,8,1],[7,11,2],[8,9,1],[9,10,1],[9,14,1],[10,15,1],[12,13,1],[12,17,1],[13,14,1],[14,19,2],[16,17,2],[17,18,1]],
      },
    ],
  },
  {
    name: "Medicine cabinet",
    puzzles: [
      {
        id: "fluorouracil", name: "Fluorouracil", formula: "C4H3FN2O2",
        fact: "A cancer drug. Cells take it for uracil, a base of RNA. Its fluorine then blocks the making of thymine for DNA, so the cells can't divide.",
        rows: 3, cols: 4,
        atoms: [["C",0,0,1],["N",0,1,1],["C",0,2,0],["O",0,3,0],["C",1,0,0,["F"]],["C",1,1,0],["N",1,2,1],["O",2,1,0]],
        solution: [[0,1,1],[0,4,2],[1,2,1],[2,3,2],[2,6,1],[4,5,1],[5,6,1],[5,7,2]],
      },
      {
        id: "halomon", name: "Halomon", formula: "C10H15Br2Cl3",
        fact: "A red seaweed makes it. In tests on 60 lines of human tumour cells, it hit brain, kidney and colon cells hardest. No known drug had that pattern.",
        rows: 4, cols: 3,
        atoms: [["C",0,0,3],["C",0,1,0,["Cl"]],["C",0,2,3],["C",1,0,2],["C",1,1,1,["Br"]],["C",1,2,2],["C",2,0,0,["Cl"]],["C",2,1,0,["Cl"]],["C",2,2,2],["C",3,1,2,["Br"]]],
        solution: [[0,1,1],[1,2,1],[1,4,1],[3,6,2],[4,5,1],[5,8,1],[6,7,1],[7,8,1],[7,9,1]],
      },
      {
        id: "pipobroman", name: "Pipobroman", formula: "C10H16Br2N2O2",
        fact: "An old drug for blood diseases in which the bone marrow makes too many blood cells.",
        rows: 6, cols: 4,
        atoms: [["O",0,1,0],["C",0,2,0],["C",0,3,2],["C",1,0,2],["N",1,2,0],["C",1,3,2,["Br"]],["C",2,1,2],["C",2,2,2],["C",3,0,2],["N",3,1,0],["C",3,2,2,["Br"]],["C",4,1,0],["C",4,2,2],["O",5,1,0]],
        solution: [[0,1,2],[1,2,1],[1,4,1],[2,5,1],[3,4,1],[3,8,1],[4,7,1],[6,7,1],[6,9,1],[8,9,1],[9,11,1],[10,12,1],[11,12,1],[11,13,2]],
      },
      {
        id: "idoxuridine", name: "Idoxuridine", formula: "C9H11IN2O5",
        fact: "In 1962 it became the first drug shown to work against a virus, as eye drops against herpes. Its iodine sits where thymine has a methyl group, so the virus builds it into its DNA. That DNA then doesn't work.",
        rows: 6, cols: 4,
        atoms: [["C",0,0,1],["C",0,2,0,["I"]],["O",1,1,0],["C",1,2,0],["N",1,3,1],["N",2,0,0],["C",2,3,0],["C",3,0,1],["C",3,1,2],["O",3,3,0],["C",4,1,1],["O",4,2,1],["O",5,0,0],["C",5,1,1],["C",5,2,2],["O",5,3,1]],
        solution: [[0,1,2],[0,5,1],[1,3,1],[2,3,2],[3,4,1],[4,6,1],[5,6,1],[5,7,1],[6,9,2],[7,8,1],[7,12,1],[8,10,1],[10,11,1],[10,13,1],[12,13,1],[13,14,1],[14,15,1]],
      },
      {
        id: "streptozotocin", name: "Streptozotocin", formula: "C8H15N3O7",
        fact: "A soil bacterium makes this sugar. The insulin-making cells of the pancreas take it in as if it were glucose, and it destroys them, so it is used against tumours of those cells.",
        rows: 6, cols: 5,
        atoms: [["O",0,0,1],["C",0,1,1],["O",0,2,0],["C",0,3,1],["C",0,4,2],["C",1,1,1],["C",1,2,1],["C",1,3,1],["O",2,2,1],["O",2,3,1],["O",2,4,1],["N",4,1,1],["C",4,2,3],["O",5,0,0],["C",5,1,0],["N",5,2,0],["N",5,3,0],["O",5,4,0]],
        solution: [[0,1,1],[1,2,1],[1,5,1],[2,3,1],[3,4,1],[3,7,1],[4,10,1],[5,6,1],[5,11,1],[6,7,1],[6,8,1],[7,9,1],[11,14,1],[12,15,1],[13,14,2],[14,15,1],[15,16,1],[16,17,2]],
      },
    ],
  },
  {
    name: "Sugars",
    puzzles: [
      {
        id: "glycerol", name: "Glycerol", formula: "C3H8O3",
        fact: "Glycerol is the backbone of fats and oils; it keeps soaps, creams and toothpaste moist.",
        rows: 3, cols: 2,
        atoms: [["O",0,0,1],["C",0,1,2],["C",1,0,2],["C",1,1,1],["O",2,0,1],["O",2,1,1]],
        solution: [[0,1,1],[1,3,1],[2,3,1],[2,4,1],[3,5,1]],
      },
      {
        id: "glucose", name: "Glucose", formula: "C6H12O6",
        fact: "Glucose is the sugar your cells run on; in water most of it curls up into this ring of five carbons and an oxygen.",
        rows: 3, cols: 5,
        atoms: [["O",0,0,1],["C",0,1,1],["C",0,2,1],["O",0,3,1],["O",1,0,1],["C",1,1,1],["C",1,2,1],["O",1,3,1],["O",2,1,0],["C",2,2,1],["C",2,3,2],["O",2,4,1]],
        solution: [[0,1,1],[1,2,1],[1,5,1],[2,3,1],[2,6,1],[4,5,1],[5,8,1],[6,7,1],[6,9,1],[8,9,1],[9,10,1],[10,11,1]],
      },
      {
        id: "n-acetylglucosamine", name: "N-Acetylglucosamine", formula: "C8H15NO6",
        fact: "N-Acetylglucosamine is a glucose with an acetyl-amine in place of one OH; strung together, it makes chitin, the armour of insects and crabs and the walls of fungi.",
        rows: 5, cols: 5,
        atoms: [["O",0,4,0],["O",1,0,1],["O",1,1,1],["C",1,3,3],["C",1,4,0],["C",2,0,1],["C",2,1,1],["C",2,3,1],["N",2,4,1],["C",3,0,1],["O",3,1,0],["C",3,3,1],["O",3,4,1],["C",4,0,2],["O",4,3,1]],
        solution: [[0,4,2],[1,5,1],[2,6,1],[3,4,1],[4,8,1],[5,6,1],[5,9,1],[6,7,1],[7,8,1],[7,11,1],[9,10,1],[9,13,1],[10,11,1],[11,12,1],[13,14,1]],
      },
      {
        id: "sucralose", name: "Sucralose", formula: "C12H19Cl3O8",
        fact: "A sweetener about 600 times as sweet as sugar. It is sucrose with three chlorines in place of three OH groups, and most of it passes through the body unchanged.",
        rows: 6, cols: 5,
        atoms: [["O",0,0,1],["C",0,1,1],["C",0,4,1,["Cl"]],["C",1,1,1],["C",1,2,1],["O",1,3,0],["C",1,4,1],["O",2,1,1],["O",2,2,0],["C",2,4,2],["O",3,1,0],["C",3,2,0],["C",3,3,2,["Cl"]],["O",3,4,1],["C",4,2,1],["O",4,3,1],["C",5,0,2,["Cl"]],["C",5,1,1],["C",5,2,1],["O",5,3,1]],
        solution: [[0,1,1],[1,2,1],[1,3,1],[2,6,1],[3,4,1],[3,7,1],[4,5,1],[4,8,1],[5,6,1],[6,9,1],[8,11,1],[9,13,1],[10,11,1],[10,17,1],[11,12,1],[11,14,1],[14,15,1],[14,18,1],[16,17,1],[17,18,1],[18,19,1]],
      },
      {
        id: "n-acetylneuraminic-acid", name: "N-Acetylneuraminic acid", formula: "C11H19NO9",
        fact: "The sugar at the tips of the sugar chains on your cells; flu viruses cut it with an enzyme to get free, and oseltamivir (Tamiflu) blocks that enzyme.",
        rows: 6, cols: 5,
        atoms: [["O",0,3,1],["O",0,4,1],["O",1,0,1],["C",1,1,1],["C",1,2,2],["C",1,3,0],["C",1,4,0],["O",2,3,0],["N",3,0,1],["C",3,1,1],["C",3,3,1],["O",3,4,0],["C",4,0,0],["C",4,1,3],["O",4,2,1],["C",4,3,1],["O",4,4,1],["O",5,0,0],["C",5,2,2],["C",5,3,1],["O",5,4,1]],
        solution: [[0,5,1],[1,6,1],[2,3,1],[3,4,1],[3,9,1],[4,5,1],[5,6,1],[5,7,1],[6,11,2],[7,10,1],[8,9,1],[8,12,1],[9,10,1],[10,15,1],[12,13,1],[12,17,2],[14,18,1],[15,16,1],[15,19,1],[18,19,1],[19,20,1]],
      },
      {
        id: "sucrose", name: "Sucrose", formula: "C12H22O11",
        fact: "Table sugar: a glucose and a fructose joined by an oxygen. It comes from sugar cane and sugar beet.",
        rows: 6, cols: 5,
        atoms: [["O",0,0,1],["O",0,1,1],["C",0,2,2],["O",0,3,1],["C",1,0,1],["C",1,1,1],["C",1,2,0],["O",1,3,0],["C",2,0,1],["O",2,2,0],["O",2,4,1],["C",3,0,2],["O",3,1,1],["O",3,2,0],["C",3,3,1],["C",3,4,1],["C",4,1,2],["C",4,2,1],["C",4,3,1],["C",4,4,1],["O",5,1,1],["O",5,3,1],["O",5,4,1]],
        solution: [[0,4,1],[1,5,1],[2,3,1],[2,6,1],[4,5,1],[4,8,1],[5,6,1],[6,7,1],[6,9,1],[7,14,1],[8,9,1],[8,11,1],[10,15,1],[11,12,1],[13,14,1],[13,17,1],[14,15,1],[15,19,1],[16,17,1],[16,20,1],[17,18,1],[18,19,1],[18,21,1],[19,22,1]],
      },
      {
        id: "picrocrocin", name: "Picrocrocin", formula: "C16H26O7",
        fact: "It gives saffron its bitter taste; as saffron dries, it breaks down into safranal, which gives saffron its smell.",
        rows: 6, cols: 5,
        atoms: [["C",0,0,3],["O",0,1,0],["C",0,2,1],["C",0,3,3],["C",1,0,0],["C",1,2,0],["C",1,3,0],["C",1,4,3],["C",2,0,2],["C",2,1,1],["C",2,3,2],["O",3,1,0],["C",3,2,1],["C",3,3,1],["O",3,4,1],["O",4,2,0],["C",4,3,1],["O",4,4,1],["O",5,0,1],["C",5,1,2],["C",5,2,1],["C",5,3,1],["O",5,4,1]],
        solution: [[0,4,1],[1,2,2],[2,5,1],[3,6,1],[4,5,2],[4,8,1],[5,6,1],[6,7,1],[6,10,1],[8,9,1],[9,10,1],[9,11,1],[11,12,1],[12,13,1],[12,15,1],[13,14,1],[13,16,1],[15,20,1],[16,17,1],[16,21,1],[18,19,1],[19,20,1],[20,21,1],[21,22,1]],
      },
    ],
  },
  {
    name: "Nature's signals",
    puzzles: [
      {
        id: "1-4-benzoquinone", name: "1,4-Benzoquinone", formula: "C6H4O2",
        fact: "Bombardier beetles spray a boiling mix of benzoquinones at their attackers.",
        rows: 3, cols: 4,
        atoms: [["C",0,1,1],["C",0,2,1],["O",1,0,0],["C",1,1,0],["C",1,2,0],["O",1,3,0],["C",2,1,1],["C",2,2,1]],
        solution: [[0,1,2],[0,3,1],[1,4,1],[2,3,2],[3,6,1],[4,5,2],[4,7,1],[6,7,2]],
      },
      {
        id: "abscisic-acid", name: "Abscisic acid", formula: "C15H20O4",
        fact: "A plant hormone: in a drought it closes the pores of the leaves to save water, and it keeps seeds from sprouting too early.",
        rows: 6, cols: 5,
        atoms: [["C",0,0,1],["C",0,1,0],["C",0,4,1],["C",1,1,3],["C",1,2,3],["O",1,3,1],["C",2,1,3],["C",2,2,0],["C",2,3,0],["C",2,4,1],["C",3,0,0],["O",3,1,0],["C",3,3,0],["C",3,4,3],["O",4,0,1],["C",4,3,1],["C",5,2,2],["C",5,3,0],["O",5,4,0]],
        solution: [[0,1,2],[0,10,1],[1,2,1],[1,3,1],[2,9,2],[4,7,1],[5,8,1],[6,7,1],[7,8,1],[7,16,1],[8,9,1],[8,12,1],[10,11,2],[10,14,1],[12,13,1],[12,15,2],[15,17,1],[16,17,1],[17,18,2]],
      },
      {
        id: "retinol", name: "Retinol", formula: "C20H30O",
        fact: "Retinol is vitamin A. Your eyes turn it into retinal, which changes shape when light hits it: the first step of seeing.",
        rows: 6, cols: 5,
        atoms: [["C",0,0,1],["C",0,1,1],["C",0,2,1],["C",0,3,0],["C",0,4,1],["C",1,0,0],["C",1,1,1],["C",1,3,3],["C",1,4,2],["C",2,1,1],["C",2,2,3],["C",3,1,0],["C",3,2,0],["C",3,3,2],["O",3,4,1],["C",4,0,3],["C",4,2,3],["C",5,0,3],["C",5,1,0],["C",5,2,2],["C",5,3,2]],
        solution: [[0,1,1],[0,5,2],[1,2,2],[2,3,1],[3,4,2],[3,7,1],[4,8,1],[5,6,1],[5,15,1],[6,9,2],[8,14,1],[9,11,1],[10,12,1],[11,12,1],[11,18,2],[12,13,1],[12,16,1],[13,20,1],[17,18,1],[18,19,1],[19,20,1]],
      },
      {
        id: "domoic-acid", name: "Domoic acid", formula: "C15H21NO6",
        fact: "Made by algae, it builds up in shellfish. In 1987 mussels with it poisoned over a hundred people in Canada, and some never got their memory back.",
        rows: 6, cols: 5,
        atoms: [["O",0,2,0],["C",0,3,0],["O",0,4,1],["C",1,0,2],["N",1,1,1],["C",1,3,1],["C",2,0,1],["C",2,3,1],["C",2,4,2],["C",3,0,0],["C",3,1,3],["O",3,2,0],["C",4,0,1],["O",4,1,1],["C",4,2,0],["O",4,3,1],["C",4,4,0],["C",5,0,1],["C",5,1,1],["C",5,2,1],["C",5,3,3],["O",5,4,0]],
        solution: [[0,1,2],[1,2,1],[1,5,1],[3,4,1],[3,6,1],[4,5,1],[5,7,1],[6,7,1],[6,9,1],[7,8,1],[8,16,1],[9,10,1],[9,12,2],[11,14,2],[12,17,1],[13,14,1],[14,19,1],[15,16,1],[16,21,2],[17,18,2],[18,19,1],[19,20,1]],
      },
      {
        id: "mugineic-acid", name: "Mugineic acid", formula: "C12H20N2O8",
        fact: "Barley sends it out from its roots to grab iron in the soil, and takes it back in with the iron held inside.",
        rows: 6, cols: 5,
        atoms: [["O",0,0,0],["C",0,1,0],["C",0,3,1],["C",0,4,2],["O",1,0,1],["O",1,1,1],["O",1,3,1],["C",1,4,2],["C",2,0,0],["O",2,1,0],["O",2,3,1],["N",2,4,1],["C",3,1,2],["C",3,3,1],["C",3,4,1],["C",4,0,1],["N",4,1,0],["O",4,3,1],["C",4,4,0],["C",5,0,2],["C",5,1,2],["O",5,4,0]],
        solution: [[0,1,2],[1,2,1],[1,5,1],[2,3,1],[2,6,1],[3,7,1],[4,8,1],[7,11,1],[8,9,2],[8,15,1],[10,13,1],[11,14,1],[12,13,1],[12,16,1],[13,14,1],[14,18,1],[15,16,1],[15,19,1],[16,20,1],[17,18,1],[18,21,2],[19,20,1]],
      },
      {
        id: "prostaglandin-e2", name: "Prostaglandin E2", formula: "C20H32O5",
        fact: "A signal your body makes at an injury, where it brings pain and swelling, and in an infection, where it raises a fever; aspirin and ibuprofen block the enzyme that starts making it.",
        rows: 6, cols: 5,
        atoms: [["C",0,2,1],["C",0,3,1],["O",0,4,1],["C",1,0,2],["C",1,1,2],["C",1,2,1],["C",1,3,1],["C",1,4,1],["C",2,0,2],["C",2,1,2],["O",2,2,1],["C",2,4,2],["O",3,0,0],["C",3,1,3],["C",3,2,2],["C",3,3,1],["C",3,4,0],["C",4,0,0],["O",4,1,1],["C",4,2,2],["C",4,3,1],["O",4,4,0],["C",5,0,2],["C",5,2,2],["C",5,3,1]],
        solution: [[0,1,2],[0,5,1],[1,6,1],[2,7,1],[3,4,1],[3,8,1],[4,5,1],[5,10,1],[6,7,1],[6,15,1],[7,11,1],[8,9,1],[9,13,1],[11,16,1],[12,17,2],[14,15,1],[14,19,1],[15,16,1],[16,21,2],[17,18,1],[17,22,1],[19,20,1],[20,24,2],[22,23,1],[23,24,1]],
      },
    ],
  },
];

/** All Puzzles, in order: those of each Collection in turn. */
export const PUZZLES: Puzzle[] = COLLECTIONS.flatMap(c => c.puzzles);
