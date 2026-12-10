# EngiTrail data challenge: Flatten nested JSON events into tables

A practice challenge from the [EngiTrail](https://engitrail.com) data track. Level: **Beginner**.
Interview type: **coding**.

## The problem

A shop's checkout API sends events as nested JSON: a customer object inside the event, an address
inside the customer, and a list of items. The analysts want them in tables they can load into a
spreadsheet or a database. Last time someone tried, every new field broke the import, because the
columns came out in a different order each day.

Build `flattenEvents(events)` in `src/flatten.ts` (with the helper `flattenObject` if you like). It
returns `{ parent, children }`, where each table is `{ columns, rows }`: `columns` is the list of
column names in order, and each row is an object with **exactly** those keys. The sample events are
in `src/events.ts`.

**The parent table** has one row per event, in the input order.

- Nested object keys are joined with dots: `{ customer: { address: { city: "Leeds" } } }` becomes
  the column `customer.address.city`.
- Strings, numbers, `true`/`false` and `null` are kept as they are. `0`, `false` and `""` are real
  values, not missing ones.
- The columns are every column seen in **any** event. A row without a field gets `null` there.
- `id` is always the first column. The rest are sorted with JavaScript's default `sort()`, which
  compares character codes: capitals come before lower case, and `.` comes before `_` and letters.
  So the columns are the same whatever order the events come in.
- An empty object `{}` adds no columns: it has no fields to show.

**Child tables:** an array is never a parent column. Each array path gets its own child table in
`children`, named by its dotted path (`items`, `order.items`). Each element of the array is one row:

- `parent_id` (the event's `id`) and `index` (its 0-based position in the array) are the first two
  columns, then the other columns sorted the same way, with `null` where missing.
- An element that's an object is flattened with dots, like the parent. An element that's a plain
  value (string, number, boolean or `null`) goes in a column called `value`.
- An empty array adds no rows, but its child table still exists (with `parent_id` and `index`).
- Rows keep the event order, then the array order. Child tables don't nest: an array **inside** an
  array element (an element that's itself an array, or an array field of an element) is stored as
  JSON text with `JSON.stringify`, for example `"[16,18]"`.

You can assume every event has a unique string `id`, keys never contain a dot, and array elements
never have keys called `parent_id`, `index` or `value`.

## Constraints

- Work in `src/flatten.ts`. Don't change `src/events.ts` or the exported names and types.
- Don't change the input events: callers reuse them.
- Use plain TypeScript and Node: no extra packages.
- Don't write in column names or values: EngiTrail checks the rules with other events.

## Done means

- Nested objects become dotted columns, and every row has every column, with `null` where missing.
- `id` comes first and the other columns are sorted, so the column set is stable.
- Each array path has its own child table keyed by `parent_id` and `index`, and plain values go in
  `value`.
- Empty objects, empty arrays and arrays inside arrays are handled as stated.
- The starter tests and the template's own tests pass, and `npm run typecheck` is clean.

## Getting started

New to this? You need [Node.js](https://nodejs.org) 22.18 or newer. Then:

```sh
npm ci
npm test            # the starter tests fail until you build flattenEvents
npm run typecheck
```

1. On GitHub, click **Use this template** to make your own copy of this repository.
2. In EngiTrail, open the challenge and connect your copy.
3. Plan your approach on the challenge's Plan board, then build it on the branch EngiTrail
   creates and open a pull request.

When you submit, EngiTrail runs these tests plus extra checks of the same rules on the commit you
submit. Their code isn't shown, so build to the rules above rather than to the tests.
