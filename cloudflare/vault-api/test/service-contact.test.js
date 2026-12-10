import test from "node:test";
import assert from "node:assert/strict";
import { normalizeServiceInquiry, safeServiceReturnPath } from "../../contact-worker.js";

test("service return paths stay inside the services section", () => {
  assert.equal(safeServiceReturnPath("/services/website-development/", "zh"), "/services/website-development/");
  assert.equal(safeServiceReturnPath("/en/services/enterprise-ai-systems", "en"), "/en/services/enterprise-ai-systems/");
  assert.equal(safeServiceReturnPath("https://evil.example/", "en"), "/en/services/");
  assert.equal(safeServiceReturnPath("/admin/leads/", "zh"), "/services/");
});

test("normalizes a valid bilingual service inquiry", () => {
  const lead = normalizeServiceInquiry({
    service: "website-development",
    lang: "en",
    name: "Alex",
    email: "alex@example.com",
    company: "Example Co",
    current_website: "https://example.com",
    budget: "Not sure",
    timeline: "Next quarter",
    message: "We need a multilingual company website.",
    return_to: "/en/services/website-development/"
  });
  assert.equal(lead.service_title, "Business Website Development");
  assert.equal(lead.source_path, "/en/services/website-development/");
  assert.equal(lead.email, "alex@example.com");
});

test("rejects invalid service inquiry data", () => {
  assert.throws(() => normalizeServiceInquiry({
    service: "unknown",
    name: "Alex",
    email: "not-an-email",
    message: "Hi"
  }));
  assert.throws(() => normalizeServiceInquiry({
    service: "website-development",
    name: "Alex",
    email: "alex@example.com",
    current_website: "javascript:alert(1)",
    message: "We need a website."
  }));
});
