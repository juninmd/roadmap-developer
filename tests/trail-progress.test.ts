import { describe, it, expect, vi } from "vitest";
import {
  STORAGE_PREFIX,
  calculateProgress,
  clearCompletedTopics,
  createStorageKey,
  isTrailPath,
  loadCompletedTopics,
  normalizeTopicIds,
  normalizeTopics,
  parseCompletedTopics,
  saveCompletedTopics,
  toggleTopic,
  type ProgressStorage,
} from "../utils/trail-progress";

function memoryStorage(initial: Record<string, string> = {}): ProgressStorage {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value);
    },
    removeItem: (key) => {
      data.delete(key);
    },
  };
}

describe("isTrailPath", () => {
  it("matches markdown files inside the roadmaps directory", () => {
    expect(isTrailPath("roadmaps/frontend/frontend.md")).toBe(true);
    expect(isTrailPath("/roadmaps\\ai\\artificial-intelligence.md")).toBe(true);
  });

  it("rejects pages outside roadmaps and malformed paths", () => {
    expect(isTrailPath("index.md")).toBe(false);
    expect(isTrailPath("radar.md")).toBe(false);
    expect(isTrailPath("roadmaps/")).toBe(false);
    expect(isTrailPath("roadmaps/.md")).toBe(false);
    expect(isTrailPath("roadmaps//frontend.md")).toBe(false);
    expect(isTrailPath("roadmaps/../secret.md")).toBe(false);
    expect(isTrailPath("roadmaps/frontend/frontend.html")).toBe(false);
    expect(isTrailPath("   ")).toBe(false);
  });
});

describe("createStorageKey", () => {
  it("prefixes and normalizes roadmap paths", () => {
    expect(createStorageKey("roadmaps/frontend/frontend.md")).toBe(
      `${STORAGE_PREFIX}roadmaps/frontend/frontend.md`,
    );
    expect(createStorageKey("/roadmaps/qa/qa testing!.md")).toBe(
      `${STORAGE_PREFIX}roadmaps/qa/qa-testing-.md`,
    );
    expect(createStorageKey("roadmaps\\backend\\backend.md")).toBe(
      `${STORAGE_PREFIX}roadmaps/backend/backend.md`,
    );
  });

  it("falls back to unknown for blank paths", () => {
    expect(createStorageKey("   ")).toBe(`${STORAGE_PREFIX}unknown`);
  });
});

describe("normalizeTopics", () => {
  it("leaves out the navigation block, so a trail can reach 100%", () => {
    const topics = normalizeTopics([
      { id: "🏆-desafios-praticos", title: "Desafios Práticos" },
      { id: "navegacao-por-teclado", title: "Navegação por teclado" },
      { id: "↩️-navegacao", title: "Navegação" },
    ]);
    expect(topics.map((topic) => topic.id)).toEqual([
      "🏆-desafios-praticos",
      "navegacao-por-teclado",
    ]);
  });

  it("trims ids, falls back to id for empty titles and drops duplicates", () => {
    expect(
      normalizeTopics([
        { id: " base ", title: " Base " },
        { id: "ia", title: "  " },
        { id: "ia", title: "Duplicado" },
        { id: "", title: "Sem id" },
        { id: null, title: null },
      ]),
    ).toEqual([
      { id: "base", title: "Base" },
      { id: "ia", title: "ia" },
    ]);
  });

  it("handles an empty list", () => {
    expect(normalizeTopics([])).toEqual([]);
  });
});

describe("normalizeTopicIds", () => {
  it("trims, removes blanks and deduplicates while preserving order", () => {
    expect(normalizeTopicIds([" b ", "a", "", "b", "  ", "c"])).toEqual([
      "b",
      "a",
      "c",
    ]);
  });
});

describe("parseCompletedTopics", () => {
  it("parses stored ids and ignores unknown or invalid entries", () => {
    expect(
      parseCompletedTopics(
        JSON.stringify(["base", "removido", 42, null, "ia", "ia"]),
        ["base", "ia", "desafios"],
      ),
    ).toEqual(["base", "ia"]);
  });

  it("returns empty for null, malformed or non-array payloads", () => {
    expect(parseCompletedTopics(null, ["base"])).toEqual([]);
    expect(parseCompletedTopics("not-json", ["base"])).toEqual([]);
    expect(parseCompletedTopics(JSON.stringify({ base: true }), ["base"])).toEqual(
      [],
    );
  });
});

describe("storage helpers", () => {
  it("loads, saves and clears progress on a valid storage", () => {
    const storage = memoryStorage();
    const key = createStorageKey("roadmaps/ai/artificial-intelligence.md");

    expect(loadCompletedTopics(storage, key, ["a", "b"])).toEqual([]);
    expect(saveCompletedTopics(storage, key, ["b", "b", " "])).toBe(true);
    expect(JSON.parse(storage.getItem(key) ?? "null")).toEqual(["b"]);
    expect(loadCompletedTopics(storage, key, ["a", "b", "c"])).toEqual(["b"]);
    expect(clearCompletedTopics(storage, key)).toBe(true);
    expect(storage.getItem(key)).toBeNull();
  });

  it("fails soft when storage is missing or throws", () => {
    const broken: ProgressStorage = {
      getItem: vi.fn(() => {
        throw new Error("blocked");
      }),
      setItem: vi.fn(() => {
        throw new Error("quota");
      }),
      removeItem: vi.fn(() => {
        throw new Error("blocked");
      }),
    };

    expect(loadCompletedTopics(null, "k", ["a"])).toEqual([]);
    expect(saveCompletedTopics(null, "k", ["a"])).toBe(false);
    expect(clearCompletedTopics(null, "k")).toBe(false);
    expect(loadCompletedTopics(broken, "k", ["a"])).toEqual([]);
    expect(saveCompletedTopics(broken, "k", ["a"])).toBe(false);
    expect(clearCompletedTopics(broken, "k")).toBe(false);
  });
});

describe("toggleTopic", () => {
  it("adds a topic without mutating the input", () => {
    const initial = ["base"];
    const next = toggleTopic(initial, " ia ");
    expect(next).toEqual(["base", "ia"]);
    expect(initial).toEqual(["base"]);
  });

  it("removes an existing topic and ignores blank ids", () => {
    expect(toggleTopic(["base", "ia"], "base")).toEqual(["ia"]);
    expect(toggleTopic(["base", "base"], "   ")).toEqual(["base"]);
  });
});

describe("calculateProgress", () => {
  it("returns a rounded clamped percentage", () => {
    expect(calculateProgress(4, 1)).toBe(25);
    expect(calculateProgress(3, 1)).toBe(33);
    expect(calculateProgress(3, 3)).toBe(100);
    expect(calculateProgress(4, 9)).toBe(100);
    expect(calculateProgress(4, -2)).toBe(0);
    expect(calculateProgress(4, Number.NaN)).toBe(0);
  });

  it("handles empty, zero and invalid totals", () => {
    expect(calculateProgress(0, 2)).toBe(0);
    expect(calculateProgress(-1, 1)).toBe(0);
    expect(calculateProgress(Number.POSITIVE_INFINITY, 1)).toBe(0);
    expect(calculateProgress(Number.NaN, 1)).toBe(0);
  });
});
