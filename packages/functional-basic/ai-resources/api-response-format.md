# API Request, Response & Error Format Specification

Canonical specification for API request payloads, JSON response envelopes, error structures, automatic unwrapping (`ApiDataReturn`), and success detection (`isApiSuccess`) in `@dxtmisha/functional-basic`.

Use this guide whenever designing backend API contracts, consuming `Api` / `useApi*` responses, or authoring mock payloads in `ApiResponseEmulator`.

---

## 1. Request Payload Conventions (`ApiFetch.request`)

`ApiInstance` serializes `request` automatically according to the HTTP method:

| HTTP Method | Supported `request` Types | Transport Behavior |
|---|---|---|
| `GET` | `Record<string, unknown>` \| `string` | Serialized via `getRequestString(request)` and appended to URL with `?` or `&`. No request body is sent. `FormData` is ignored for `GET`. |
| `POST`, `PUT`, `PATCH`, `DELETE` | `Record<string, unknown>` | Serialized via `JSON.stringify(request)` with default `Content-Type: application/json;charset=UTF-8`. |
| `POST`, `PUT`, `PATCH`, `DELETE` | `FormData` | Sent as multipart body directly (browser sets the boundary automatically). |
| `POST`, `PUT`, `PATCH`, `DELETE` | `string` | Sent as raw string body. |

- **Default Request Merging**: Global defaults configured via `Api.setRequestDefault(...)` are merged with per-request `apiFetch.request`.
- **URL Locale Placeholders**: `Api.getUrl()` automatically replaces `{locale}`, `{country}`, and `{language}` in `path`.

---

## 2. Standard Success Response Formats

### 2.1 Single Entity (Object)
Preferred wrapped envelope (unwrapped automatically when `toData: true`, the default):

```json
{
  "success": true,
  "status": "success",
  "data": {
    "id": 42,
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "createdAt": "2026-01-15T09:00:00.000Z"
  }
}
```

With `toData: true` (default), `Api.get<User>(...)` returns:
```typescript
{
  id: 42,
  name: 'Alice Johnson',
  email: 'alice@example.com',
  createdAt: '2026-01-15T09:00:00.000Z',
  success: true,
  status: 'success',
  statusObject: { status: 200, statusText: 'OK', lastStatus: 'success', ... },
  errorObject: undefined
}
```

A flat JSON object without a `data` key (`{ "id": 42, "name": "Alice Johnson" }`) is also accepted and returned as-is with `statusObject` attached.

### 2.2 Plain List (Array Without Pagination Metadata)
```json
{
  "success": true,
  "status": "success",
  "data": [
    { "id": 1, "name": "Alice Johnson" },
    { "id": 2, "name": "Nguyễn Minh Anh" }
  ]
}
```

With `toData: true` (default), `ApiDataReturn` detects `isArray(response.data)` and returns the array `User[]` directly.

### 2.3 Paginated List (Array + Metadata)
> **Important (`toData` Unwrapping Rule)**: When `toData: true` (default) and root `response.data` is an array (`[]`), `ApiDataReturn` returns `response.data` directly and **discards sibling wrapper fields** (`meta`, `total`, `page`, `success`, `statusObject`).

To preserve pagination metadata reliably, use one of two patterns:

1. **Recommended (works with default `toData: true`)** — place `items` and `meta` inside `data`:
   ```json
   {
     "success": true,
     "status": "success",
     "data": {
       "items": [
         { "id": 1, "name": "Alice Johnson" }
       ],
       "meta": {
         "total": 120,
         "page": 1,
         "limit": 20,
         "totalPages": 6
       }
     }
   }
   ```
2. **Alternative (requires `toData: false` in `ApiFetch`)** — keep `data` as array with sibling `meta`:
   ```json
   {
     "success": true,
     "status": "success",
     "data": [
       { "id": 1, "name": "Alice Johnson" }
     ],
     "meta": {
       "total": 120,
       "page": 1,
       "limit": 20,
       "totalPages": 6
     }
   }
   ```

### 2.4 Mutations (`POST` / `PUT` / `PATCH` / `DELETE`)
- **Create / Update** (returning the created or updated entity):
  ```json
  {
    "success": true,
    "status": "success",
    "message": "Profile updated successfully",
    "data": {
      "id": 42,
      "name": "Alice Johnson"
    }
  }
  ```
- **Delete / Action Without Entity Payload**:
  ```json
  {
    "success": true,
    "status": "success",
    "message": "Item deleted"
  }
  ```

### 2.5 Primitives, Plain Text & Empty Bodies (`204 No Content`)
- **Primitive inside `data`** (`{ "data": "ok" }`, `{ "data": 42 }`, `{ "data": true }`): unwrapped to the primitive value when `toData: true`.
- **Non-JSON `Content-Type`** (e.g., `text/plain`, `text/html`): parsed via `response.text()` as `{ data: string }` — returns `string` when `toData: true`, or `{ data: string }` when `toData: false`.
- **Empty body / `204 No Content` / invalid JSON**: safely resolves to `{}` without throwing `SyntaxError`.
- **Root falsy primitives (`false`, `0`, `""`)**: normalized to `{ success: false }` by `ApiDataReturn`.

---

## 3. Standard Error Response Formats

### 3.1 Canonical Error Envelope
All backend error responses (`4xx`, `5xx`) and `ApiResponseEmulator` error scenarios MUST use this structure:

```json
{
  "success": false,
  "status": "error",
  "code": "NOT_FOUND",
  "message": "Requested user was not found",
  "error": {
    "code": "NOT_FOUND",
    "message": "Requested user was not found"
  }
}
```

- **`success: false`** — explicit boolean failure flag read by `isApiSuccess()`.
- **`status: 'error' | 'warning'`** — semantic `ApiStatusType` (`'success' | 'error' | 'warning' | 'info'`). Both `'error'` and `'warning'` cause `isApiSuccess()` to return `false`.
- **`code`** (`string | number`) — stable machine-readable error code (e.g., `'UNAUTHORIZED'`, `'FORBIDDEN'`, `'NOT_FOUND'`, `'VALIDATION_ERROR'`, `'CONFLICT'`, `'SERVER_ERROR'`).
- **`message`** (`string`) — human-readable error message.
- **`error`** (`{ code?: string | number; message?: string }`) — optional nested error object. When `ApiDataReturn` unwraps a `data` object, `error.code` and `error.message` take precedence over top-level `code` and `message` if present.

> **Why `success: false` / `status: 'error'` is mandatory for emulators**: `ApiResponseEmulator` bypasses `fetch()` and has no HTTP `Response` status code. Including `success: false` and `status: 'error'` guarantees `isApiSuccess(response)` returns `false` identically in both mocked and live HTTP environments.

### 3.2 Field-Level Validation Error (`422` / `400`)
For form submissions and mutations, attach per-field validation messages mapped to real form field keys:

```json
{
  "success": false,
  "status": "error",
  "code": "VALIDATION_ERROR",
  "message": "Please correct the highlighted fields",
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please correct the highlighted fields"
  },
  "errors": {
    "email": ["Must be a valid email address"],
    "password": ["Must be at least 8 characters"]
  }
}
```

If wrapped in `data` (`{ success: false, status: 'error', code: 'VALIDATION_ERROR', message: '...', data: { errors: { ... } } }`), `ApiDataReturn` unwraps `data` and automatically copies `success`, `status`, `code`, `message`, and `error` onto the returned object.

### 3.3 Common Domain Error Codes

| HTTP Status | Recommended `code` | `ErrorCenter` Routing (`ApiInstance`) |
|---|---|---|
| `400` | `BAD_REQUEST` | `group: 'api-server'`, `code: String(errorCode \|\| 400)` |
| `401` | `UNAUTHORIZED` | `group: 'api'`, `code: 'unauthorized'` |
| `403` | `FORBIDDEN` | `group: 'api'`, `code: 'forbidden'` |
| `404` | `NOT_FOUND` | `group: 'api'`, `code: 'notFound'` |
| `409` | `CONFLICT` | `group: 'api-server'`, `code: String(errorCode \|\| 409)` |
| `422` | `VALIDATION_ERROR` | `group: 'api-server'`, `code: String(errorCode \|\| 422)` |
| `429` | `RATE_LIMIT` | `group: 'api-server'`, `code: String(errorCode \|\| 429)` |
| `500` | `SERVER_ERROR` | `group: 'api'`, `code: 'server'` |

---

## 4. Client-Side Transformation & Enrichment (`ApiDataReturn` & `ApiInstance`)

### 4.1 HTTP Errors (`status >= 400`) vs Transport Errors
- **HTTP errors (`status >= 400`) do NOT throw**: `Api.get` / `Api.post` / `Api.request` parse the response body, dispatch an event to `ErrorCenter` (unless `hideError: true`), and return `ApiData<T>`.
- **Network / runtime errors THROW**: DNS failure, connection refused, offline state, or request timeout (`TimeoutError` / `AbortError`) reject the promise and must be caught with `try / catch`:
  - `TimeoutError` -> `ErrorCenter` `{ group: 'api', code: 'timeout', details }`
  - `AbortError` -> silently ignored (not sent to `ErrorCenter`)
  - Offline (`!isOnLine()`) -> `ErrorCenter` `{ group: 'api', code: 'offline', details }`
  - Other exception -> `ErrorCenter` `{ group: 'api', code: 'unknown', details }`

### 4.2 Metadata Merged onto Returned Objects (`ApiDataItem<T>`)
When `ApiDataReturn` returns a plain object (`isObjectNotArray(result)`):
1. **Merged root keys**: `success`, `status`, `code`, `message`, `error` are copied from the outer envelope onto the unwrapped `data` object (without overwriting keys already present inside `data`).
2. **`statusObject?: ApiStatusItem`** (always attached to plain objects):
   - `status?: number` — HTTP status code (e.g., `200`, `404`, `500`).
   - `statusText?: string` — HTTP status text (e.g., `'Not Found'`).
   - `lastStatus?: ApiStatusType` — extracted `status` field from raw response.
   - `lastCode?: string` — extracted `code` field from raw response.
   - `lastMessage?: string` — extracted `message` field from raw response.
   - `lastResponse?: unknown` — raw parsed response before unwrapping.
   - `error?: string` — stringified exception if a network/runtime error occurred.
3. **`errorObject?: ApiErrorItem`** (attached when HTTP `status >= 400`, `!hideError`, and `initError !== false`):
   - `getCode(): string | number | undefined` — matched `ApiError` rule code.
   - `getMessage(): string | undefined` — matched `ApiError` rule message (static or dynamic factory).
   - `getStatus(): number` — HTTP status code from `Response`.
   - `getMethod(): ApiMethodItem` — request HTTP method.
   - `getResponse(): Response` — raw Fetch `Response`.
   - `getError(): ApiErrorStorageItem | undefined` — matched storage rule.

> For array (`T[]`) or primitive return values, `statusObject` and `errorObject` are **not** attached to the returned value. Read `Api.getStatus()` when global last-request status metadata is needed.

---

## 5. Success Evaluation Rules (`isApiSuccess`)

Always check responses with `isApiSuccess(response)` instead of manual ad-hoc checks. `isApiSuccess(data)` evaluates in this exact priority order:

1. `isArray(data)` -> **`true`**
2. `!isObjectNotArray(data)` (`null`, `undefined`, primitive) -> **`false`**
3. Any explicit failure indicator (`data.success === false`, `data.status === 'error'`, `data.status === 'warning'`, or truthy `data.errorObject`) -> **`false`**
4. Any explicit success indicator (`data.status === 'success'` or `data.success === true`) -> **`true`**
5. `data.statusObject?.status` exists -> **`true`** if HTTP `200–299`, otherwise **`false`**
6. None of `status`, `success`, `statusObject` exist on `data` -> **`true`** if `Api.getStatus().getStatus()` is HTTP `200–299`, otherwise **`false`**
7. Otherwise -> **`false`**

---

## 6. TypeScript Consumption Patterns

### 6.1 Reading Data & Extracting Errors Safely
```typescript
import {
  Api,
  isApiSuccess,
  type ApiData
} from '@dxtmisha/functional-basic'

interface User {
  id: number
  name: string
  email: string
}

interface ValidationPayload {
  errors?: Record<string, string[]>
}

export async function updateUser(
  id: number,
  payload: Partial<User>
): Promise<{ user?: User; errorMessage?: string; fieldErrors?: Record<string, string[]> }> {
  try {
    const response: ApiData<User & ValidationPayload> = await Api.patch<User & ValidationPayload>({
      path: `users/${id}`,
      request: payload
    })

    if (!isApiSuccess(response)) {
      return {
        errorMessage: response.errorObject?.getMessage()
          ?? response.message
          ?? response.statusObject?.lastMessage
          ?? 'Request failed',
        fieldErrors: response.errors
      }
    }

    return { user: response }
  } catch (error) {
    return {
      errorMessage: Api.getStatus().getError() ?? String(error)
    }
  }
}
```

### 6.2 Registering Known Backend Error Rules (`ApiError.add`)
```typescript
import { ApiError, ApiMethodItem } from '@dxtmisha/functional-basic'

ApiError.add({
  url: /users\/login$/,
  method: ApiMethodItem.post,
  status: 401,
  code: 'INVALID_CREDENTIALS',
  message: 'Invalid email or password'
})
```

---

## 7. Quick Checklist for Backend & Mock Authors

1. **Wrap objects consistently** in `{ success, status, data }` (or `{ success: true, data: { items, meta } }` for paginated lists when using default `toData: true`).
2. **Always include `success: false`, `status: 'error'`, `code`, and `message`** (plus matching `error: { code, message }`) on every error response and mock error scenario.
3. **Never rely solely on HTTP status codes** for error signaling — include explicit `success: false` / `status: 'error'` so `isApiSuccess()` works identically with `ApiResponseEmulator` and live HTTP.
4. **Use `toData: false`** whenever an endpoint returns `{ data: T[], meta: ... }` at the root level and you need `meta` preserved.
5. **Always check `isApiSuccess(response)`** for HTTP/business errors and wrap `Api.*` calls in `try / catch` for network/timeout failures.
6. **Keep `Content-Type: application/json`** (or `*+json`) on JSON endpoints so `ApiDataReturn` parses JSON instead of falling back to `{ data: text }`.
