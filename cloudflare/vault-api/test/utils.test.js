import test from "node:test";
import assert from "node:assert/strict";
import { isValidEmail, normalizeEmail, normalizeSlug, normalizeTags, safeNextPath } from "../src/index.js";

test("normalizes email addresses before comparison", () => {
  assert.equal(normalizeEmail("  LICAT@example.com "), "licat@example.com");
  assert.equal(isValidEmail("licat@example.com"), true);
  assert.equal(isValidEmail("not-an-email"), false);
});

test("normalizes slugs to stable ASCII paths", () => {
  assert.equal(normalizeSlug("  Private Notes / 2026 "), "private-notes-2026");
  assert.equal(normalizeSlug("你好"), "");
});

test("normalizes tags and removes duplicates", () => {
  assert.deepEqual(normalizeTags("SEO, GEO, SEO,  AI agents "), ["SEO", "GEO", "AI agents"]);
  assert.equal(normalizeTags(Array.from({ length: 25 }, (_, index) => "tag-" + index)).length, 20);
});

test("only accepts same-site relative post-login paths", () => {
  assert.equal(safeNextPath("/account/"), "/account/");
  assert.equal(safeNextPath("/admin/knowledge/?tab=private"), "/admin/knowledge/?tab=private");
  assert.equal(safeNextPath("https://evil.example/"), "/account/");
  assert.equal(safeNextPath("//evil.example/"), "/account/");
  assert.equal(safeNextPath("/\\\\evil.example/"), "/account/");
  assert.equal(safeNextPath("/account/\\r\\nLocation: https://evil.example"), "/account/");
  assert.equal(safeNextPath("/account/\r\nLocation: https://evil.example"), "/account/");
});

