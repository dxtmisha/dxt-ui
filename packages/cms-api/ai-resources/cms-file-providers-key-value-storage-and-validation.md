---
name: cms-file-providers-key-value-storage-and-validation
description: Configure and use file storage providers (CmsFile with CmsFileLocal, CmsFileAmazon, CmsFileCloudflareR2, CmsFileGoogle), key-value storage (CmsStorage with CmsStorageLocal, CmsStorageCloudflareKv), and input/domain validation (CmsVerification) in @dxtmisha/cms-api. Use when uploading files, caching KV data with TTL, or validating CMS inputs.
---

# CMS Files, Key-Value Storage & Verification (`CmsFile`, `CmsStorage`, `CmsVerification`)

Practical guide for configuring file providers, key-value storage with TTL/groups, and domain validation in `@dxtmisha/cms-api`.

> Domain logic must call `CmsFile` and `CmsStorage` static methods — never couple services directly to vendor SDKs (`S3`, `R2`, `GCS`, `KV`).

---

## 1. File Storage (`CmsFile`)

`CmsFile` delegates `add`, `get`, and `remove` to listeners registered via `CmsFile.init()` (when unconfigured, operations are safe no-ops returning `undefined` / `false`):

```typescript
import { CmsFile, CmsFileLocal, initCms } from '@dxtmisha/cms-api'

// 1. Initialize once at startup (e.g., local disk, S3, Cloudflare R2, or GCS)
const localFiles = new CmsFileLocal({
  directory: './uploads',
  publicUrl: '/uploads'
})

// Pass pre-bound handlers directly, or pass localFiles.toInitOptions() to initCms()
CmsFile.init(localFiles.add, localFiles.remove, localFiles.get)
// Or: await initCms({ file: localFiles.toInitOptions() })

// 2. Use CmsFile in domain code with logical groups
// Supports File, Blob, ArrayBuffer, ArrayBufferView, string/data URL, or descriptor object
const savedKey = await CmsFile.add(new Uint8Array([1, 2, 3]), 'user:avatar')
const publicUrl = await CmsFile.get(savedKey, 'user:avatar')
const removed = await CmsFile.remove(savedKey, 'user:avatar')
```

- **Built-in adapters**: `CmsFileLocal`, `CmsFileAmazon`, `CmsFileCloudflareR2`, `CmsFileGoogle`.

---

## 2. Key-Value Storage (`CmsStorage`)

`CmsStorage` provides `get`, `set`, `has`, `remove`, and `clear` with optional TTL (ms) and logical `group` namespaces. It defaults to a self-pruning in-memory `Map` when `CmsStorage.init()` is not called:

```typescript
import { CmsStorage, CmsStorageLocal } from '@dxtmisha/cms-api'

// 1. Optional: plug in persistent or distributed storage (local disk or Cloudflare KV)
const kvAdapter = new CmsStorageLocal({ directory: './.cms-storage' })

CmsStorage.init(kvAdapter.get, kvAdapter.set, kvAdapter.remove, kvAdapter.clear)
// Or: await initCms({ storage: kvAdapter.toInitOptions() })

// 2. Store, read, expire, and clear entries under a logical group namespace
await CmsStorage.set('user:42', { attempts: 1 }, 60_000, 'auth:rate-limit')
const exists = await CmsStorage.has('user:42', 'auth:rate-limit')
const entry = await CmsStorage.get<{ attempts: number }>('user:42', 'auth:rate-limit')
await CmsStorage.remove('user:42', 'auth:rate-limit')
await CmsStorage.clear('auth:rate-limit')
```

- **Built-in adapters**: `CmsStorageLocal`, `CmsStorageCloudflareKv`.
- Always pass a logical `group` (e.g. `'auth:rate-limit'`, `'cache:roles'`) to avoid key collisions.

---

## 3. Input & Domain Verification (`CmsVerification`)

`CmsVerification` validates inputs (IDs, codes, keys, emails, phones, groups, TTL) and throws structured `ErrorCenterThrow` errors when `isError = true` (default):

```typescript
import { CmsVerification } from '@dxtmisha/cms-api'

// Throws ErrorCenterError ('cms-verification:invalidId') if not a positive safe integer
CmsVerification.isPositiveInteger(userId)

// Returns boolean without throwing when isError = false
const isValidId = CmsVerification.isPositiveInteger(rawId, false)

// Trims and validates non-empty entity code without whitespace
const code = CmsVerification.normalizeCode('  admin_role  ') // -> 'admin_role'
```
