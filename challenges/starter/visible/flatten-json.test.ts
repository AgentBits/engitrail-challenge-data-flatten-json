import { expect, it } from "vitest";
import { flattenEvents } from "../../../src/flatten";
import { sampleEvents } from "../../../src/events";

it("flattenEvents builds the parent table with dotted, sorted columns", () => {
  expect(flattenEvents(sampleEvents).parent).toEqual({
    columns: [
      "id",
      "customer.address.city",
      "customer.address.postcode",
      "customer.email",
      "customer.id",
      "reason",
      "type",
    ],
    rows: [
      {
        id: "evt_001",
        "customer.address.city": "Leeds",
        "customer.address.postcode": "LS1 4AP",
        "customer.email": "maya@example.com",
        "customer.id": 41,
        reason: null,
        type: "order_placed",
      },
      {
        id: "evt_002",
        "customer.address.city": null,
        "customer.address.postcode": null,
        "customer.email": "sam@example.com",
        "customer.id": 7,
        reason: null,
        type: "order_placed",
      },
      {
        id: "evt_003",
        "customer.address.city": "Leeds",
        "customer.address.postcode": null,
        "customer.email": "maya@example.com",
        "customer.id": 41,
        reason: "changed_mind",
        type: "order_cancelled",
      },
    ],
  });
});

it("flattenEvents turns the items array into a child table keyed by parent and index", () => {
  expect(flattenEvents(sampleEvents).children.items).toEqual({
    columns: ["parent_id", "index", "discount.code", "discount.pct", "price_cents", "qty", "sku"],
    rows: [
      {
        parent_id: "evt_001",
        index: 0,
        "discount.code": null,
        "discount.pct": null,
        price_cents: 850,
        qty: 2,
        sku: "MUG-BLU",
      },
      {
        parent_id: "evt_001",
        index: 1,
        "discount.code": null,
        "discount.pct": null,
        price_cents: 450,
        qty: 1,
        sku: "NB-A5",
      },
      {
        parent_id: "evt_002",
        index: 0,
        "discount.code": "SPRING",
        "discount.pct": 10,
        price_cents: 450,
        qty: 3,
        sku: "PEN-SET",
      },
    ],
  });
});

it("flattenEvents puts plain values from an array in a value column", () => {
  expect(flattenEvents(sampleEvents).children.tags).toEqual({
    columns: ["parent_id", "index", "value"],
    rows: [
      { parent_id: "evt_001", index: 0, value: "gift" },
      { parent_id: "evt_001", index: 1, value: "first_order" },
    ],
  });
});
