import assert from "node:assert/strict";
import { test } from "node:test";

import { LINE } from "./main.ts";

test("tagline is non-empty", () => {
  assert.ok(LINE.trim().length > 0);
});

test("tagline is under 140 characters", () => {
  assert.ok(LINE.length < 140, `length was ${LINE.length}`);
});

test("tagline is a single line", () => {
  assert.equal(LINE.includes("\n"), false);
  assert.equal(LINE.includes("\r"), false);
});

test("tagline mentions make.fun", () => {
  assert.ok(LINE.includes("make.fun"));
});
