import { expect, it } from "vitest";
import { sampleEvents } from "../src/events";

it("holds three sample events, each with its own string id", () => {
  expect(sampleEvents).toHaveLength(3);
  const ids = sampleEvents.map((e) => e.id);
  for (const id of ids) expect(typeof id).toBe("string");
  expect(new Set(ids).size).toBe(ids.length);
});

it("survives a round trip through JSON, like a real API response", () => {
  expect(JSON.parse(JSON.stringify(sampleEvents))).toEqual(sampleEvents);
});
