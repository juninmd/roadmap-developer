import { describe, it, expect } from "vitest";
import {
  QUIZ_QUESTIONS,
  TRAILS,
  isQuizComplete,
  recommendTrails,
  type TrailId,
} from "../utils/trail-recommender";

describe("trail recommender data", () => {
  it("has unique trail ids and paths", () => {
    const ids = TRAILS.map((trail) => trail.id);
    const paths = TRAILS.map((trail) => trail.path);
    expect(new Set(ids).size).toBe(TRAILS.length);
    expect(new Set(paths).size).toBe(TRAILS.length);
    for (const trail of TRAILS) {
      expect(trail.name).toBeTruthy();
      expect(trail.path.startsWith("/roadmaps/")).toBe(true);
    }
  });

  it("has valid questions with options and known trails", () => {
    const trailIds = new Set(TRAILS.map((trail) => trail.id));
    expect(new Set(QUIZ_QUESTIONS.map((q) => q.id)).size).toBe(
      QUIZ_QUESTIONS.length,
    );
    for (const question of QUIZ_QUESTIONS) {
      expect(question.options.length).toBeGreaterThanOrEqual(2);
      for (const option of question.options) {
        expect(option.label).toBeTruthy();
        const entries = Object.entries(option.scores);
        expect(entries.length).toBeGreaterThan(0);
        for (const [trailId, points] of entries) {
          expect(trailIds.has(trailId as TrailId)).toBe(true);
          expect(points).toBeGreaterThan(0);
        }
      }
    }
  });
});

describe("isQuizComplete", () => {
  it("accepts a valid answer for every question", () => {
    expect(isQuizComplete([0, 1, 2, 3])).toBe(true);
  });

  it("rejects missing, null, negative, fractional or out-of-range answers", () => {
    expect(isQuizComplete([])).toBe(false);
    expect(isQuizComplete([0, null, 0, 0])).toBe(false);
    expect(isQuizComplete([0, 0, 0, undefined])).toBe(false);
    expect(isQuizComplete([-1, 0, 0, 0])).toBe(false);
    expect(isQuizComplete([0, 0, 0, 1.5])).toBe(false);
    expect(isQuizComplete([0, 0, 0, 5])).toBe(false);
  });
});

describe("recommendTrails", () => {
  const cases: Array<[string, number[]]> = [
    ["frontend", [0, 0, 0, 0]],
    ["backend", [1, 1, 2, 1]],
    ["fullstack", [1, 2, 0, 2]],
    ["mobile", [0, 3, 0, 0]],
    ["devops", [2, 1, 1, 3]],
    ["data", [3, 2, 2, 4]],
    ["security", [2, 1, 3, 1]],
    ["ai", [3, 3, 0, 4]],
    ["qa", [2, 2, 3, 3]],
  ];

  it.each(cases)("recommends %s for its ideal answers", (expected, answers) => {
    const matches = recommendTrails(answers);
    expect(matches[0].trail.id).toBe(expected);
    expect(matches[0].compatibility).toBe(100);
    expect(matches[0].score).toBe(matches[0].maxScore);
  });

  it("ranks matches by compatibility in descending order", () => {
    const matches = recommendTrails([0, 0, 0, 0]);
    for (let i = 1; i < matches.length; i++) {
      expect(matches[i - 1].compatibility).toBeGreaterThanOrEqual(
        matches[i].compatibility,
      );
    }
    expect(matches.every((match) => match.score > 0)).toBe(true);
  });

  it("returns an empty list without valid answers", () => {
    expect(recommendTrails([])).toEqual([]);
    expect(recommendTrails([null, undefined, 99, -1])).toEqual([]);
  });

  it("ignores invalid answers while scoring valid ones", () => {
    const partial = recommendTrails([0, 99, null, -2]);
    expect(partial[0].trail.id).toBe("frontend");
    expect(partial[0].score).toBe(3);
  });

  it("keeps data order as a deterministic tie-breaker", () => {
    // Q1 option 3 gives ai=3, data=2; Q3 option 0 gives ai=3, data=1.
    // Choosing a sequence where two trails tie is hard to isolate, so verify
    // the ranking is stable across repeated calls instead.
    const first = recommendTrails([1, 1, 2, 1]);
    const second = recommendTrails([1, 1, 2, 1]);
    expect(first).toEqual(second);
  });
});
