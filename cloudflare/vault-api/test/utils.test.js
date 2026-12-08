import test from "node:test";
import assert from "node:assert/strict";
import { isValidEmail, normalizeEmail, normalizeSlug, normalizeTags, safeNextPath, safeServiceReturnPath, normalizeServiceLead } from "../src/index.js";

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

test("only accepts local service return paths", () => {
  assert.equal(safeServiceReturnPath("/services/website-development/"), "/services/website-development/");
  assert.equal(safeServiceReturnPath("/en/services/enterprise-ai-systems"), "/en/services/enterprise-ai-systems/");
  assert.equal(safeServiceReturnPath("https://evil.example/"), "/services/");
  assert.equal(safeServiceReturnPath("//evil.example/services/"), "/services/");
  assert.equal(safeServiceReturnPath("/admin/leads/"), "/services/");
});

test("normalizes service inquiry data and validates required fields", () => {
  const lead = normalizeServiceLead({
    service_key: "website-development",
    service_title: "Business Website Development",
    name: "Alex",
    email: "  ALEX@example.com ",
    company: "Example Co",
    current_website: "https://example.com",
    budget: "Not sure",
    timeline: "Next quarter",
    message: "We need a multilingual company website.",
    lang: "en",
    source_path: "/en/services/website-development/"
  });
  assert.equal(lead.email, "alex@example.com");
  assert.equal(lead.source_path, "/en/services/website-development/");
  assert.throws(() => normalizeServiceLead({ service_key: "unknown", email: "bad" }));
});
