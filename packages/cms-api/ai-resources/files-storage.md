# CMS Files, Key-Value Storage & Verification Rules

Guidelines for configuring and using file providers, key-value storage adapters, and verification codes in `@dxtmisha/cms-api`.

---

## 1. Provider Pattern (`CmsProviderAbstract`)

Both `CmsFile` and `CmsStorage` follow the static provider pattern:
- Initialize the active adapter once at startup via `CmsFile.init(adapter)` / `CmsStorage.init(adapter)`.
- Business logic must call `CmsFile` or `CmsStorage` static/instance methods—never couple directly to a specific vendor SDK (`S3`, `Cloudflare R2`, `GCS`, `KV`) inside domain services.

---

## 2. File Storage (`CmsFile` / `CmsFileAbstract`)

Available built-in adapters in `src/classes/file/`:
- `CmsFileLocal` — local filesystem storage.
- `CmsFileAmazon` — Amazon S3 compatible storage.
- `CmsFileCloudflareR2` — Cloudflare R2 storage.
- `CmsFileGoogle` — Google Cloud Storage.

---

## 3. Key-Value Storage (`CmsStorage` / `CmsStorageAbstract`)

Available built-in adapters in `src/classes/storage/`:
- `CmsStorageLocal` — in-memory / local fallback adapter (used in tests and single-instance dev).
- `CmsStorageCloudflareKv` — Cloudflare Workers KV adapter for distributed/edge runtimes.

Use logical `group` namespaces (e.g., `'auth:rate-limit'`, `'verification'`) when storing entries to avoid key collisions.

---

## 4. Verification Codes (`CmsVerification`)

- Use `CmsVerification` for generating, persisting (via `CmsStorage`), and validating temporary verification codes.
- Always enforce expiration TTL and attempt limits; never store verification codes in plain global variables.
