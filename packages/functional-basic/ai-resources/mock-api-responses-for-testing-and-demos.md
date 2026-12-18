---
name: mock-api-responses-for-testing-and-demos
description: Register, design, and control deterministic mocked API responses using ApiResponseEmulator in @dxtmisha/functional-basic. Use when building test, Storybook, or demo page API fixtures, covering empty/error/pagination/volume scenarios, or switching active mocks via window.__apiResponseEmulator during browser visual testing.
---

# Working with API Response Emulators (`ApiResponseEmulator`)

Practical guide for registering, designing, and controlling mocked API responses during automated, Storybook, and browser visual testing in `@dxtmisha/functional-basic`.

> Use `ApiResponseEmulator` strictly in test, Storybook, or local development environments — never in production bundles. The registry is intentionally shared across SSR requests without per-request isolation.

---

## 1. Registration & Core Behavior

Register emulators with `ApiResponseEmulator.add(...)` and expose browser controls with `ApiResponseEmulator.registerWindow()`:

```typescript
import { ApiMethodItem, ApiResponseEmulator } from '@dxtmisha/functional-basic'

ApiResponseEmulator.add([
  {
    id: 'users-list',
    description: 'Paginated users list (supports search, status, page, limit)',
    emulator: {
      path: 'users',
      method: ApiMethodItem.get,
      lag: 250 // Fixed ms for deterministic skeleton/loading tests; true = random 0–2000ms
    },
    responses: {
      default: { data: [{ id: 1, name: 'Alice Johnson' }] },
      empty: { data: [] },
      error: {
        success: false,
        status: 'error',
        code: 'SERVER_ERROR',
        message: 'Failed to load users'
      }
    }
  }
])

// Exposes controls at window.__apiResponseEmulator (DOM runtime only)
ApiResponseEmulator.registerWindow()
```

### Important Behaviors
- **Auto `devMode` & Wildcard Matching**: `add()` enables `Api.getResponse().setDevMode(true)` (allowing repeated, mutating requests and `remove()`) and defaults `emulator.request` to `'*any'` when omitted (pass an explicit `request` only to restrict matching).
- **Replace by `id`**: Re-adding an emulator with an existing `id` automatically removes the previous entry from `ApiResponse` and replaces it.
- **Bypasses `ApiDataReturn`**: `Api` returns the evaluated emulator value directly without `toData` unwrapping or attaching `statusObject` / `errorObject`. Author mock payloads in the **final processed shape** expected by consumers, and always include `success: false` and `status: 'error'` on error mocks so `isApiSuccess()` matches live HTTP behavior.
- **Missing code fallback**: If the active response code (or `'default'`) is missing from `responses`, the emulator returns `{ success: false, status: 'error', code, message, error: { code, message } }`.

---

## 2. Designing Mock Scenarios

Never limit an emulator to a single static happy-path object. Cover business states, data volumes, request parameters, and visual edge cases:

### State & Volume Matrix
- **General & Error States**: `default` (prefer `(request) => ...` for lists/search), `empty`, `notFound`, `partialData` (optional/nullable fields omitted or `null`), `longContent` (long unbroken URLs/emails, multi-line text, numeric extremes), `error` (`500`), `validationError` (`422` with field-keyed `errors`), `unauthorized` (`401`), `forbidden` (`403`), `conflict` (`409`), `partialSuccess`.
- **List Cardinalities**:

| Code | Records | What It Verifies |
|---|---|---|
| `empty` | `0` | Empty state UI, zero counters, hidden pagination |
| `single` | `1` | Singular/plural copy, single-row layout |
| `few` | `2–5` | Short list without scrollbars |
| `default` | `10–25` | Standard production page size |
| `large` | `50–200` | Scrolling, sticky headers, multi-page pagination |
| `veryLarge` | `500–2000+` | Render speed, filter responsiveness, large page digits |

### Rules for Realistic & Deterministic Mocks
- **Generate large lists programmatically** (`Array.from({ length }, ...)`), keeping `total`, `page`, `limit`, `totalPages`, and `hasMore` consistent with incoming params.
- **React to `request` params**: Filter/sort/paginate dynamically on `GET` lists; cover search cases (`searchFound`, `searchPartial`, `searchEmpty` distinct from `empty`, whitespace `""`/`"   "`, Unicode/diacritics, regex metacharacters like `"C++"`, `"$100"`). On mutations (`POST`/`PUT`/`PATCH`/`DELETE`), echo normalized submitted values or return field-level `validationError` messages.
- **Strict determinism & typing**: Never use `Math.random()`, `Date.now()`, or `new Date()` in fixtures (use fixed base dates and index formulas). Type payloads against real response interfaces (`satisfies`) and use realistic domain data (never `"test"`, `"foo"`).

```typescript
interface UserRecord {
  id: number
  name: string
  email: string
  status: 'active' | 'inactive'
}

interface UsersRequest {
  search?: string
  status?: UserRecord['status']
  page?: number
  limit?: number
}

const createUsers = (count: number): UserRecord[] =>
  Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    name: ['Alice Johnson', 'Nguyễn Minh Anh', 'Дмитрий Соколов'][index % 3] + ` #${index + 1}`,
    email: `user.${index + 1}@example.com`,
    status: index % 4 === 0 ? 'inactive' : 'active'
  }))

const BASE_USERS = createUsers(24)

const paginateUsers = (dataset: readonly UserRecord[], request?: UsersRequest) => {
  const query = (request?.search ?? '').trim().toLowerCase()
  const page = Math.max(1, Number(request?.page ?? 1))
  const limit = Math.max(1, Number(request?.limit ?? 10))
  const filtered = dataset.filter(user =>
    (!request?.status || user.status === request.status)
    && (!query || user.name.toLowerCase().includes(query) || user.email.toLowerCase().includes(query))
  )

  return {
    data: filtered.slice((page - 1) * limit, page * limit),
    meta: { total: filtered.length, page, limit, totalPages: Math.max(1, Math.ceil(filtered.length / limit)) }
  }
}

ApiResponseEmulator.add({
  id: 'users-list',
  description: 'Paginated users list (supports search, status, page, limit)',
  emulator: { path: 'users', method: ApiMethodItem.get, lag: 250 },
  responses: {
    default: request => paginateUsers(BASE_USERS, request as UsersRequest | undefined),
    empty: { data: [], meta: { total: 0, page: 1, limit: 10, totalPages: 1 } },
    single: request => paginateUsers(BASE_USERS.slice(0, 1), request as UsersRequest | undefined),
    large: request => paginateUsers(createUsers(120), request as UsersRequest | undefined),
    searchEmpty: { data: [], meta: { total: 0, page: 1, limit: 10, totalPages: 1 } },
    longContent: {
      data: [{
        id: 1,
        name: 'Alexandr Konstantinopolsky-Vasilievich Senior Principal Enterprise Architect',
        email: 'very.long.department.representative+enterprise@sub.organization-domain.example.com',
        status: 'active'
      }],
      meta: { total: 1, page: 1, limit: 10, totalPages: 1 }
    },
    error: { success: false, status: 'error', code: 'SERVER_ERROR', message: 'Failed to load users' }
  }
})
```

---

## 3. Browser & Visual Testing Workflow (`window.__apiResponseEmulator`)

When controlling mocks via Chrome DevTools, Playwright, or Xcode Simulator:

```javascript
// 1. Discover registered IDs and available codes first (never guess)
const list = window.__apiResponseEmulator.getInfoList()
const info = window.__apiResponseEmulator.getInfo('users-list')

// 2. Switch scenarios and ALWAYS check the boolean return value
const ok = window.__apiResponseEmulator.setResponse('users-list', 'empty')
const batchOk = window.__apiResponseEmulator.setResponses({
  'users-list': 'large',
  'user-profile': 'error'
})
window.__apiResponseEmulator.setResponse('users-list', undefined) // Reset one to 'default'

// 3. Inject ad-hoc payloads at runtime without editing source files
window.__apiResponseEmulator.addResponse('users-list', 'custom-case', { data: [] }) // Adds & activates
window.__apiResponseEmulator.addResponses('users-list', { empty: { data: [] } }) // Merges without activating

// 4. Reset all active overrides back to 'default' between test cases
window.__apiResponseEmulator.resetActive()
```

- Use `resetActive()` between test cases; call `ApiResponseEmulator.reset()` only when tearing down the test suite.

---

## 4. Error Diagnostics (`ErrorCenter`)

`setResponse`, `setResponses`, `addResponse`, and `addResponses` never fail silently or corrupt `active` state:
- Return `false` if the target `id` or `code` does not exist.
- Report diagnostics via `ErrorCenter.on(...)` under `group: 'api-response-emulator'` with codes `'emulatorNotFound'` and `'codeNotFound'` (including available `codes` in `message` and `details`).
