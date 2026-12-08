const SITE_ORIGIN = "https://licat.xyz";
const ALLOWED_ORIGINS = new Set([SITE_ORIGIN, "https://www.licat.xyz"]);
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTENT_TYPES = new Set(["note", "article", "skill", "prompt", "guide", "resource"]);
const LANGUAGES = new Set(["zh", "en"]);
const SERVICE_KEYS = new Set([
  "website-development",
  "custom-website-development",
  "website-operations",
  "website-optimization",
  "advertising-management",
  "enterprise-ai-systems"
]);
const MAX_BODY_LENGTH = 200000;
const MAX_FILE_SIZE = 25 * 1024 * 1024;
const MIME_BY_EXTENSION = {
  pdf: "application/pdf",
  json: "application/json",
  zip: "application/zip",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  txt: "text/plain",
  md: "text/markdown",
  csv: "text/csv",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif"
};
const ALLOWED_FILE_TYPES = new Set([
  "application/pdf",
  "application/json",
  "application/zip",
  "application/x-zip-compressed",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "text/plain",
  "text/markdown",
  "text/csv",
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif"
]);

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

export function isValidEmail(value) {
  const email = normalizeEmail(value);
  return email.length <= 254 && EMAIL_PATTERN.test(email);
}

export function normalizeSlug(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function normalizeTags(value) {
  const values = Array.isArray(value) ? value : String(value || "").split(",");
  return [...new Set(values
    .map(item => String(item).trim().replace(/\s+/g, " ").slice(0, 40))
    .filter(Boolean))].slice(0, 20);
}

export function safeNextPath(value) {
  const path = String(value || "");
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\") || /[\r\n]/.test(path)) {
    return "/account/";
  }
  return path;
}

export function safeServiceReturnPath(value, lang = "zh") {
  const fallback = lang === "en" ? "/en/services/" : "/services/";
  const path = String(value || "");
  if (!/^\/(?:en\/)?services(?:\/[a-z0-9-]+)?\/?$/.test(path) ||
      path.startsWith("//") || path.includes("\\") || /[\r\n]/.test(path)) {
    return fallback;
  }
  return path.endsWith("/") ? path : path + "/";
}

export function normalizeServiceLead(data) {
  const serviceKey = String(data?.service_key || "").trim();
  const serviceTitle = String(data?.service_title || "").trim().slice(0, 180);
  const name = String(data?.name || "").trim();
  const email = normalizeEmail(data?.email);
  const company = String(data?.company || "").trim().slice(0, 120);
  const website = String(data?.current_website || "").trim().slice(0, 500);
  const budget = String(data?.budget || "").trim().slice(0, 100);
  const timeline = String(data?.timeline || "").trim().slice(0, 100);
  const message = String(data?.message || "").trim();
  const lang = LANGUAGES.has(data?.lang) ? data.lang : "zh";
  const sourcePath = safeServiceReturnPath(data?.source_path, lang);

  if (!SERVICE_KEYS.has(serviceKey)) throw new HttpError(400, "Choose a valid service");
  if (!serviceTitle) throw new HttpError(400, "Service title is required");
  if (!name || name.length > 100) throw new HttpError(400, "Enter your name");
  if (!isValidEmail(email)) throw new HttpError(400, "Enter a valid email address");
  if (message.length < 5 || message.length > 5000) throw new HttpError(400, "Message must be between 5 and 5000 characters");
  if (website) {
    let parsed;
    try { parsed = new URL(website); } catch { throw new HttpError(400, "Enter a valid website URL"); }
    if (!["http:", "https:"].includes(parsed.protocol)) throw new HttpError(400, "Enter a valid website URL");
  }

  return {
    service_key: serviceKey,
    service_title: serviceTitle,
    name,
    email,
    company,
    current_website: website,
    budget,
    timeline,
    message,
    lang,
    source_path: sourcePath
  };
}

function responseHeaders(origin, contentType = "application/json; charset=utf-8") {
  const headers = new Headers({
    "Content-Type": contentType,
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "same-origin",
    "Vary": "Origin"
  });
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Credentials", "true");
    headers.set("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS");
    headers.set("Access-Control-Allow-Headers", "Content-Type, X-Requested-With");
    headers.set("Access-Control-Max-Age", "600");
  }
  return headers;
}

function json(data, status = 200, origin = "") {
  return new Response(JSON.stringify(data), {
    status,
    headers: responseHeaders(origin)
  });
}

function requireAllowedOrigin(request) {
  const origin = request.headers.get("Origin");
  if (!origin || !ALLOWED_ORIGINS.has(origin)) {
    throw new HttpError(403, "Origin not allowed");
  }
}

async function readJson(request) {
  const type = request.headers.get("Content-Type") || "";
  if (!type.toLowerCase().includes("application/json")) {
    throw new HttpError(415, "Expected application/json");
  }
  const length = Number(request.headers.get("Content-Length") || 0);
  if (length > 250000) throw new HttpError(413, "Request too large");
  try {
    return await request.json();
  } catch {
    throw new HttpError(400, "Invalid JSON");
  }
}

async function requireUser(ctx, env) {
  if (!ctx.access || typeof ctx.access.getIdentity !== "function") {
    throw new HttpError(401, "Sign in required");
  }
  if (!env.DB) throw new HttpError(503, "Knowledge database is not configured");
  const identity = await ctx.access.getIdentity();
  const email = normalizeEmail(identity?.email);
  if (!isValidEmail(email)) throw new HttpError(401, "Verified email is required");

  const now = new Date().toISOString();
  const ownerEmail = normalizeEmail(env.OWNER_EMAIL);
  const isOwner = Boolean(ownerEmail && email === ownerEmail);
  await env.DB.prepare(
    "INSERT OR IGNORE INTO users (id, email, display_name, role, status, created_at, updated_at) VALUES (?, ?, ?, ?, 'active', ?, ?)"
  ).bind(
    crypto.randomUUID(),
    email,
    String(identity?.name || "").slice(0, 120),
    isOwner ? "owner" : "member",
    now,
    now
  ).run();

  if (isOwner) {
    await env.DB.prepare("UPDATE users SET role = 'owner', updated_at = ? WHERE email = ?")
      .bind(now, email).run();
  }

  const user = await env.DB.prepare(
    "SELECT id, email, display_name, role, status, created_at FROM users WHERE email = ?"
  ).bind(email).first();

  if (!user || user.status !== "active") throw new HttpError(403, "Account is disabled");
  return user;
}

function canManage(user) {
  return user.role === "owner" || user.role === "admin";
}

async function requireManager(ctx, env, knownUser) {
  const user = knownUser || await requireUser(ctx, env);
  if (!canManage(user)) throw new HttpError(403, "Administrator access required");
  return user;
}

async function hasVipAccess(user, env) {
  if (canManage(user)) return true;
  const now = new Date().toISOString();
  const entitlement = await env.DB.prepare(
    "SELECT id FROM entitlements WHERE user_id = ? AND entitlement_type = 'vip' AND entitlement_key = 'vip' AND status = 'active' AND starts_at <= ? AND (ends_at IS NULL OR ends_at > ?) LIMIT 1"
  ).bind(user.id, now, now).first();
  return Boolean(entitlement);
}

async function requireVip(ctx, env) {
  const user = await requireUser(ctx, env);
  if (!(await hasVipAccess(user, env))) throw new HttpError(403, "An active VIP entitlement is required");
  return user;
}

async function getAssets(env, knowledgeId) {
  const result = await env.DB.prepare(
    "SELECT id, filename, content_type, size_bytes, created_at FROM assets WHERE knowledge_id = ? ORDER BY created_at ASC"
  ).bind(knowledgeId).all();
  return result.results || [];
}

async function getKnowledge(env, id) {
  return env.DB.prepare(
    "SELECT id, slug, title, summary, category, tags_json, body_md, content_type, lang, access_scope, status, allow_preview, source_item_id, owner_user_id, published_at, created_at, updated_at FROM knowledge_items WHERE id = ?"
  ).bind(id).first();
}

async function writeAudit(env, actorId, action, targetType, targetId, metadata = {}) {
  await env.DB.prepare(
    "INSERT INTO audit_events (id, actor_user_id, action, target_type, target_id, metadata_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
  ).bind(
    crypto.randomUUID(),
    actorId,
    action,
    targetType,
    targetId || "",
    JSON.stringify(metadata),
    new Date().toISOString()
  ).run();
}

function contentPayload(data, requireTitle = true) {
  const title = String(data?.title || "").trim();
  const summary = String(data?.summary || "").trim();
  const body = String(data?.body_md || "");
  const lang = LANGUAGES.has(data?.lang) ? data.lang : "zh";
  const contentType = CONTENT_TYPES.has(data?.content_type) ? data.content_type : "note";
  const category = String(data?.category || "").trim().slice(0, 80);
  const tagsJson = JSON.stringify(normalizeTags(data?.tags));
  const slug = normalizeSlug(data?.slug);
  if (requireTitle && (!title || title.length > 180)) throw new HttpError(400, "Title is required (maximum 180 characters)");
  if (summary.length > 500) throw new HttpError(400, "Summary is too long");
  if (body.length > MAX_BODY_LENGTH) throw new HttpError(413, "Markdown content is too large");
  return {
    title,
    summary,
    body_md: body,
    category,
    tags_json: tagsJson,
    lang,
    content_type: contentType,
    slug: slug || ("note-" + crypto.randomUUID().slice(0, 8))
  };
}

async function createKnowledge(request, env, user, origin) {
  requireAllowedOrigin(request);
  const payload = contentPayload(await readJson(request));
  const now = new Date().toISOString();
  const id = crypto.randomUUID();
  try {
    await env.DB.prepare(
      "INSERT INTO knowledge_items (id, slug, title, summary, category, tags_json, body_md, content_type, lang, access_scope, status, allow_preview, source_item_id, owner_user_id, published_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'private', 'draft', 0, NULL, ?, NULL, ?, ?)"
    ).bind(id, payload.slug, payload.title, payload.summary, payload.category, payload.tags_json, payload.body_md, payload.content_type, payload.lang, user.id, now, now).run();
  } catch {
    throw new HttpError(409, "A private note with this slug and language already exists");
  }
  await writeAudit(env, user.id, "knowledge.created", "knowledge", id, { scope: "private", status: "draft" });
  return json({ id, slug: payload.slug, status: "draft", access_scope: "private" }, 201, origin);
}

async function updateKnowledge(request, env, user, id, origin) {
  requireAllowedOrigin(request);
  const current = await getKnowledge(env, id);
  if (!current) throw new HttpError(404, "Knowledge item not found");
  const payload = contentPayload(await readJson(request));
  const version = await env.DB.prepare(
    "SELECT COALESCE(MAX(version_number), 0) + 1 AS next_version FROM knowledge_versions WHERE knowledge_id = ?"
  ).bind(id).first();
  const now = new Date().toISOString();
  const snapshot = JSON.stringify({
    title: current.title,
    slug: current.slug,
    summary: current.summary,
    category: current.category,
    tags_json: current.tags_json,
    body_md: current.body_md,
    content_type: current.content_type,
    lang: current.lang,
    access_scope: current.access_scope,
    status: current.status
  });
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO knowledge_versions (id, knowledge_id, version_number, snapshot_json, changed_by, created_at) VALUES (?, ?, ?, ?, ?, ?)"
    ).bind(crypto.randomUUID(), id, version.next_version, snapshot, user.id, now),
    env.DB.prepare(
      "UPDATE knowledge_items SET slug = ?, title = ?, summary = ?, category = ?, tags_json = ?, body_md = ?, content_type = ?, lang = ?, updated_at = ? WHERE id = ?"
    ).bind(payload.slug, payload.title, payload.summary, payload.category, payload.tags_json, payload.body_md, payload.content_type, payload.lang, now, id)
  ]);
  await writeAudit(env, user.id, "knowledge.updated", "knowledge", id, { version: version.next_version });
  return json({ id, slug: payload.slug, updated_at: now }, 200, origin);
}

async function publishVipCopy(env, user, sourceId, origin) {
  const source = await getKnowledge(env, sourceId);
  if (!source) throw new HttpError(404, "Knowledge item not found");
  if (source.access_scope !== "private") throw new HttpError(400, "Only a private source can be published as a VIP copy");

  const existing = await env.DB.prepare(
    "SELECT id FROM knowledge_items WHERE slug = ? AND lang = ? AND access_scope = 'vip' LIMIT 1"
  ).bind(source.slug, source.lang).first();
  if (existing) throw new HttpError(409, "A VIP publication with this slug and language already exists");

  const now = new Date().toISOString();
  const copyId = crypto.randomUUID();
  await env.DB.prepare(
    "INSERT INTO knowledge_items (id, slug, title, summary, category, tags_json, body_md, content_type, lang, access_scope, status, allow_preview, source_item_id, owner_user_id, published_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'vip', 'published', 0, ?, ?, ?, ?, ?)"
  ).bind(
    copyId, source.slug, source.title, source.summary, source.category, source.tags_json, source.body_md, source.content_type,
    source.lang, source.id, user.id, now, now, now
  ).run();

  const copiedKeys = [];
  try {
    const sourceAssets = await env.DB.prepare(
      "SELECT id, filename, content_type, size_bytes, object_key FROM assets WHERE knowledge_id = ?"
    ).bind(sourceId).all();

    if ((sourceAssets.results || []).length && !env.ASSETS) {
      throw new HttpError(503, "Private file storage is not configured");
    }

    for (const asset of sourceAssets.results || []) {
      const object = await env.ASSETS.get(asset.object_key);
      if (!object) continue;
      const objectKey = "vip/" + copyId + "/" + crypto.randomUUID();
      await env.ASSETS.put(objectKey, object.body, {
        httpMetadata: object.httpMetadata,
        customMetadata: object.customMetadata
      });
      copiedKeys.push(objectKey);
      await env.DB.prepare(
        "INSERT INTO assets (id, knowledge_id, object_key, filename, content_type, size_bytes, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
      ).bind(
        crypto.randomUUID(), copyId, objectKey, asset.filename, asset.content_type,
        asset.size_bytes, user.id, now
      ).run();
    }
  } catch (error) {
    for (const key of copiedKeys) await env.ASSETS.delete(key);
    await env.DB.prepare("DELETE FROM assets WHERE knowledge_id = ?").bind(copyId).run();
    await env.DB.prepare("DELETE FROM knowledge_items WHERE id = ?").bind(copyId).run();
    throw error instanceof HttpError ? error : new HttpError(500, "Could not copy publication assets");
  }

  await writeAudit(env, user.id, "knowledge.vip_published", "knowledge", copyId, { source_id: sourceId });
  return json({ id: copyId, slug: source.slug, lang: source.lang, access_scope: "vip", status: "published" }, 201, origin);
}

async function uploadAsset(request, env, user, knowledgeId, origin) {
  requireAllowedOrigin(request);
  if (!env.ASSETS) throw new HttpError(503, "Private file storage is not configured");
  const knowledge = await getKnowledge(env, knowledgeId);
  if (!knowledge) throw new HttpError(404, "Knowledge item not found");
  let form;
  try {
    form = await request.formData();
  } catch {
    throw new HttpError(400, "Invalid file upload");
  }
  const file = form.get("file");
  if (!(file instanceof File)) throw new HttpError(400, "Choose a file to upload");
  if (!file.size || file.size > MAX_FILE_SIZE) throw new HttpError(413, "Files must be smaller than 25 MB");
  const filename = String(file.name || "download").replace(/[\\/\u0000-\u001f\u007f]/g, "_").slice(0, 180);
  const browserType = String(file.type || "").toLowerCase();
  const extension = filename.includes(".") ? filename.split(".").pop().toLowerCase() : "";
  const contentType = ALLOWED_FILE_TYPES.has(browserType) ? browserType : (MIME_BY_EXTENSION[extension] || browserType);
  if (!ALLOWED_FILE_TYPES.has(contentType)) throw new HttpError(415, "This file type is not supported");
  const id = crypto.randomUUID();
  const objectKey = (knowledge.access_scope === "vip" ? "vip/" : "private/") + knowledgeId + "/" + id;
  const now = new Date().toISOString();

  await env.ASSETS.put(objectKey, file.stream(), {
    httpMetadata: { contentType },
    customMetadata: { originalName: filename }
  });
  try {
    await env.DB.prepare(
      "INSERT INTO assets (id, knowledge_id, object_key, filename, content_type, size_bytes, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    ).bind(id, knowledgeId, objectKey, filename, contentType, file.size, user.id, now).run();
  } catch {
    await env.ASSETS.delete(objectKey);
    throw new HttpError(500, "Could not save file metadata");
  }
  await writeAudit(env, user.id, "asset.uploaded", "asset", id, { knowledge_id: knowledgeId, size_bytes: file.size });
  return json({ id, filename, content_type: contentType, size_bytes: file.size }, 201, origin);
}

async function downloadAsset(env, user, assetId, origin) {
  const asset = await env.DB.prepare(
    "SELECT a.id, a.object_key, a.filename, a.content_type, a.size_bytes, k.access_scope, k.status FROM assets a JOIN knowledge_items k ON k.id = a.knowledge_id WHERE a.id = ?"
  ).bind(assetId).first();
  if (!asset) throw new HttpError(404, "File not found");
  if (asset.access_scope === "private" && !canManage(user)) throw new HttpError(403, "Private file access denied");
  if (asset.access_scope === "vip") {
    if (asset.status !== "published" || !(await hasVipAccess(user, env))) throw new HttpError(403, "VIP file access denied");
  } else if (asset.access_scope === "purchased" || asset.access_scope === "client") {
    throw new HttpError(403, "This resource is not available in the current release");
  }
  if (!env.ASSETS) throw new HttpError(503, "Private file storage is not configured");
  const object = await env.ASSETS.get(asset.object_key);
  if (!object) throw new HttpError(404, "File not found");
  const filename = encodeURIComponent(asset.filename).replace(/['()]/g, char => '%' + char.charCodeAt(0).toString(16).toUpperCase());
  const headers = responseHeaders(origin, asset.content_type || "application/octet-stream");
  headers.set("Content-Disposition", "attachment; filename*=UTF-8''" + filename);
  headers.set("Content-Length", String(asset.size_bytes));
  headers.set("Cache-Control", "private, no-store, max-age=0");
  return new Response(object.body, { status: 200, headers });
}

async function grantVip(request, env, actor, origin) {
  requireAllowedOrigin(request);
  const data = await readJson(request);
  const email = normalizeEmail(data.email);
  if (!isValidEmail(email)) throw new HttpError(400, "Enter a valid email address");
  if (email === normalizeEmail(env.OWNER_EMAIL)) throw new HttpError(400, "The owner already has full access");
  const reason = String(data.reason || "").trim().slice(0, 300);
  let endsAt = null;
  if (data.ends_at) {
    const value = String(data.ends_at).trim();
    const date = /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(value + "T23:59:59.999Z") : new Date(value);
    if (!Number.isFinite(date.getTime())) throw new HttpError(400, "Invalid expiration date");
    endsAt = date.toISOString();
  }

  const now = new Date().toISOString();
  await env.DB.prepare(
    "INSERT OR IGNORE INTO users (id, email, display_name, role, status, created_at, updated_at) VALUES (?, ?, '', 'member', 'active', ?, ?)"
  ).bind(crypto.randomUUID(), email, now, now).run();
  const target = await env.DB.prepare("SELECT id, status FROM users WHERE email = ?").bind(email).first();
  if (!target || target.status !== "active") throw new HttpError(403, "This account is disabled");

  const current = await env.DB.prepare(
    "SELECT id FROM entitlements WHERE user_id = ? AND entitlement_type = 'vip' AND entitlement_key = 'vip' AND status = 'active' ORDER BY created_at DESC LIMIT 1"
  ).bind(target.id).first();

  if (current) {
    await env.DB.prepare(
      "UPDATE entitlements SET starts_at = ?, ends_at = ?, granted_by = ?, reason = ?, updated_at = ? WHERE id = ?"
    ).bind(now, endsAt, actor.id, reason, now, current.id).run();
  } else {
    await env.DB.prepare(
      "INSERT INTO entitlements (id, user_id, entitlement_type, entitlement_key, status, starts_at, ends_at, granted_by, reason, created_at, updated_at) VALUES (?, ?, 'vip', 'vip', 'active', ?, ?, ?, ?, ?, ?)"
    ).bind(crypto.randomUUID(), target.id, now, endsAt, actor.id, reason, now, now).run();
  }
  await writeAudit(env, actor.id, "vip.granted", "user", target.id, { email, ends_at: endsAt, reason });
  return json({ email, status: "active", starts_at: now, ends_at: endsAt }, 200, origin);
}

async function revokeVip(request, env, actor, origin) {
  requireAllowedOrigin(request);
  const data = await readJson(request);
  const email = normalizeEmail(data.email);
  if (!isValidEmail(email)) throw new HttpError(400, "Enter a valid email address");
  if (email === normalizeEmail(env.OWNER_EMAIL)) throw new HttpError(400, "The owner cannot be revoked");
  const target = await env.DB.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
  if (!target) throw new HttpError(404, "Member not found");
  const now = new Date().toISOString();
  const result = await env.DB.prepare(
    "UPDATE entitlements SET status = 'revoked', updated_at = ? WHERE user_id = ? AND entitlement_type = 'vip' AND entitlement_key = 'vip' AND status = 'active'"
  ).bind(now, target.id).run();
  await writeAudit(env, actor.id, "vip.revoked", "user", target.id, { email, changed: result.meta?.changes || 0 });
  return json({ email, status: "revoked" }, 200, origin);
}

async function ingestServiceLead(request, env) {
  const url = new URL(request.url);
  if (url.pathname !== "/internal/service-leads" || request.method !== "POST") {
    return new Response("Not found", { status: 404 });
  }
  if (!env.SERVICE_LEADS_TOKEN ||
      request.headers.get("Authorization") !== "Bearer " + env.SERVICE_LEADS_TOKEN) {
    return new Response("Unauthorized", { status: 401 });
  }
  if (!env.DB) return new Response("Database unavailable", { status: 503 });
  if (!(request.headers.get("content-type") || "").toLowerCase().includes("application/json")) {
    return new Response("Unsupported media type", { status: 415 });
  }
  const size = Number(request.headers.get("content-length") || 0);
  if (size > 12000) return new Response("Request too large", { status: 413 });

  let data;
  try { data = await request.json(); } catch {
    return new Response("Invalid JSON", { status: 400 });
  }
  const lead = normalizeServiceLead(data);
  const now = new Date().toISOString();
  await env.DB.prepare(
    "INSERT INTO service_leads (id, service_key, service_title, name, email, company, current_website, budget, timeline, message, lang, source_path, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?, ?)"
  ).bind(
    crypto.randomUUID(), lead.service_key, lead.service_title, lead.name, lead.email,
    lead.company, lead.current_website, lead.budget, lead.timeline, lead.message,
    lead.lang, lead.source_path, now, now
  ).run();

  return Response.json({ ok: true }, {
    status: 201,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

async function route(request, env, ctx) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const origin = request.headers.get("Origin") || "";

  if (request.method === "OPTIONS") {
    if (!origin || !ALLOWED_ORIGINS.has(origin)) return new Response(null, { status: 403 });
    return new Response(null, { status: 204, headers: responseHeaders(origin) });
  }

  if (path === "/login" && request.method === "GET") {
    await requireUser(ctx, env);
    const next = safeNextPath(url.searchParams.get("next"));
    return Response.redirect(SITE_ORIGIN + next, 302);
  }

  const user = await requireUser(ctx, env);

  if (path === "/api/me" && request.method === "GET") {
    const vip = await hasVipAccess(user, env);
    const entitlement = vip && !canManage(user)
      ? await env.DB.prepare(
          "SELECT ends_at FROM entitlements WHERE user_id = ? AND entitlement_type = 'vip' AND entitlement_key = 'vip' AND status = 'active' ORDER BY created_at DESC LIMIT 1"
        ).bind(user.id).first()
      : null;
    return json({
      email: user.email,
      display_name: user.display_name || "",
      role: user.role,
      canManage: canManage(user),
      vip,
      vipEndsAt: entitlement?.ends_at || null
    }, 200, origin);
  }

  if (path === "/api/admin/knowledge" && request.method === "GET") {
    await requireManager(ctx, env, user);
    const lang = LANGUAGES.has(url.searchParams.get("lang")) ? url.searchParams.get("lang") : "zh";
    const result = await env.DB.prepare(
      "SELECT k.id, k.slug, k.title, k.summary, k.category, k.tags_json, k.content_type, k.lang, k.access_scope, k.status, k.updated_at, (SELECT COUNT(*) FROM assets a WHERE a.knowledge_id = k.id) AS asset_count FROM knowledge_items k WHERE k.lang = ? AND (? = '' OR k.title LIKE ? OR k.summary LIKE ? OR k.category LIKE ? OR k.tags_json LIKE ? OR k.body_md LIKE ?) ORDER BY k.updated_at DESC LIMIT 200"
    ).bind(lang, String(url.searchParams.get("q") || "").trim().slice(0, 100), ...Array(6).fill("%" + String(url.searchParams.get("q") || "").trim().slice(0, 100) + "%")).all();
    return json({ items: result.results || [] }, 200, origin);
  }

  if (path === "/api/admin/knowledge" && request.method === "POST") {
    const manager = await requireManager(ctx, env, user);
    return createKnowledge(request, env, manager, origin);
  }

  const adminItem = path.match(/^\/api\/admin\/knowledge\/([a-f0-9-]+)$/i);
  if (adminItem && request.method === "GET") {
    await requireManager(ctx, env, user);
    const item = await getKnowledge(env, adminItem[1]);
    if (!item) throw new HttpError(404, "Knowledge item not found");
    return json({ item, assets: await getAssets(env, item.id) }, 200, origin);
  }
  if (adminItem && request.method === "PUT") {
    const manager = await requireManager(ctx, env, user);
    return updateKnowledge(request, env, manager, adminItem[1], origin);
  }

  const upload = path.match(/^\/api\/admin\/knowledge\/([a-f0-9-]+)\/assets$/i);
  if (upload && request.method === "POST") {
    const manager = await requireManager(ctx, env, user);
    return uploadAsset(request, env, manager, upload[1], origin);
  }

  const publish = path.match(/^\/api\/admin\/knowledge\/([a-f0-9-]+)\/publish$/i);
  if (publish && request.method === "POST") {
    requireAllowedOrigin(request);
    const manager = await requireManager(ctx, env, user);
    return publishVipCopy(env, manager, publish[1], origin);
  }

  if (path === "/api/admin/members" && request.method === "GET") {
    await requireManager(ctx, env, user);
    const result = await env.DB.prepare(
      "SELECT u.email, u.display_name, u.status, u.created_at, (SELECT e.status FROM entitlements e WHERE e.user_id = u.id AND e.entitlement_type = 'vip' AND e.entitlement_key = 'vip' ORDER BY e.created_at DESC LIMIT 1) AS vip_status, (SELECT e.starts_at FROM entitlements e WHERE e.user_id = u.id AND e.entitlement_type = 'vip' AND e.entitlement_key = 'vip' ORDER BY e.created_at DESC LIMIT 1) AS vip_starts_at, (SELECT e.ends_at FROM entitlements e WHERE e.user_id = u.id AND e.entitlement_type = 'vip' AND e.entitlement_key = 'vip' ORDER BY e.created_at DESC LIMIT 1) AS vip_ends_at FROM users u WHERE u.role != 'owner' ORDER BY u.created_at DESC LIMIT 500"
    ).all();
    return json({ members: result.results || [] }, 200, origin);
  }

  if (path === "/api/admin/members/grant" && request.method === "POST") {
    const manager = await requireManager(ctx, env, user);
    return grantVip(request, env, manager, origin);
  }

  if (path === "/api/admin/members/revoke" && request.method === "POST") {
    const manager = await requireManager(ctx, env, user);
    return revokeVip(request, env, manager, origin);
  }

  if (path === "/api/admin/leads" && request.method === "GET") {
    await requireManager(ctx, env, user);
    const requested = url.searchParams.get("status") || "all";
    const status = ["all", "new", "contacted", "closed"].includes(requested) ? requested : "all";
    const result = await env.DB.prepare(
      "SELECT id, service_key, service_title, name, email, company, current_website, budget, timeline, message, lang, source_path, status, created_at, updated_at FROM service_leads WHERE (? = 'all' OR status = ?) ORDER BY created_at DESC LIMIT 200"
    ).bind(status, status).all();
    return json({ leads: result.results || [] }, 200, origin);
  }

  const leadStatus = path.match(/^\/api\/admin\/leads\/([a-f0-9-]+)\/status$/i);
  if (leadStatus && request.method === "POST") {
    requireAllowedOrigin(request);
    const manager = await requireManager(ctx, env, user);
    const data = await readJson(request);
    const status = String(data.status || "");
    if (!["new", "contacted", "closed"].includes(status)) {
      throw new HttpError(400, "Choose a valid lead status");
    }
    const now = new Date().toISOString();
    const result = await env.DB.prepare(
      "UPDATE service_leads SET status = ?, updated_at = ? WHERE id = ?"
    ).bind(status, now, leadStatus[1]).run();
    if (!(result.meta?.changes > 0)) throw new HttpError(404, "Service inquiry not found");
    await writeAudit(env, manager.id, "service_lead.status_changed", "service_lead", leadStatus[1], { status });
    return json({ id: leadStatus[1], status, updated_at: now }, 200, origin);
  }

  if (path === "/api/vip/library" && request.method === "GET") {
    await requireVip(ctx, env);
    const lang = LANGUAGES.has(url.searchParams.get("lang")) ? url.searchParams.get("lang") : "zh";
    const result = await env.DB.prepare(
      "SELECT id, slug, title, summary, category, content_type, lang, published_at, updated_at, (SELECT COUNT(*) FROM assets a WHERE a.knowledge_id = knowledge_items.id) AS asset_count FROM knowledge_items WHERE access_scope = 'vip' AND status = 'published' AND lang = ? ORDER BY published_at DESC, updated_at DESC LIMIT 200"
    ).bind(lang).all();
    return json({ items: result.results || [] }, 200, origin);
  }

  const vipItem = path.match(/^\/api\/vip\/library\/([a-z0-9-]+)$/i);
  if (vipItem && request.method === "GET") {
    await requireVip(ctx, env);
    const lang = LANGUAGES.has(url.searchParams.get("lang")) ? url.searchParams.get("lang") : "zh";
    const item = await env.DB.prepare(
      "SELECT id, slug, title, summary, category, tags_json, body_md, content_type, lang, published_at, updated_at FROM knowledge_items WHERE slug = ? AND lang = ? AND access_scope = 'vip' AND status = 'published' LIMIT 1"
    ).bind(vipItem[1], lang).first();
    if (!item) throw new HttpError(404, "VIP article not found");
    return json({ item, assets: await getAssets(env, item.id) }, 200, origin);
  }

  const asset = path.match(/^\/api\/assets\/([a-f0-9-]+)$/i);
  if (asset && request.method === "GET") {
    return downloadAsset(env, user, asset[1], origin);
  }

  throw new HttpError(404, "Not found");
}

export default {
  async fetch(request, env, ctx) {
    const serviceHost = new URL(request.url).hostname === "service-api.licat.xyz";
    try {
      return serviceHost
        ? await ingestServiceLead(request, env)
        : await route(request, env, ctx);
    } catch (error) {
      const status = error instanceof HttpError ? error.status : 500;
      const message = error instanceof HttpError ? error.message : "Internal server error";
      if (!(error instanceof HttpError)) {
        console.error(JSON.stringify({
          message: "vault request failed",
          path: new URL(request.url).pathname,
          error: error instanceof Error ? error.message : String(error)
        }));
      }
      if (serviceHost) {
        return Response.json({ error: message }, {
          status,
          headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" }
        });
      }
      return json({ error: message }, status, request.headers.get("Origin") || "");
    }
  }
};
