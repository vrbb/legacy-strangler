import { overflow } from "./overflow.ts";
import test from "node:test";
import assert from "node:assert/strict";

test("overflow returns demand above capacity", () => {
  assert.equal(overflow(15,12), 3);
});

test("overflow returns 0 when demand fits capacity", () => {
  assert.equal(overflow(12, 15), 0);
});

test("overflow returns 0 when demand is equal capacity", () => {
  assert.equal(overflow(12, 12), 0);
});
