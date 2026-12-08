# Licat Vault API

Cloudflare Worker for the private knowledge vault and VIP library.

## Runtime resources

- Worker: `licat-vault-api`
- API host: `https://vault-api.licat.xyz` (Cloudflare Access protected)
- Internal lead-ingestion host: `https://service-api.licat.xyz` (one token-protected POST route only; all other paths return 404)
- D1 binding: `DB` → `licat-vault-db`
- R2 binding: `ASSETS` → `licat-vault-assets` (private bucket)
- Required Worker variable: `OWNER_EMAIL` (the single owner account)
- Required secret on both `licat-vault-api` and `licat-contact`: `SERVICE_LEADS_TOKEN` (shared only between the two Workers)
- Allowed browser origins: `https://licat.xyz`, `https://www.licat.xyz`

Cloudflare Access protects the API host. It uses the existing `licat.cloudflareaccess.com` Zero Trust organization and its One-time PIN identity provider. The Worker reads the verified identity through `ctx.access`; the database controls VIP entitlements and administrator permissions.

The Access application allows authenticated identities to reach the API. This does not grant VIP or administrator access: each protected endpoint checks the corresponding D1 record. The owner is identified by the `OWNER_EMAIL` Worker variable, never by a client-supplied field.

## Private data rules

- D1 stores Markdown bodies, categories, tags, version snapshots, entitlements, service inquiries and access metadata.
- R2 objects are private and are only streamed after the Worker checks the owning knowledge item's scope.
- The Worker does not return public object URLs or long-lived signed URLs.
- Knowledge records are created as `draft + private`.
- VIP publication creates a separate published copy and copies its attached files. Editing the private source does not change the published copy.
- The public Astro build must never import or export data from this database.

## API

- `GET /api/me`
- `GET /api/admin/knowledge?lang=zh|en`
- `POST /api/admin/knowledge`
- `GET /api/admin/knowledge/:id`
- `PUT /api/admin/knowledge/:id`
- `POST /api/admin/knowledge/:id/assets`
- `POST /api/admin/knowledge/:id/publish`
- `GET /api/admin/members`
- `POST /api/admin/members/grant`
- `POST /api/admin/members/revoke`
- `GET /api/admin/leads?status=all|new|contacted|closed`
- `POST /api/admin/leads/:id/status`
- `GET /api/vip/library?lang=zh|en`
- `GET /api/vip/library/:slug?lang=zh|en`
- `GET /api/assets/:id`

Mutating requests require an allowed `Origin`, JSON or multipart input as appropriate, and a verified Access identity. API responses are private and non-cacheable.

## Database migration

Apply migrations in order: `0001_initial.sql`, `0002_knowledge_taxonomy.sql`, then `0003_service_leads.sql`, for a fresh D1 database. The current production database received the first two migrations separately; apply `0003_service_leads.sql` to add service inquiries. Do not put private content or customer inquiry data in this repository.

The public services form posts to the existing `licat-contact` Worker at `/service-lead`. That Worker retains its origin validation and Turnstile check, then sends the notification email and forwards the lead to the token-protected internal ingestion route. The browser never receives the internal token. The admin list and status updates remain on the Access-protected `vault-api` host.

## File uploads

The first release accepts PDF, Office documents, ZIP, Markdown, text/CSV, JSON, and common image formats up to 25 MB. Downloads are forced as attachments and never served from a public R2 domain.
