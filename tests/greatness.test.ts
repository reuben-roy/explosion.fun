import fc from "fast-check";
import { expect, test } from "vitest";
import {
  parseAutoDetect,
  categorizeEntries,
  aggregateByDay,
} from "../src/utils/takeoutParser.js";
import { computeDayScore } from "../src/utils/greatnessScore.js";

test("Takeout visits stay ordered and estimated durations stay bounded", () => {
  fc.assert(
    fc.property(
      fc.array(fc.integer({ min: 1, max: 86_400 }), { minLength: 1 }),
      (times) => {
        const visits = times.map((time) => ({
          time_usec: (1_700_000_000 + time) * 1_000_000,
          url: "https://example.com/work",
        }));
        const entries = parseAutoDetect({ "Browser History": visits });
        expect(entries).toHaveLength(visits.length);
        expect(entries.at(-1)?.durationSeconds).toBe(60);
        for (const [index, entry] of entries.entries()) {
          expect(entry.durationSeconds).toBeGreaterThanOrEqual(0);
          expect(entry.durationSeconds).toBeLessThanOrEqual(1800);
          const next = entries[index + 1];
          if (next)
            expect(next.visitedAt.getTime()).toBeGreaterThanOrEqual(
              entry.visitedAt.getTime(),
            );
        }
        const categorized = categorizeEntries(entries, [
          { id: 1, domains: ["example.com"] },
        ]);
        for (const day of aggregateByDay(categorized)) {
          const score = computeDayScore(day);
          expect(score.compositeScore).toBeGreaterThanOrEqual(0);
          expect(score.compositeScore).toBeLessThanOrEqual(100);
          let seconds = 0;
          for (const session of day.allSessions)
            seconds += session.durationSeconds;
          expect(score.goalTimeSeconds).toBe(seconds);
        }
      },
    ),
  );
});

test("My Activity uploads normalize title and domain", () => {
  const entries = parseAutoDetect([
    {
      title: "Visited Example",
      titleUrl: "https://www.example.com/",
      time: "2025-01-01T00:00:00Z",
    },
  ]);
  expect(entries).toMatchObject([
    { title: "Example", domain: "example.com", durationSeconds: 60 },
  ]);
});

test("Goal domains credit the site and its subdomains only", () => {
  const hosts = ["github.com", "docs.github.com", "notgithub.com", "github.com.example.org"];
  const visits = parseAutoDetect(hosts.map((host, index) => ({
    url: `https://${host}/`,
    time_usec: (1_700_000_000 + index * 60) * 1_000_000,
  })));
  const entries = categorizeEntries(visits, [{ id: 1, domains: ["GitHub.com"] }]);
  expect(entries.map((entry: { isGoalAligned: boolean }) => entry.isGoalAligned)).toEqual([true, true, false, false]);
  expect(aggregateByDay(entries)[0].goalTime).toBe(120);
});
