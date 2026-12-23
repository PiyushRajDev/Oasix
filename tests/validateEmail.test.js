import assert from "node:assert/strict";
import { test } from "node:test";

import { validateEmail } from "../src/utils/validateEmail.js";

const accepted = ["asha@brand.in", "a.b+reels@sub.brand.co.in", "x_1@brand-name.com"];
const rejected = [
  "", "no-at.com", "two@@brand.in", "a b@brand.in", ".dot@brand.in", "dots..x@brand.in",
  "a@localhost", "a@-brand.in", "a@brand..in", "a@brand.i", "a@brand.123",
  `${"x".repeat(65)}@brand.in`, "a+b+c@brand.in",
];

test("accepts ordinary work addresses", () => {
  for (const email of accepted) assert.equal(validateEmail(email).valid, true, email);
});

test("rejects malformed addresses, always with a reason", () => {
  for (const email of rejected) {
    const result = validateEmail(email);
    assert.equal(result.valid, false, email);
    assert.ok(result.reason);
  }
});

test("rejects disposable providers and their subdomains, but not lookalikes", () => {
  assert.equal(validateEmail("a@mailinator.com").valid, false);
  assert.equal(validateEmail("a@inbox.mailinator.com").valid, false);
  assert.equal(validateEmail("a@notmailinator.com").valid, true);
});
