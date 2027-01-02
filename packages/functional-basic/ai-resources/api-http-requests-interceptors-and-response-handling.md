---
name: api-http-requests-interceptors-and-response-handling
description: HTTP requests and response handling via Api, ApiInstance, ApiCache, ApiError, toData unwrapping, and isApiSuccess(). Use when making HTTP or FormData calls, setting auth/refresh interceptors, caching public endpoints, or defining backend response and error formats.
---

# Working with API Requests & Response Formats (`Api`)

Guide for configuring, sending, intercepting, caching, and handling HTTP requests, response unwrapping (`toData`), and error formats in `@dxtmisha/functional-basic`.

> Use `Api` (`Api.get`, `Api.post`, `Api.put`, `Api.patch`, `Api.delete`, `Api.request`) for all HTTP calls instead of raw `fetch()`.

---

## 1. Global Setup (`Api.setConfig`)

Configure the client once at startup (and per request during SSR — `Api` isolates config, headers, status, and hydration per SSR request via `ServerStorage`):

```typescript
import { Api, Geo } from '@dxtmisha/functional-basic'

Api.setConfig({
  origin: 'https://api.example.com', // Prepended only when urlRoot starts with '/'
  urlRoot: '/api/v1/',
  timeout: 16000, // 0 disables timeout
  headers: () => ({ 'Accept-Language': Geo.getLocation() }),
  requestDefault: () => ({ locale: Geo.getLocation() })
})
```

- **Third-Party / Separate APIs**: Do not overwrite global `Api` config for external services; create an isolated client with `new ApiInstance('https://payments.example.com/v1/')`.

---

## 2. Sending Requests & Payload Serialization

`ApiFetch.request` is serialized automatically by HTTP method:

| Method | Supported `request` | Transport Behavior |
|---|---|---|
| `GET` | `Record<string, unknown>` \| `string` | Serialized via `getRequestString(request)` and appended with `?` or `&` (no body; do not pass `FormData`). |
| `POST`, `PUT`, `PATCH`, `DELETE` | `Record<string, unknown>` | Serialized via `JSON.stringify(request)` (`Content-Type: application/json;charset=UTF-8`). |
| `POST`, `PUT`, `PATCH`, `DELETE` | `FormData` | Sent as multipart body (`content-type` is removed automatically so the runtime sets the boundary). |
| `POST`, `PUT`, `PATCH`, `DELETE` | `string` | Sent as raw string body. |

```typescript
import { Api } from '@dxtmisha/functional-basic'

const users = await Api.request<User[]>('users') // Shorthand GET

// Replaces {locale}, {country}, {language} from Geo automatically
const catalog = await Api.get<Product[]>({
  path: '{locale}/products',
  request: { page: 1, limit: 20 }
})

// Bypass base urlRoot
const withLocale = await Api.get<Status>({ api: false, path: 'https://status.example.com/{locale}/health.json' })
const exactUrl = await Api.get<Status>({ pathFull: 'https://status.example.com/health.json' }) // Skips {locale}

// Mutations & FormData
const created = await Api.post<User>({ path: 'users', request: { name: 'Alice' } })

const formData = new FormData()
formData.append('avatar', file)
await Api.post({ path: 'profile/avatar', request: formData })
```

### Request Flags
- `ssrCookie` (server only, default `true`) — forwards the visitor's cookies to the own API during SSR. Skipped for `api: false`, `pathFull`, `cache`, `headers: null`, an absolute base URL or an own `cookie` header. Pass `false` if the response must stay anonymous.
- `headers: null` — omits default headers and `Content-Type` (e.g. signed S3/CDN uploads).
- `hideLoading: true` — suppresses the global `Loading` indicator.
- `hideError: true` — suppresses `ErrorCenter` reporting and `errorObject` creation.
- `initError: false` — skips building `errorObject` (`ApiErrorItem`) on HTTP `>= 400`.
- `queryReturn: (response) => ...` — custom parser (e.g. `response.blob()` for binary downloads).

---

## 3. Auth, Interceptors & Cancellation (`preparation`, `end`, `controller`, `retry`)

### Pre-Request & Post-Response Hooks
```typescript
Api.setConfig({
  preparation: async (apiFetch) => {
    if (apiFetch.auth && apiFetch.headers !== null) {
      const token = await ensureValidAccessToken()
      apiFetch.headers = { ...apiFetch.headers, Authorization: `Bearer ${token}` }
    }
  },
  end: async (response, apiFetch) => {
    if (response.status === 401 && apiFetch.auth && await refreshToken()) {
      return { reset: true } // Retries transparently (up to endResetLimit, default 8)
    }
    return {}
  }
})
```

- **Single-flight `preparation`**: While one `preparation` call is running, concurrent requests poll up to ~5s until it finishes.
- **Per-call opt-out**: Pass `globalPreparation: false` or `globalEnd: false` (e.g. on login/refresh calls to avoid recursion).
- **Short-circuit parsing**: Returning `{ data }` from `end` skips `response.json()` / `response.text()`.

### Cancellation & Retries
```typescript
const controller = new AbortController()
const results = await Api.get<Item[]>({
  path: 'search',
  request: { query: 'vue' },
  controller,
  timeout: 5000 // Combined safely with controller; 0 disables timeout
})

// Retry HTTP >= 400 responses with jittered backoff
const report = await Api.get<Report>({ path: 'reports/daily', retry: 2, retryDelay: 200 })
```

---

## 4. Response Envelopes & `toData` Unwrapping

JSON endpoints must return `Content-Type: application/json` (or `*+json`); other types fall back to `{ data: await response.text() }` (`string` when `toData: true`).

### Success Shapes (`toData: true` by default)
- **Entity / Mutation** (`{ success: true, status: "success", data: { id: 42, ... } }`): Unwraps `data` to `{ id: 42, ..., success: true, status: 'success', statusObject, errorObject }`. Flat objects without `data` are returned as-is with `statusObject`.
- **Plain Array** (`{ success: true, data: [...] }`): Returns `T[]` directly.
- **Paginated List (Preserving `meta`)**: When root `data` is an array (`[]`) and `toData: true`, sibling keys (`meta`, `total`, `page`, `success`, `statusObject`) are **discarded**. Either nest them inside `data` (`{ data: { items, meta } }`) or pass `toData: false`.
- **Edge Payloads**: Primitive inside `data` (`{ data: "ok" }`) unwraps to the primitive; invalid JSON in a JSON response resolves to `{}`; a `204` or any empty non-JSON body resolves to `''`, for which `isApiSuccess()` is `false` (check `Api.getStatus().getStatus()` instead); root falsy primitives (`false`, `0`, `""`) normalize to `{ success: false }`.

### Canonical Error Envelope (Backend & `ApiResponseEmulator`)
```json
{
  "success": false,
  "status": "error",
  "code": "VALIDATION_ERROR",
  "message": "Please correct the highlighted fields",
  "error": { "code": "VALIDATION_ERROR", "message": "Please correct the highlighted fields" },
  "errors": { "email": ["Must be a valid email address"] }
}
```

- Always include `success: false` and `status: 'error'` in both backend errors and `ApiResponseEmulator` mocks (mocks have no HTTP status code).
- When unwrapping `data`, root `success`, `status`, `code`, `message`, and `error` are copied without overwriting existing keys; if `error` is an object, `error.code` and `error.message` take precedence over top-level `code` and `message`.
- `statusObject` and `errorObject` are attached **only** to plain objects; read `Api.getStatus()` when inspecting metadata for arrays or primitives.

---

## 5. Error Handling & `isApiSuccess`

- **HTTP errors (`status >= 400`) do NOT throw**: They resolve to `ApiData<T>` and dispatch to `ErrorCenter` (`401` -> `api/unauthorized`, `403` -> `api/forbidden`, `404` -> `api/notFound`, `500` -> `api/server`, others -> `api-server/<errorCode || status>`).
- **Network / runtime failures THROW**: Wrap calls in `try / catch` (`TimeoutError` -> `api/timeout`, offline -> `api/offline`, other -> `api/unknown`; `AbortError` is ignored by `ErrorCenter`).

### `isApiSuccess(data)` Priority Order
Always check responses via `isApiSuccess(response)` instead of manual field checks:
1. `isArray(data)` -> `true`
2. `!isObjectNotArray(data)` (`null`, `undefined`, primitive) -> `false`
3. Explicit failure (`data.success === false`, `data.status === 'error'`, `data.status === 'warning'`, or truthy `data.errorObject`) -> `false`
4. Explicit success (`data.status === 'success'` or `data.success === true`) -> `true`
5. `data.statusObject?.status` exists -> `true` if `200–299`, else `false`
6. None of `status`, `success`, `statusObject` present -> `true` if `Api.getStatus().getStatus()` is `200–299`, else `false`
7. Otherwise -> `false`

```typescript
import { Api, ApiError, ApiMethodItem, isApiSuccess } from '@dxtmisha/functional-basic'

ApiError.add({
  url: /users\/\d+$/,
  method: ApiMethodItem.patch,
  status: 422,
  code: 'VALIDATION_ERROR',
  message: 'Please correct the highlighted fields'
})

try {
  const response = await Api.patch<User & { errors?: Record<string, string[]> }>({
    path: `users/${id}`,
    request: payload
  })

  if (!isApiSuccess(response)) {
    return {
      errorMessage: response.errorObject?.getMessage() ?? response.message ?? response.statusObject?.lastMessage ?? 'Request failed',
      fieldErrors: response.errors
    }
  }

  return { user: response }
} catch (error) {
  return { errorMessage: Api.getStatus().getError() ?? String(error) }
}
```

---

## 6. Global Caching (`cache`) & SSR Hydration (`global`)

### Global Cache (`ApiCache`)
`ApiFetch.cache` (TTL in seconds) is **shared process-wide** (NOT isolated per user/request in SSR):
- **Public data only**: Never cache user-specific or authenticated responses without safe segmentation.
- **Segment external context**: `headers` and `Geo` locale are not in the cache key — pass `cacheId` when responses vary by locale, currency, or tenant outside `request`.
- **Errors are cached too**: The response is stored whatever its HTTP status, so a cached error is returned until the TTL expires or `ApiCache.remove` clears it.
- **Browser opt-in**: Active in SSR by default; disabled in the browser unless `enableClientCache: true` is set.

```typescript
import { Api, ApiCache, Geo } from '@dxtmisha/functional-basic'

const countries = await Api.get<Country[]>({
  path: 'public/countries',
  cache: 3600,
  cacheId: Geo.getLocation(),
  enableClientCache: true
})

// Manual key-value cache (TTL in seconds, default 86400)
await ApiCache.set('public-config', config, 3600)
const cached = await ApiCache.get<AppConfig>('public-config')
await ApiCache.remove('public-config')
```

### SSR-to-Client Hydration
- During SSR, `GET` defaults to `global: true` (mutations default to `false`): responses are serialized via `Api.getHydrationScript()` and consumed once on client startup without re-fetching.
- Pass `global: false` on sensitive or client-only `GET` requests to exclude them from SSR hydration.
