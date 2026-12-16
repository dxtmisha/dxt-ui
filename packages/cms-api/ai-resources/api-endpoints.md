# CMS API Handlers & Error Handling Rules

Guidelines for implementing standardized API functions and handling errors in `@dxtmisha/cms-api`.

---

## 1. Standard Response Envelope (`executeCmsApi`)

Every public API function in `src/functions/api/` must wrap its execution in `executeCmsApi`:
- **Success**: `{ status: 'success', data: T }`
- **Error**: `{ status: 'error', code, message }` (automatically converted by `toApiErrorResponse`)

```ts
import { executeCmsApi } from '../../executeCmsApi'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'

export async function apiCmsExample(): Promise<CmsApiResponse<{ ok: boolean }>> {
  return await executeCmsApi(async () => ({ ok: true }))
}
```

---

## 2. Reusable CRUD Executors (`src/functions/api/common/`)

Before writing custom CRUD handlers, reuse the generic executors:
- `executeCmsApiList` — paginated, searchable, sortable list queries.
- `executeCmsApiListCreatedOrigin` — list queries scoped by `createdOriginId`.
- `executeCmsApiGet` / `executeCmsApiGetByCode` — single record retrieval by `id` or `code`.
- `executeCmsApiCreate` — entity creation.
- `executeCmsApiUpdate` — entity update.
- `executeCmsApiDelete` — entity deletion.

---

## 3. Error Registration & Causes (`registerCmsErrorCauses`)

- **NEVER** throw raw `Error('...')` strings for domain/validation errors when a structured `ErrorCenter` cause exists.
- Register new error causes in `src/media/errors/` and wire them into `registerCmsErrorCauses()`.
- All unexpected non-`ErrorCenterError` exceptions caught by `executeCmsApi` are automatically logged to `ErrorCenter` under the `'api'` group.

---

## 4. Framework Independence

- Functions in `@dxtmisha/cms-api` must **NOT** import Nitro, H3, Express, or Vue-specific request/response types.
- Accept plain typed `options` objects and optional `CmsDbInstance` parameters; HTTP adapters (such as `@dxtmisha/cms-nitro`) handle body/query/cookie extraction.
