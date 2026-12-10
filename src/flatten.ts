// Turn nested events into tables. Every rule is in the README; the comments below give hints.
// Build flattenObject first, then use it in flattenEvents.
import type { Event, Json, JsonObject } from "./events.ts";

/** What a table cell can hold: never an object or an array. */
export type Cell = string | number | boolean | null;

/** A table: its columns in order, and one row per record with exactly those keys. */
export type Table = { columns: string[]; rows: Record<string, Cell>[] };

/** The parent table, plus one child table for each array path (such as "order.items"). */
export type FlatTables = { parent: Table; children: Record<string, Table> };

/**
 * Flattens one object into dotted columns. Arrays aren't columns: they're returned in `arrays`,
 * keyed by their dotted path. With `keepArrays` false (inside an array element), an array is
 * written as a JSON string instead.
 */
export function flattenObject(
  value: JsonObject,
  keepArrays = true,
  prefix = "",
): { cells: Record<string, Cell>; arrays: Record<string, Json[]> } {
  // Hint: loop over Object.entries(value). The column name is the key, or prefix + "." + key
  // when there's a prefix. Array.isArray(child) finds arrays. A child that's an object (and not
  // null, and not an array) needs the same treatment one level down: call flattenObject again
  // with the longer prefix and copy its cells and arrays into yours. Anything else is a cell.
  // An empty object {} then adds nothing at all, which is the rule.
  throw new Error("flattenObject isn't built yet");
}

/** Flattens every event into a parent table and one child table per array path. */
export function flattenEvents(events: Event[]): FlatTables {
  // Hint: first flatten every event and collect plain records: one per event for the parent,
  // and for each array path, one record per element with parent_id and index added. An element
  // that's an object is flattened with keepArrays = false; any other element goes in "value"
  // (an array element as JSON.stringify(element)).
  // Then build each table: gather every key seen (a Set helps), sort them, put "id" (or
  // "parent_id" and "index") first, and give every row every column, with null where missing.
  // Careful: 0, false and "" are real values, so use ?? null rather than || null.
  throw new Error("flattenEvents isn't built yet");
}
