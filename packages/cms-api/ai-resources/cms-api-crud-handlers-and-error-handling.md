---
name: cms-api-crud-handlers-and-error-handling
description: Wrap CMS API handlers in executeCmsApi, reuse generic CRUD executors (executeCmsApiList, executeCmsApiListCreatedOrigin, executeCmsApiGet, executeCmsApiGetByCode, executeCmsApiCreate, executeCmsApiUpdate, executeCmsApiDelete), and register ErrorCenter causes in @dxtmisha/cms-api. Use when creating or extending framework-agnostic CMS API endpoints.
---

# CMS API Handlers & Error Handling (`executeCmsApi`)

Practical guide for writing standardized, framework-agnostic API handlers and registering structured errors in `@dxtmisha/cms-api`.

> All public API functions in `src/functions/api/` must wrap execution in `executeCmsApi` and stay framework-agnostic (no Nitro, H3, Express, or Vue imports).

---

## 1. Standard Response Envelope (`executeCmsApi`)

`executeCmsApi` catches any thrown exception, routes unexpected non-`ErrorCenterError` errors to `ErrorCenter` (group `'api'`), and normalizes the return value via `toApiErrorResponse`:

- **Success**: `{ status: 'success', data: T }`
- **Error**: `{ status: 'error', code, message }` (where `code` defaults to `'SERVER_ERROR'` and `message` defaults to `'Internal server error'` when empty)

```typescript
import {
  executeCmsApi,
  type CmsApiResponse
} from '@dxtmisha/cms-api'

export interface ApiCmsHealthData {
  ok: boolean
  timestamp: string
}

export async function apiCmsHealthCheck(): Promise<CmsApiResponse<ApiCmsHealthData>> {
  return await executeCmsApi(async () => ({
    ok: true,
    timestamp: new Date().toISOString()
  }))
}
```

---

## 2. Reusable CRUD Executors (`executeCmsApi*`)

Reuse generic executors instead of writing custom list/get/create/update/delete boilerplate:

```typescript
import {
  CmsRoleItem,
  CmsRoleManager,
  CmsUserManager,
  executeCmsApiCreate,
  executeCmsApiDelete,
  executeCmsApiGet,
  executeCmsApiGetByCode,
  executeCmsApiList,
  executeCmsApiListCreatedOrigin,
  executeCmsApiUpdate,
  type CmsApiListResponse,
  type CmsApiResponse,
  type CmsDbInstance,
  type CmsRoleJson,
  type CmsUserJson,
  type ExecuteCmsApiDeleteOptions,
  type ExecuteCmsApiGetByCodeOptions,
  type ExecuteCmsApiGetOptions,
  type ExecuteCmsApiListCreatedOriginOptions,
  type ExecuteCmsApiListOptions,
  type ExecuteCmsApiUpdateOptions
} from '@dxtmisha/cms-api'

// 1a. Paginated, searchable, sortable list (without createdOriginId)
export async function apiCmsUserListExample(
  options: ExecuteCmsApiListOptions = {},
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsApiListResponse<CmsUserJson>>> {
  return await executeCmsApiList(
    database => new CmsUserManager(database),
    options,
    undefined, // Optional sync/async prepare(manager, options) hook
    databaseInstance
  )
}

// 1b. Paginated list scoped by createdOrigin
export async function apiCmsRoleListExample(
  options: ExecuteCmsApiListCreatedOriginOptions = {},
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsApiListResponse<CmsRoleJson>>> {
  return await executeCmsApiListCreatedOrigin(
    database => new CmsRoleManager(database),
    options,
    undefined,
    databaseInstance
  )
}

// 2a. Single record by id (throws `${errorGroup}:notFound` when missing)
export async function apiCmsRoleGetByIdExample(
  options: ExecuteCmsApiGetOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsRoleJson>> {
  return await executeCmsApiGet(
    database => new CmsRoleItem(undefined, database),
    options, // { id?: number }
    'cms-role', // Required ErrorCenter group for notFound
    undefined, // Optional custom load(item, options) callback
    databaseInstance
  )
}

// 2b. Single record by id or unique code (throws `${errorGroup}:notFound` when missing)
export async function apiCmsRoleGetExample(
  options: ExecuteCmsApiGetByCodeOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsRoleJson>> {
  return await executeCmsApiGetByCode(
    database => new CmsRoleItem(undefined, database),
    options, // { id?: number; code?: string }
    'cms-role', // Required ErrorCenter group for notFound
    databaseInstance
  )
}

// 3. Create
export async function apiCmsRoleCreateExample(
  options: { code: string; name: string; description?: string | null },
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsRoleJson>> {
  return await executeCmsApiCreate(
    database => new CmsRoleItem(undefined, database),
    options,
    databaseInstance
  )
}

// 4. Update (loads by options.id, applies setData(options), then updates)
export interface ApiCmsRoleUpdateExampleOptions extends ExecuteCmsApiUpdateOptions {
  name?: string
  description?: string | null
}

export async function apiCmsRoleUpdateExample(
  options: ApiCmsRoleUpdateExampleOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsRoleJson>> {
  return await executeCmsApiUpdate(
    database => new CmsRoleItem(undefined, database),
    options, // { id: number; ...fields }
    databaseInstance
  )
}

// 5. Soft Delete (loads by options.id, calls .softDelete().update(), returns void data)
export async function apiCmsRoleDeleteExample(
  options: ExecuteCmsApiDeleteOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<void>> {
  return await executeCmsApiDelete(
    database => new CmsRoleItem(undefined, database),
    options, // { id: number }
    databaseInstance
  )
}
```

- Use `executeCmsApiList` for tables without `createdOriginId` and `executeCmsApiListCreatedOrigin` for managers extending `CmsDbListCreatedOriginAbstract`.
- `executeCmsApiGet` and `executeCmsApiGetByCode` take `(callback, options, errorGroup, ..., databaseInstance)` and throw `ErrorCenterThrow` (`${errorGroup}:notFound`) if `toJSON()` is empty.

---

## 3. Domain Errors & `registerCmsErrorCauses`

Never throw raw `Error('...')` for domain or validation failures — register causes in `src/media/errors/` and throw via `ErrorCenterThrow`:

```typescript
import { ErrorCenterThrow } from '@dxtmisha/functional-basic'
import { registerCmsErrorCauses } from '@dxtmisha/cms-api'

// 1. Register built-in CMS error causes once at startup (idempotent; does not overwrite)
registerCmsErrorCauses()

// 2. Register custom causes without overwriting existing ones
registerCmsErrorCauses(undefined, [
  { group: 'cms-custom', code: 'invalidState', message: 'Invalid entity state' }
])

// 3. Throw structured errors inside handlers or managers
export function assertValidState(isValid: boolean): void {
  if (!isValid) {
    ErrorCenterThrow.on({
      group: 'cms-custom',
      code: 'invalidState'
    })
  }
}
```

### Key Rules
- **No framework imports**: Accept plain typed `options` objects and optional `CmsDbInstance`; HTTP adapters (e.g. `@dxtmisha/cms-nitro`) extract cookies, headers, query params, and request bodies.
- **Automatic error logging**: Non-`ErrorCenterError` exceptions caught by `executeCmsApi` are logged to `ErrorCenter` under `group: 'api'`.
