// Events from the shop's checkout API, exactly as they arrived. You don't need to change this
// file. Everything here is made up: emails use example.com.

/** Any value JSON can hold. */
export type Json = string | number | boolean | null | Json[] | JsonObject;
export type JsonObject = { [key: string]: Json };

/** One event: always a unique string `id`, then any nested fields. */
export type Event = { id: string } & JsonObject;

export const sampleEvents: Event[] = [
  {
    id: "evt_001",
    type: "order_placed",
    customer: {
      id: 41,
      email: "maya@example.com",
      address: { city: "Leeds", postcode: "LS1 4AP" },
    },
    items: [
      { sku: "MUG-BLU", qty: 2, price_cents: 850 },
      { sku: "NB-A5", qty: 1, price_cents: 450 },
    ],
    tags: ["gift", "first_order"],
  },
  {
    id: "evt_002",
    type: "order_placed",
    customer: { id: 7, email: "sam@example.com" },
    items: [{ sku: "PEN-SET", qty: 3, price_cents: 450, discount: { code: "SPRING", pct: 10 } }],
    tags: [],
    meta: {},
  },
  {
    id: "evt_003",
    type: "order_cancelled",
    customer: { id: 41, email: "maya@example.com", address: { city: "Leeds", postcode: null } },
    reason: "changed_mind",
  },
];
