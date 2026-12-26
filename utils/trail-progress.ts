export interface TrailTopic {
  id: string;
  title: string;
}

export interface ProgressStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export const STORAGE_PREFIX = "roadmap-progress:v1:";
export const TRAIL_ROUTE_PREFIX = "roadmaps/";

export function normalizeRelativePath(relativePath: string): string {
  return relativePath
    .trim()
    .replace(/\\/g, "/")
    .replace(/^\/+/, "");
}

export function isTrailPath(relativePath: string): boolean {
  const normalized = normalizeRelativePath(relativePath);
  if (
    !normalized.startsWith(TRAIL_ROUTE_PREFIX) ||
    !normalized.endsWith(".md")
  ) {
    return false;
  }
  const rest = normalized.slice(TRAIL_ROUTE_PREFIX.length);
  if (!rest || rest.startsWith("/")) return false;
  const segments = normalized.split("/");
  const allValid = segments.every(
    (segment) => segment.length > 0 && segment !== "." && segment !== "..",
  );
  return allValid && segments[segments.length - 1].length > 3;
}

export function createStorageKey(relativePath: string): string {
  const normalized = normalizeRelativePath(relativePath)
    .replace(/[^a-zA-Z0-9/_.-]+/g, "-")
    .replace(/-+/g, "-");
  return `${STORAGE_PREFIX}${normalized || "unknown"}`;
}

/** Every trail ends with a block of links to other pages, which is not something to study. */
const NAVIGATION_HEADING = /(^|-)navegacao(-\d+)?$/;

export function normalizeTopics(
  raw: Array<{ id?: string | null; title?: string | null }>,
): TrailTopic[] {
  const seen = new Set<string>();
  const topics: TrailTopic[] = [];
  for (const item of raw) {
    const id = (item.id ?? "").trim();
    if (!id || seen.has(id) || NAVIGATION_HEADING.test(id)) continue;
    seen.add(id);
    topics.push({ id, title: (item.title ?? "").trim() || id });
  }
  return topics;
}

export function normalizeTopicIds(ids: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const raw of ids) {
    const id = raw.trim();
    if (!id || seen.has(id)) continue;
    seen.add(id);
    result.push(id);
  }
  return result;
}

export function parseCompletedTopics(
  raw: string | null,
  validIds: string[],
): string[] {
  if (!raw) return [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(parsed)) return [];
  const stored = new Set(
    parsed.filter((item): item is string => typeof item === "string"),
  );
  return normalizeTopicIds(validIds).filter((id) => stored.has(id));
}

export function loadCompletedTopics(
  storage: ProgressStorage | null,
  key: string,
  validIds: string[],
): string[] {
  if (!storage) return [];
  try {
    return parseCompletedTopics(storage.getItem(key), validIds);
  } catch {
    return [];
  }
}

export function saveCompletedTopics(
  storage: ProgressStorage | null,
  key: string,
  completedIds: string[],
): boolean {
  if (!storage) return false;
  try {
    storage.setItem(key, JSON.stringify(normalizeTopicIds(completedIds)));
    return true;
  } catch {
    return false;
  }
}

export function clearCompletedTopics(
  storage: ProgressStorage | null,
  key: string,
): boolean {
  if (!storage) return false;
  try {
    storage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export function toggleTopic(completedIds: string[], topicId: string): string[] {
  const id = topicId.trim();
  const current = normalizeTopicIds(completedIds);
  if (!id) return current;
  return current.includes(id)
    ? current.filter((item) => item !== id)
    : [...current, id];
}

export function calculateProgress(total: number, completed: number): number {
  if (!Number.isFinite(total) || total <= 0) return 0;
  const safeCompleted = Number.isFinite(completed)
    ? Math.min(Math.max(completed, 0), total)
    : 0;
  return Math.round((safeCompleted / total) * 100);
}
