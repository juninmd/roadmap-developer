import {
  STORAGE_PREFIX,
  isTrailPath,
  normalizeTopicIds,
  type ProgressStorage,
} from "./trail-progress";
import { TRAILS, type Trail } from "./trail-recommender";

export interface KeyedProgressStorage extends ProgressStorage {
  readonly length: number;
  key(index: number): string | null;
}

export interface StudyProgressEntry {
  path: string;
  href: string;
  name: string;
  emoji: string;
  topics: string[];
}

export const SITE_URL = "https://juninmd.github.io/roadmap-developer";

export function parseStoredTopicIds(raw: string | null): string[] {
  if (!raw) return [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(parsed)) return [];
  return normalizeTopicIds(
    parsed.filter((item): item is string => typeof item === "string"),
  );
}

export function humanizeTopicId(id: string): string {
  const text = id
    .replace(/[\r\n]+/g, " ")
    .replace(/-+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return id.trim();
  return text.replace(/\p{L}/u, (letter) => letter.toUpperCase());
}

export function trailPathToRelativePath(trailPath: string): string {
  const normalized = trailPath
    .trim()
    .replace(/^\/+/, "")
    .replace(/\.md$/, "");
  return `${normalized}.md`;
}

function findTrail(
  relativePath: string,
  trails: readonly Trail[],
): Trail | undefined {
  return trails.find(
    (trail) => trailPathToRelativePath(trail.path) === relativePath,
  );
}

function fallbackName(relativePath: string): string {
  const segment = relativePath.replace(/^roadmaps\//, "").replace(/\.md$/, "");
  const last = segment.split("/").filter(Boolean).pop() ?? segment;
  return humanizeTopicId(last || relativePath);
}

export function collectStudyProgress(
  storage: KeyedProgressStorage | null,
  trails: readonly Trail[] = TRAILS,
): StudyProgressEntry[] {
  if (!storage) return [];
  let length: number;
  try {
    length = storage.length;
  } catch {
    return [];
  }

  const entries: StudyProgressEntry[] = [];
  for (let index = 0; index < length; index++) {
    let key: string | null;
    try {
      key = storage.key(index);
    } catch {
      continue;
    }
    if (!key || !key.startsWith(STORAGE_PREFIX)) continue;

    const relativePath = key.slice(STORAGE_PREFIX.length);
    if (!isTrailPath(relativePath)) continue;

    let raw: string | null;
    try {
      raw = storage.getItem(key);
    } catch {
      continue;
    }
    const topics = parseStoredTopicIds(raw);
    if (topics.length === 0) continue;

    const trail = findTrail(relativePath, trails);
    entries.push({
      path: relativePath,
      href: `/${relativePath.replace(/\.md$/, "")}`,
      name: trail?.name ?? fallbackName(relativePath),
      emoji: trail?.emoji ?? "📚",
      topics,
    });
  }

  const order = new Map(
    trails.map((trail, index) => [
      trailPathToRelativePath(trail.path),
      index,
    ]),
  );
  entries.sort(
    (a, b) =>
      (order.get(a.path) ?? Number.MAX_SAFE_INTEGER) -
        (order.get(b.path) ?? Number.MAX_SAFE_INTEGER) ||
      a.path.localeCompare(b.path),
  );
  return entries;
}

export function summarizeStudyProgress(entries: readonly StudyProgressEntry[]): {
  totalTopics: number;
  trailCount: number;
} {
  return {
    totalTopics: entries.reduce(
      (total, entry) => total + entry.topics.length,
      0,
    ),
    trailCount: entries.length,
  };
}

export function buildStudyPlanMarkdown(
  entries: readonly StudyProgressEntry[],
  generatedOn = new Date().toISOString().slice(0, 10),
): string {
  const lines = ["# 📚 Meu plano de estudos — Roadmap Developer 2026", ""];

  if (entries.length === 0) {
    lines.push(
      "Nenhum tópico concluído ainda. Marque tópicos nas trilhas para montar seu plano.",
      "",
    );
    return lines.join("\n");
  }

  const { totalTopics, trailCount } = summarizeStudyProgress(entries);
  lines.push(
    `Resumo: **${totalTopics}** tópicos concluídos em **${trailCount}** trilhas.`,
    "",
    `Gerado em: ${generatedOn}`,
    "",
  );

  for (const entry of entries) {
    lines.push(`## ${entry.emoji} ${entry.name}`, "");
    for (const topic of entry.topics) {
      lines.push(`- [x] ${humanizeTopicId(topic)}`);
    }
    lines.push(
      "",
      `Continuar trilha: ${SITE_URL}${entry.href}`,
      "",
    );
  }

  return lines.join("\n");
}

export function createStudyPlanFilename(
  generatedOn = new Date().toISOString().slice(0, 10),
): string {
  return `plano-de-estudos-roadmap-developer-${generatedOn}.md`;
}
