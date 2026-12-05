| Molecule | Formula | Atoms | Result | Grid | Slots | Difficulty | Most points shared | Seed | After |
|---|---|---|---|---|---|---|---|---|---|
| Ethanol | C2H6O | 3 | ok | 3×1 | 2 | 2 | 3, Glycerol | 1 | 1 Acetonitrile |
| Ethylene | C2H4 | 2 | ok | 2×1 | 1 | 1 | 2, Morpholine | 1 | first |
| Nitrogen | N2 | 2 | ok | 2×1 | 1 | 1 | 2, Cyclohexene | 1 | first |
| Carbon dioxide | CO2 | 3 | ok | 1×3 | 2 | 2 | 3, Fluorouracil | 1 | 1 Acetonitrile |
| Lactic acid | C3H6O3 | 6 | ok | 2×4 | 6 | 8 | 5, Tartaric acid | 1 | 3 Glycine |
| Menthol | C10H20O | 11 | ok | 5×3 | 14 | 20 | 7, Sucrose | 2 | 11 Malic acid |
| Limonene | C10H16 | 10 | ok | 3×5 | 12 | 16 | 6, Carnosine | 1 | 10 Trichloroisocyanuric acid |
| Ascorbic acid | C6H8O6 | 12 | ok | 6×4 | 16 | 24 | 7, Picrocrocin | 2 | 15 Glucose |
| Diallyl disulfide | C6H10S2 | 8 | ok | 3×3 | 10 | 16 | 6, Halomon | 1 | 10 Trichloroisocyanuric acid |
| Hydrogen peroxide | H2O2 | 2 | ok | 2×1 | 1 | 1 | 2, Glycine | 1 | first |
| Ethylene glycol | C2H6O2 | 4 | ok | 2×2 | 4 | 6 | 4, Mugineic acid | 1 | 2 Acetic acid |
| Formaldehyde | CH2O | 2 | look-alike of Ethylene, 2 points |  |  |  |  |  |  |
| Acetylene | C2H2 | 2 | look-alike of Nitrogen, 2 points |  |  |  |  |  |  |
| Isopropanol | C3H8O | 4 | ok | 3×2 | 3 | 3 | 3, Tartaric acid | 1 | 2 Acetic acid |
| Acetone | C3H6O | 4 | look-alike of Acetic acid, 4 points |  |  |  |  |  |  |
| Urea | CH4N2O | 4 | look-alike of Acetic acid, 4 points |  |  |  |  |  |  |
| Caprolactam | C6H11NO | 8 | ok | 2×5 | 9 | 11 | 7, Tetraglycine | 1 | 8 Fluorouracil |
| Carvone | C10H14O | 11 | ok | 4×5 | 13 | 17 | 6, Pantothenic acid | 1 | 11 Malic acid |
| Maltol | C6H6O3 | 9 | ok | 4×3 | 11 | 15 | 6, Fluorouracil | 1 | 10 Trichloroisocyanuric acid |
| Ethanethiol | C2H6S | 3 | look-alike of Ethanol, 3 points |  |  |  |  |  |  |

### Ethanol

```text
CH₃
CH₂
OH
```

```ts
  {
    id: "ethanol", name: "Ethanol", formula: "C2H6O",
    fact: "",
    rows: 3, cols: 1,
    atoms: [["C",0,0,3],["C",1,0,2],["O",2,0,1]],
    solution: [[0,1,1],[1,2,1]],
  },
```

### Ethylene

```text
CH₂
CH₂
```

```ts
  {
    id: "ethylene", name: "Ethylene", formula: "C2H4",
    fact: "",
    rows: 2, cols: 1,
    atoms: [["C",0,0,2],["C",1,0,2]],
    solution: [[0,1,2]],
  },
```

### Nitrogen

```text
N
N
```

```ts
  {
    id: "nitrogen", name: "Nitrogen", formula: "N2",
    fact: "",
    rows: 2, cols: 1,
    atoms: [["N",0,0,0],["N",1,0,0]],
    solution: [[0,1,3]],
  },
```

### Carbon dioxide

```text
O C O
```

```ts
  {
    id: "carbon-dioxide", name: "Carbon dioxide", formula: "CO2",
    fact: "",
    rows: 1, cols: 3,
    atoms: [["O",0,0,0],["C",0,1,0],["O",0,2,0]],
    solution: [[0,1,2],[1,2,2]],
  },
```

### Lactic acid

```text
CH₃ CH  OH  ·
OH  C   ·   O
```

```ts
  {
    id: "lactic-acid", name: "Lactic acid", formula: "C3H6O3",
    fact: "",
    rows: 2, cols: 4,
    atoms: [["C",0,0,3],["C",0,1,1],["O",0,2,1],["O",1,0,1],["C",1,1,0],["O",1,3,0]],
    solution: [[0,1,1],[1,2,1],[1,4,1],[3,4,1],[4,5,2]],
  },
```

### Menthol

```text
OH  ·   CH₃
CH  CH  CH
CH₂ CH₂ ·
CH  CH₂ CH₃
CH₃ ·   ·
```

```ts
  {
    id: "menthol", name: "Menthol", formula: "C10H20O",
    fact: "",
    rows: 5, cols: 3,
    atoms: [["O",0,0,1],["C",0,2,3],["C",1,0,1],["C",1,1,1],["C",1,2,1],["C",2,0,2],["C",2,1,2],["C",3,0,1],["C",3,1,2],["C",3,2,3],["C",4,0,3]],
    solution: [[0,2,1],[1,4,1],[2,3,1],[2,5,1],[3,4,1],[3,6,1],[4,9,1],[5,7,1],[6,8,1],[7,8,1],[7,10,1]],
  },
```

### Limonene

```text
CH₃ ·   ·   C   CH₂
·   CH  CH₂ CH  ·
CH₃ C   CH₂ CH₂ ·
```

```ts
  {
    id: "limonene", name: "Limonene", formula: "C10H16",
    fact: "",
    rows: 3, cols: 5,
    atoms: [["C",0,0,3],["C",0,3,0],["C",0,4,2],["C",1,1,1],["C",1,2,2],["C",1,3,1],["C",2,0,3],["C",2,1,0],["C",2,2,2],["C",2,3,2]],
    solution: [[0,1,1],[1,2,2],[1,5,1],[3,4,1],[3,7,2],[4,5,1],[5,9,1],[6,7,1],[7,8,1],[8,9,1]],
  },
```

### Ascorbic acid

```text
CH₂ ·   CH  OH
OH  O   CH  ·
·   ·   C   OH
·   ·   ·   ·
·   ·   ·   ·
O   C   C   OH
```

```ts
  {
    id: "ascorbic-acid", name: "Ascorbic acid", formula: "C6H8O6",
    fact: "",
    rows: 6, cols: 4,
    atoms: [["C",0,0,2],["C",0,2,1],["O",0,3,1],["O",1,0,1],["O",1,1,0],["C",1,2,1],["C",2,2,0],["O",2,3,1],["O",5,0,0],["C",5,1,0],["C",5,2,0],["O",5,3,1]],
    solution: [[0,1,1],[0,3,1],[1,2,1],[1,5,1],[4,5,1],[4,9,1],[5,6,1],[6,7,1],[6,10,2],[8,9,2],[9,10,1],[10,11,1]],
  },
```

### Diallyl disulfide

```text
CH₂ CH  ·
CH₂ CH₂ S
CH  CH₂ S
```

```ts
  {
    id: "diallyl-disulfide", name: "Diallyl disulfide", formula: "C6H10S2",
    fact: "",
    rows: 3, cols: 3,
    atoms: [["C",0,0,2],["C",0,1,1],["C",1,0,2],["C",1,1,2],["S",1,2,0],["C",2,0,1],["C",2,1,2],["S",2,2,0]],
    solution: [[0,1,2],[1,3,1],[2,5,2],[3,4,1],[4,7,1],[5,6,1],[6,7,1]],
  },
```

### Hydrogen peroxide

```text
OH
OH
```

```ts
  {
    id: "hydrogen-peroxide", name: "Hydrogen peroxide", formula: "H2O2",
    fact: "",
    rows: 2, cols: 1,
    atoms: [["O",0,0,1],["O",1,0,1]],
    solution: [[0,1,1]],
  },
```

### Ethylene glycol

```text
CH₂ CH₂
OH  OH
```

```ts
  {
    id: "ethylene-glycol", name: "Ethylene glycol", formula: "C2H6O2",
    fact: "",
    rows: 2, cols: 2,
    atoms: [["C",0,0,2],["C",0,1,2],["O",1,0,1],["O",1,1,1]],
    solution: [[0,1,1],[0,2,1],[1,3,1]],
  },
```

### Isopropanol

```text
CH₃ ·
CH  OH
CH₃ ·
```

```ts
  {
    id: "isopropanol", name: "Isopropanol", formula: "C3H8O",
    fact: "",
    rows: 3, cols: 2,
    atoms: [["C",0,0,3],["C",1,0,1],["O",1,1,1],["C",2,0,3]],
    solution: [[0,1,1],[1,2,1],[1,3,1]],
  },
```

### Caprolactam

```text
CH₂ ·   CH₂ NH  ·
CH₂ CH₂ CH₂ C   O
```

```ts
  {
    id: "caprolactam", name: "Caprolactam", formula: "C6H11NO",
    fact: "",
    rows: 2, cols: 5,
    atoms: [["C",0,0,2],["C",0,2,2],["N",0,3,1],["C",1,0,2],["C",1,1,2],["C",1,2,2],["C",1,3,0],["O",1,4,0]],
    solution: [[0,1,1],[0,3,1],[1,2,1],[2,6,1],[3,4,1],[4,5,1],[5,6,1],[6,7,2]],
  },
```

### Carvone

```text
CH₂ ·   ·   CH  ·
·   CH₃ CH₃ C   ·
CH  C   CH₂ ·   ·
CH₂ ·   ·   C   O
```

```ts
  {
    id: "carvone", name: "Carvone", formula: "C10H14O",
    fact: "",
    rows: 4, cols: 5,
    atoms: [["C",0,0,2],["C",0,3,1],["C",1,1,3],["C",1,2,3],["C",1,3,0],["C",2,0,1],["C",2,1,0],["C",2,2,2],["C",3,0,2],["C",3,3,0],["O",3,4,0]],
    solution: [[0,1,1],[0,5,1],[1,4,2],[2,6,1],[3,4,1],[4,9,1],[5,6,1],[5,8,1],[6,7,2],[8,9,1],[9,10,2]],
  },
```

### Maltol

```text
·   CH  CH
O   C   O
·   C   C
·   OH  CH₃
```

```ts
  {
    id: "maltol", name: "Maltol", formula: "C6H6O3",
    fact: "",
    rows: 4, cols: 3,
    atoms: [["C",0,1,1],["C",0,2,1],["O",1,0,0],["C",1,1,0],["O",1,2,0],["C",2,1,0],["C",2,2,0],["O",3,1,1],["C",3,2,3]],
    solution: [[0,1,2],[0,3,1],[1,4,1],[2,3,2],[3,5,1],[4,6,1],[5,6,2],[5,7,1],[6,8,1]],
  },
```
