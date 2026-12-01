import { describe, expect, test } from "vitest";
import { createGlobalProgressStore, markSolved, STORAGE_KEY } from "../../../src/storage/global-progress.ts";
import type { KeyValueStorage } from "../../../src/storage/api.ts";
import { schemaErrors } from "../../helpers/schemas.ts";

function memoryStorage(initial: Record<string, string> = {}) {
  const data: Record<string, string> = { ...initial };
  return { data, getItem: (k: string) => data[k] ?? null, setItem: (k: string, v: string) => { data[k] = String(v); } };
}
const load = (storage: KeyValueStorage | undefined) => createGlobalProgressStore(storage).load();

describe("Global Progress", () => {
  test("GlobalProgress.01, GlobalProgress.03 saved in the format of the schema, and read back", () => {
    const storage = memoryStorage();
    const store = createGlobalProgressStore(storage);
    expect(store.load()).toEqual({ puzzles: {}, current: null });
    store.update(progress => markSolved(progress, "acetonitrile"));
    store.update(progress => ({ ...progress, current: "acetic-acid" }));
    expect(JSON.parse(storage.data[STORAGE_KEY])).toMatchInlineSnapshot(`
      {
        "current": "acetic-acid",
        "puzzles": {
          "acetonitrile": "solved",
        },
      }
    `);
    expect(schemaErrors("global-progress.schema.json", JSON.parse(storage.data[STORAGE_KEY]))).toEqual([]);
    expect(load(storage)).toEqual({ puzzles: { acetonitrile: "solved" }, current: "acetic-acid" });
  });

  test("GlobalProgress.03 kept under the key molecuzzle-v5", () => {
    const storage = memoryStorage();
    createGlobalProgressStore(storage).update(progress => markSolved(progress, "acetonitrile"));
    expect(STORAGE_KEY).toBe("molecuzzle-v5");
    expect(Object.keys(storage.data)).toEqual(["molecuzzle-v5"]);
  });

  test("GlobalProgress.03 what is stored under molecuzzle-v4, the Global Progress of the previous release, isn't read", () => {
    const storage = memoryStorage({ "molecuzzle-v4": '{"puzzles":{"acetonitrile":"solved"},"current":"glycine","boards":{"glycine":{"bonds":[[0,1,1]],"revealed":false,"undo":[[]]}}}' });
    expect(load(storage)).toEqual({ puzzles: {}, current: null });
  });

  test("GlobalProgress.01 a Puzzle marked solved stays solved", () => {
    const progress = markSolved({ puzzles: {}, current: "acetonitrile" }, "acetonitrile");
    expect(progress).toEqual({ puzzles: { acetonitrile: "solved" }, current: "acetonitrile" });
    expect(markSolved(progress, "acetonitrile")).toBe(progress);
  });

  test("GlobalProgress.03 wrong data is left out, and the rest still loads", () => {
    const storage = memoryStorage({ [STORAGE_KEY]: '{"puzzles":{"acetonitrile":"solved","glycine":"seen"},"current":7}' });
    expect(load(storage)).toEqual({ puzzles: { acetonitrile: "solved" }, current: null });
  });

  test("GlobalProgress.03, GlobalProgress.05 load keeps the Puzzle Progress of Puzzles in progress, and leaves out an entry that doesn't fit", () => {
    const kept = { bonds: [[0, 1, 1]], revealed: false, undo: [[]] };
    const puzzleProgress = {
      "acetic-acid": kept,
      acetonitrile: { bonds: [], revealed: false, undo: Array.from({ length: 101 }, () => []) },
      serine: { bonds: [[0, 1, 1]], revealed: "yes", undo: [] },
      glycerol: { bonds: [[0, 1, 4]], revealed: false, undo: [] },
      glycine: { bonds: [[0, 1, 1]], revealed: false },
    };
    const storage = memoryStorage({ [STORAGE_KEY]: JSON.stringify({ puzzles: {}, current: "glycerol", puzzleProgress }) });
    expect(load(storage)).toEqual({ puzzles: {}, current: "glycerol", puzzleProgress: { "acetic-acid": kept } });
    expect(schemaErrors("global-progress.schema.json", load(storage))).toEqual([]);
  });

  test.each([
    ["a Bond of two numbers", { bonds: [[0, 1]], revealed: false, undo: [] }],
    ["a Bond of four numbers", { bonds: [[0, 1, 1, 1]], revealed: false, undo: [] }],
    ["a negative Atom", { bonds: [[-1, 1, 1]], revealed: false, undo: [] }],
    ["an Atom that isn't a whole number", { bonds: [[0.5, 1, 1]], revealed: false, undo: [] }],
    ["a Bond that isn't a list", { bonds: [5], revealed: false, undo: [] }],
    ["undo Bonds that don't fit", { bonds: [], revealed: false, undo: [[[0, 1, 4]]] }],
    ["an undo that isn't a list", { bonds: [], revealed: false, undo: "x" }],
    ["an entry of null", null],
    ["an entry that is a list", []],
  ])("GlobalProgress.03 an entry with %s is left out, and the rest still loads", (_, entry) => {
    const stored = { puzzles: { acetonitrile: "solved" }, current: "acetonitrile", puzzleProgress: { ammonia: entry } };
    expect(schemaErrors("global-progress.schema.json", stored)).not.toEqual([]);
    expect(load(memoryStorage({ [STORAGE_KEY]: JSON.stringify(stored) }))).toEqual({ puzzles: { acetonitrile: "solved" }, current: "acetonitrile" });
  });

  test("GlobalProgress.03 puzzles that isn't an object is left out", () => {
    const stored = { puzzles: ["solved"], current: "acetonitrile" };
    expect(schemaErrors("global-progress.schema.json", stored)).not.toEqual([]);
    expect(load(memoryStorage({ [STORAGE_KEY]: JSON.stringify(stored) }))).toEqual({ puzzles: {}, current: "acetonitrile" });
  });

  test("GlobalProgress.03 puzzleProgress that doesn't fit, or has no entry left, is left out", () => {
    for (const puzzleProgress of ["none", [], { acetonitrile: { bonds: "x", revealed: false, undo: [] } }])
      expect(load(memoryStorage({ [STORAGE_KEY]: JSON.stringify({ puzzles: {}, current: "acetonitrile", puzzleProgress }) })))
        .toEqual({ puzzles: {}, current: "acetonitrile" });
  });

  test("GlobalProgress.03 unreadable or unknown values count as empty", () => {
    expect(load(memoryStorage({ [STORAGE_KEY]: "{not json" }))).toEqual({ puzzles: {}, current: null });
    expect(load(memoryStorage({ [STORAGE_KEY]: '{"puzzles":{"acetonitrile":"maybe","ammonia":"revealed"},"current":3}' })))
      .toEqual({ puzzles: {}, current: null });
  });

  test("GlobalProgress.02 without storage, or when it throws, changes are only kept in memory and nothing fails", () => {
    const broken = { getItem() { throw new Error("blocked"); }, setItem() { throw new Error("blocked"); } };
    const store = createGlobalProgressStore(broken);
    expect(store.load()).toEqual({ puzzles: {}, current: null });
    expect(store.update(progress => ({ ...progress, current: "acetonitrile" }))).toEqual({ puzzles: {}, current: "acetonitrile" });
    expect(store.update(progress => markSolved(progress, "acetonitrile"))).toEqual({ puzzles: { acetonitrile: "solved" }, current: "acetonitrile" });
    expect(load(undefined)).toEqual({ puzzles: {}, current: null });
    expect(() => createGlobalProgressStore(undefined).update(progress => progress)).not.toThrow();
  });
});
