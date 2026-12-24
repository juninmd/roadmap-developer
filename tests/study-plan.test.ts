import { describe, it, expect } from "vitest";
import {
  SITE_URL,
  buildStudyPlanMarkdown,
  collectStudyProgress,
  createStudyPlanFilename,
  humanizeTopicId,
  parseStoredTopicIds,
  summarizeStudyProgress,
  trailPathToRelativePath,
  type KeyedProgressStorage,
  type StudyProgressEntry,
} from "../utils/study-plan";
import { STORAGE_PREFIX } from "../utils/trail-progress";
import { TRAILS } from "../utils/trail-recommender";

function keyedStorage(initial: Record<string, string> = {}): KeyedProgressStorage {
  const data = new Map(Object.entries(initial));
  return {
    get length() {
      return data.size;
    },
    key: (index) => Array.from(data.keys())[index] ?? null,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value);
    },
    removeItem: (key) => {
      data.delete(key);
    },
  };
}

describe("parseStoredTopicIds", () => {
  it("parses string arrays and drops blanks and duplicates", () => {
    expect(
      parseStoredTopicIds(JSON.stringify([" base ", "ia", "", "ia", 42, null])),
    ).toEqual(["base", "ia"]);
  });

  it("returns empty for missing, malformed or non-array payloads", () => {
    expect(parseStoredTopicIds(null)).toEqual([]);
    expect(parseStoredTopicIds("")).toEqual([]);
    expect(parseStoredTopicIds("not-json")).toEqual([]);
    expect(parseStoredTopicIds(JSON.stringify({ base: true }))).toEqual([]);
  });
});

describe("humanizeTopicId", () => {
  it("turns slug ids into readable labels", () => {
    expect(humanizeTopicId("🐣-nivel-iniciante-junior")).toBe(
      "🐣 Nivel iniciante junior",
    );
    expect(humanizeTopicId("  banco-de-dados  ")).toBe("Banco de dados");
    expect(humanizeTopicId("linha\nquebrada")).toBe("Linha quebrada");
  });

  it("handles empty ids", () => {
    expect(humanizeTopicId("   ")).toBe("");
  });
});

describe("trailPathToRelativePath", () => {
  it("normalizes absolute and extension variants", () => {
    expect(trailPathToRelativePath("/roadmaps/frontend/frontend")).toBe(
      "roadmaps/frontend/frontend.md",
    );
    expect(trailPathToRelativePath("roadmaps/qa/qa-testing.md")).toBe(
      "roadmaps/qa/qa-testing.md",
    );
  });
});

describe("collectStudyProgress", () => {
  it("collects known trails in catalog order with completed topics", () => {
    const storage = keyedStorage({
      [`${STORAGE_PREFIX}roadmaps/ai/artificial-intelligence.md`]: JSON.stringify(
        ["rag", "agentes"],
      ),
      [`${STORAGE_PREFIX}roadmaps/frontend/frontend.md`]: JSON.stringify([
        "webgpu",
      ]),
      "other-key": JSON.stringify(["ignored"]),
      [`${STORAGE_PREFIX}index.md`]: JSON.stringify(["ignored"]),
      [`${STORAGE_PREFIX}roadmaps/../secret.md`]: JSON.stringify(["ignored"]),
      [`${STORAGE_PREFIX}roadmaps/backend/backend.md`]: "not-json",
      [`${STORAGE_PREFIX}roadmaps/devops/devops.md`]: JSON.stringify([]),
    });

    const entries = collectStudyProgress(storage);
    expect(entries.map((entry) => entry.path)).toEqual([
      "roadmaps/frontend/frontend.md",
      "roadmaps/ai/artificial-intelligence.md",
    ]);
    expect(entries[0]).toMatchObject({
      href: "/roadmaps/frontend/frontend",
      name: "Frontend",
      emoji: "🎨",
      topics: ["webgpu"],
    });
  });

  it("falls back to a readable name for trails outside the catalog", () => {
    const storage = keyedStorage({
      [`${STORAGE_PREFIX}roadmaps/general/study-guide.md`]: JSON.stringify([
        "rotina",
      ]),
    });
    const [entry] = collectStudyProgress(storage);
    expect(entry).toMatchObject({
      href: "/roadmaps/general/study-guide",
      name: "Study guide",
      emoji: "📚",
      topics: ["rotina"],
    });
  });

  it("fails soft for missing or broken storage", () => {
    expect(collectStudyProgress(null)).toEqual([]);
    expect(
      collectStudyProgress({
        get length(): number {
          throw new Error("blocked");
        },
        key: () => null,
        getItem: () => null,
        setItem: () => undefined,
        removeItem: () => undefined,
      }),
    ).toEqual([]);

    let calls = 0;
    const flaky: KeyedProgressStorage = {
      length: 3,
      key: (index) => {
        if (index === 0) throw new Error("blocked");
        return index === 1
          ? `${STORAGE_PREFIX}roadmaps/frontend/frontend.md`
          : `${STORAGE_PREFIX}roadmaps/backend/backend.md`;
      },
      getItem: () => {
        calls += 1;
        if (calls === 1) throw new Error("blocked");
        return JSON.stringify(["api"]);
      },
      setItem: () => undefined,
      removeItem: () => undefined,
    };
    expect(collectStudyProgress(flaky)).toEqual([
      expect.objectContaining({ path: "roadmaps/backend/backend.md" }),
    ]);
  });

  it("maps every catalog trail path to its storage key", () => {
    const initial: Record<string, string> = {};
    for (const trail of TRAILS) {
      initial[
        `${STORAGE_PREFIX}${trailPathToRelativePath(trail.path)}`
      ] = JSON.stringify([trail.id]);
    }
    const entries = collectStudyProgress(keyedStorage(initial));
    expect(entries).toHaveLength(TRAILS.length);
    expect(entries.every((entry) => entry.topics.length === 1)).toBe(true);
  });
});

describe("summarizeStudyProgress", () => {
  it("counts topics and trails", () => {
    expect(summarizeStudyProgress([])).toEqual({
      totalTopics: 0,
      trailCount: 0,
    });
    expect(
      summarizeStudyProgress([
        { path: "a", href: "/a", name: "A", emoji: "🎨", topics: ["1", "2"] },
        { path: "b", href: "/b", name: "B", emoji: "⚙️", topics: ["3"] },
      ]),
    ).toEqual({ totalTopics: 3, trailCount: 2 });
  });
});

describe("buildStudyPlanMarkdown", () => {
  const entries: StudyProgressEntry[] = [
    {
      path: "roadmaps/frontend/frontend.md",
      href: "/roadmaps/frontend/frontend",
      name: "Frontend",
      emoji: "🎨",
      topics: ["webgpu", "ia-local"],
    },
    {
      path: "roadmaps/backend/backend.md",
      href: "/roadmaps/backend/backend",
      name: "Backend",
      emoji: "⚙️",
      topics: ["rust"],
    },
  ];

  it("builds a checklist with summary, date and trail links", () => {
    const markdown = buildStudyPlanMarkdown(entries, "2026-12-24");
    expect(markdown).toContain("# 📚 Meu plano de estudos — Roadmap Developer 2026");
    expect(markdown).toContain(
      "Resumo: **3** tópicos concluídos em **2** trilhas.",
    );
    expect(markdown).toContain("Gerado em: 2026-12-24");
    expect(markdown).toContain("## 🎨 Frontend");
    expect(markdown).toContain("- [x] Webgpu");
    expect(markdown).toContain("- [x] Ia local");
    expect(markdown).toContain(
      `Continuar trilha: ${SITE_URL}/roadmaps/backend/backend`,
    );
  });

  it("explains how to start when there is no progress", () => {
    const markdown = buildStudyPlanMarkdown([], "2026-12-24");
    expect(markdown).toContain("Nenhum tópico concluído ainda.");
    expect(markdown).not.toContain("## ");
  });
});

describe("createStudyPlanFilename", () => {
  it("includes the generation date", () => {
    expect(createStudyPlanFilename("2026-12-24")).toBe(
      "plano-de-estudos-roadmap-developer-2026-12-24.md",
    );
    expect(createStudyPlanFilename()).toMatch(
      /^plano-de-estudos-roadmap-developer-\d{4}-\d{2}-\d{2}\.md$/,
    );
  });
});
