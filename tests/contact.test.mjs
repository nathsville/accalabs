import test from "node:test";
import assert from "node:assert/strict";
import { validateContact, formatContact, normalizeEmailEnv } from "../lib/contact.mjs";

test("normalizes sender and recipient values pasted from env settings", () => {
  assert.equal(normalizeEmailEnv("accalabs <onboarding@resend.dev>"), "onboarding@resend.dev");
  assert.equal(normalizeEmailEnv(' "accalabs <hello@accalabs.com>" '), "hello@accalabs.com");
  assert.equal(normalizeEmailEnv("onboarding@resend.dev"), "onboarding@resend.dev");
  assert.equal(normalizeEmailEnv("accalabs onboarding@resend.dev"), "onboarding@resend.dev");
  assert.equal(normalizeEmailEnv("not an email"), "");
  assert.equal(normalizeEmailEnv(undefined), "");
});

test("validates and trims a contact request", () => {
  const result = validateContact({ name: " Test User ", email: "test@example.com", message: " Hello " });
  assert.equal(result.ok, true);
  assert.equal(result.fields.name, "Test User");
  assert.equal(result.fields.message, "Hello");
  assert.equal(result.spam, false);
  assert.match(formatContact(result.fields), /Email: test@example.com/);
});

test("rejects missing fields, invalid values and header injection", () => {
  for (const input of [null, [], {}, { name: "A", email: "bad" }, { name: "A\nB", email: "a@b.ch" }, { name: {}, email: "a@b.ch" }]) {
    assert.equal(validateContact(input).ok, false);
  }
});

test("rejects oversized content", () => {
  assert.equal(validateContact({ name: "A", email: "a@b.ch", message: "x".repeat(5001) }).ok, false);
});

test("marks honeypot submissions as spam", () => {
  const result = validateContact({ name: "A", email: "a@b.ch", website: "spam" });
  assert.equal(result.ok, true);
  assert.equal(result.spam, true);
});
