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

function safeServiceReturnPath(value, lang) {
  const fallback = lang === "en" ? "/en/services/" : "/services/";
  const path = String(value || "");
  if (!/^\/(?:en\/)?services(?:\/[a-z0-9-]+)?\/?$/.test(path) ||
      path.startsWith("//") || path.includes("\\") || /[\r\n]/.test(path)) {
    return fallback;
  }
  return path.endsWith("/") ? path : path + "/";
}

function goService(path, status) {
  const target = new URL(path, HOME);
  target.searchParams.set("inquiry", status);
  target.hash = "service-contact";
  return Response.redirect(target.href, 303);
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
  const returnTo = safeServiceReturnPath(data.get("return_to"), lang);
  const serviceKey = String(data.get("service") || "").trim();
  const service = SERVICE_LABELS[serviceKey];
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const company = String(data.get("company") || "").trim();
  const website = String(data.get("current_website") || "").trim();
  const budget = String(data.get("budget") || "").trim();
  const timeline = String(data.get("timeline") || "").trim();
  const message = String(data.get("message") || "").trim();
  const token = String(data.get("cf-turnstile-response") || "");

  if (data.get("website")) return goService(returnTo, "sent");
  if (!service || name.length < 1 || name.length > 100 ||
      email.length > 254 || !emailPattern.test(email) ||
      company.length > 120 || website.length > 500 ||
      budget.length > 100 || timeline.length > 100 ||
      message.length < 5 || message.length > 5000 ||
      token.length < 10 || token.length > 2048) {
    return goService(returnTo, "error");
  }
  if (website) {
    let parsed;
    try { parsed = new URL(website); } catch {
      return goService(returnTo, "error");
    }
    if (!["http:", "https:"].includes(parsed.protocol)) return goService(returnTo, "error");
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
  if (!checked) return goService(returnTo, "error");

  const lead = {
    service_key: serviceKey,
    service_title: service[lang],
    name,
    email,
    company,
    current_website: website,
    budget,
    timeline,
    message,
    lang,
    source_path: returnTo
  };

  const store = fetch("https://service-api.licat.xyz/internal/service-leads", {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + env.SERVICE_LEADS_TOKEN,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(lead)
  }).then(async response => {
    if (!response.ok) throw new Error("lead storage returned " + response.status);
  });

  const notify = env.EMAIL.send({
    from: EMAIL_FROM,
    to: EMAIL_TO,
    replyTo: email,
    subject: "Licat.xyz | Service inquiry: " + service.en,
    text: [
      "A new service inquiry was submitted on licat.xyz.",
      "Service: " + service.en,
      "Name: " + name,
      "Reply email: " + email,
      "Company: " + company,
      "Current website: " + website,
      "Budget: " + budget,
      "Timeline: " + timeline,
      "Language: " + lang,
      "Source page: " + returnTo,
      "",
      "Message:",
      message
    ].join("\n")
  });

  const [stored, mailed] = await Promise.allSettled([store, notify]);
  if (stored.status === "rejected") console.error("Service inquiry storage failed");
  if (mailed.status === "rejected") console.error("Service inquiry email failed");
  if (stored.status === "rejected" && mailed.status === "rejected") {
    return goService(returnTo, "error");
  }
  return goService(returnTo, "sent");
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
