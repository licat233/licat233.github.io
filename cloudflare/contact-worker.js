// Cloudflare Worker for the static licat.xyz contact form.
// Requires EMAIL (send_email to a verified address) and TURNSTILE_SECRET (secret_text).
const HOME = "https://licat.xyz/";
const EMAIL_TO = "licat233@gmail.com";
const EMAIL_FROM = "contact@licat.xyz";
const permittedOrigins = new Set(["https://licat.xyz", "https://www.licat.xyz"]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SERVICE_LABELS = {
  "website-development": { zh: "企业官网搭建与多语言网站开发", en: "Business Website Development" },
  "custom-website-development": { zh: "独立站功能定制与业务系统开发", en: "Custom Website & Business System Development" },
  "website-operations": { zh: "独立站运营与网站内容维护", en: "Website Operations & Content Maintenance" },
  "website-optimization": { zh: "网站 SEO、GEO、性能与转化优化", en: "Website SEO, GEO, Performance & Conversion Optimization" },
  "advertising-management": { zh: "Google Ads 广告账户管理与代运营", en: "Google Ads Management" },
  "enterprise-ai-systems": { zh: "企业 AI 办公系统、知识库与 Agent 搭建", en: "Enterprise AI Systems, Knowledge Bases & Agents" }
};

export function safeServiceReturnPath(value, lang) {
  const fallback = lang === "en" ? "/en/services/" : "/services/";
  const path = String(value || "");
  if (!/^\/(?:en\/)?services(?:\/[a-z0-9-]+)?\/?$/.test(path) ||
      path.startsWith("//") || path.includes("\\") || /[\r\n]/.test(path)) {
    return fallback;
  }
  return path.endsWith("/") ? path : path + "/";
}

export function normalizeServiceInquiry(data) {
  const lang = data.lang === "en" ? "en" : "zh";
  const serviceKey = String(data.service || "").trim();
  const service = SERVICE_LABELS[serviceKey];
  const name = String(data.name || "").trim();
  const email = String(data.email || "").trim();
  const company = String(data.company || "").trim();
  const website = String(data.current_website || "").trim();
  const budget = String(data.budget || "").trim();
  const timeline = String(data.timeline || "").trim();
  const message = String(data.message || "").trim();
  const returnTo = safeServiceReturnPath(data.return_to, lang);

  if (!service || name.length < 1 || name.length > 100 ||
      email.length > 254 || !emailPattern.test(email) ||
      company.length > 120 || website.length > 500 ||
      budget.length > 100 || timeline.length > 100 ||
      message.length < 5 || message.length > 5000) {
    throw new Error("Invalid service inquiry");
  }
  if (website) {
    let parsed;
    try { parsed = new URL(website); } catch {
      throw new Error("Invalid website URL");
    }
    if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Invalid website URL");
  }

  return {
    service_key: serviceKey,
    service_title: service[lang],
    service_name_en: service.en,
    name,
    email,
    company,
    current_website: website,
    budget,
    timeline,
    message,
    lang,
    source_path: returnTo,
    return_to: returnTo
  };
}

async function handleServiceLead(request, env) {
  const origin = request.headers.get("Origin");
  if (!origin || !permittedOrigins.has(origin)) {
    return new Response("Forbidden", { status: 403 });
  }
  const type = request.headers.get("content-type") || "";
  if (!type.startsWith("application/x-www-form-urlencoded") &&
      !type.startsWith("multipart/form-data")) {
    return new Response("Unsupported media type", { status: 415 });
  }
  const size = Number(request.headers.get("content-length") || 0);
  if (size > 20000) return new Response("Request too large", { status: 413 });

  let data;
  try { data = await request.formData(); } catch {
    return new Response("Invalid form", { status: 400 });
  }
  const lang = data.get("lang") === "en" ? "en" : "zh";
  const fallback = lang === "en" ? "/en/services/" : "/services/";
  const returnTo = safeServiceReturnPath(data.get("return_to"), lang);
  const token = String(data.get("cf-turnstile-response") || "");
  if (data.get("website")) return goService(returnTo, "sent");

  let lead;
  try { lead = normalizeServiceInquiry(Object.fromEntries(data.entries())); }
  catch { return goService(fallback, "error"); }
  if (token.length < 10 || token.length > 2048) return goService(lead.return_to, "error");

  let checked;
  try {
    const body = new FormData();
    body.set("secret", env.TURNSTILE_SECRET);
    body.set("response", token);
    body.set("remoteip", request.headers.get("CF-Connecting-IP") || "");
    const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST", body
    });
    checked = verify.ok && (await verify.json()).success === true;
  } catch { checked = false; }
  if (!checked) return goService(returnTo, "error");

  const store = Promise.resolve().then(() => {
    if (!env.VAULT_DB) throw new Error("Service inquiry storage is unavailable");
    const now = new Date().toISOString();
    return env.VAULT_DB.prepare(
      "INSERT INTO service_leads (id, service_key, service_title, name, email, company, current_website, budget, timeline, message, lang, source_path, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?, ?)"
    ).bind(
      crypto.randomUUID(), lead.service_key, lead.service_title, lead.name, lead.email,
      lead.company, lead.current_website, lead.budget, lead.timeline, lead.message,
      lead.lang, lead.source_path, now, now
    ).run();
  });

  const notify = env.EMAIL.send({
    from: EMAIL_FROM,
    to: EMAIL_TO,
    replyTo: lead.email,
    subject: "Licat.xyz | Service inquiry: " + lead.service_name_en,
    text: [
      "A new service inquiry was submitted on licat.xyz.",
      "Service: " + lead.service_name_en,
      "Name: " + lead.name,
      "Reply email: " + lead.email,
      "Company: " + lead.company,
      "Current website: " + lead.current_website,
      "Budget: " + lead.budget,
      "Timeline: " + lead.timeline,
      "Language: " + lead.lang,
      "Source page: " + lead.source_path,
      "",
      "Message:",
      lead.message
    ].join("\n")
  });

  const [stored, mailed] = await Promise.allSettled([store, notify]);
  if (stored.status === "rejected") console.error("Service inquiry storage failed");
  if (mailed.status === "rejected") console.error("Service inquiry email failed");
  if (stored.status === "rejected" && mailed.status === "rejected") {
    return goService(lead.return_to, "error");
  }
  return goService(lead.return_to, "sent");
}


function go(lang, status) {
  const base = lang === "en" ? "https://licat.xyz/en/" : HOME;
  return Response.redirect(base + "#contact-" + status, 303);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/health" && request.method === "GET") {
      return Response.json({ status: "ok", service: "licat-contact" });
    }
    if (url.pathname === "/service-lead" && request.method === "POST") {
      return handleServiceLead(request, env);
    }
    if (url.pathname !== "/submit" || request.method !== "POST") {
      return new Response("Not Found", { status: 404 });
    }

    const origin = request.headers.get("Origin");
    if (!origin || !permittedOrigins.has(origin)) {
      return new Response("Forbidden", { status: 403 });
    }
    const type = request.headers.get("content-type") || "";
    if (!type.startsWith("application/x-www-form-urlencoded") &&
        !type.startsWith("multipart/form-data")) {
      return new Response("Unsupported media type", { status: 415 });
    }
    const size = Number(request.headers.get("content-length") || 0);
    if (size > 20000) return new Response("Request too large", { status: 413 });

    let data;
    try { data = await request.formData(); } catch {
      return new Response("Invalid form", { status: 400 });
    }
    const lang = data.get("lang") === "en" ? "en" : "zh";
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const token = String(data.get("cf-turnstile-response") || "");
    if (data.get("website")) return go(lang, "sent");
    if (name.length < 1 || name.length > 100 ||
        email.length > 254 || !emailPattern.test(email) ||
        message.length < 5 || message.length > 5000 ||
        token.length < 10 || token.length > 2048) {
      return go(lang, "error");
    }

    let checked;
    try {
      const body = new FormData();
      body.set("secret", env.TURNSTILE_SECRET);
      body.set("response", token);
      body.set("remoteip", request.headers.get("CF-Connecting-IP") || "");
      const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST", body
      });
      checked = verify.ok && (await verify.json()).success === true;
    } catch { checked = false; }
    if (!checked) return go(lang, "error");

    try {
      await env.EMAIL.send({
        from: EMAIL_FROM,
        to: EMAIL_TO,
        replyTo: email,
        subject: "Licat.xyz | New contact message",
        text: [
          "A new contact message was submitted on licat.xyz.",
          "Name: " + name,
          "Reply email: " + email,
          "Language: " + lang,
          "",
          "Message:",
          message
        ].join("\n")
      });
      return go(lang, "sent");
    } catch (err) {
      console.error("Contact email delivery failed", err?.code || "unknown");
      return go(lang, "error");
    }
  }
};
