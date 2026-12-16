# API Response Emulator Guide (`ApiResponseEmulator`)

Mandatory instructions for AI coding assistants on configuring, discovering, and controlling mocked API responses during automated and visual testing with `@dxtmisha/functional-basic`.

---

## 1. Purpose & Scope

`ApiResponseEmulator` is a static registry of named API response mocks built on top of `Api.getResponse()` (`ApiResponse`). It is designed specifically for automated testing and AI-driven visual/browser testing:

- **Testing Only**: Register emulators and call `registerWindow()` strictly in test, Storybook, or local development environments — never in production bundles.
- **Shared Registry**: Intentionally shared across SSR requests without per-request isolation.
- **Automatic `devMode`**: Every call to `ApiResponseEmulator.add(...)` automatically enables `Api.getResponse().setDevMode(true)` so repeated requests, mutating HTTP methods (`POST`, `PUT`, `PATCH`, `DELETE`), and `remove()` / `reset()` work reliably.
- **Default Wildcard Matching (`request: '*any'`)**: `ApiResponseEmulator.add(...)` defaults `emulator.request` to `'*any'` whenever omitted, so endpoints match any request parameters automatically (pass an explicit `emulator.request` only when restricting an emulator to a specific payload).
- **Deterministic Latency (`lag`)**: `ApiResponseItem.lag` accepts `boolean | number`. Pass a fixed number in milliseconds (e.g., `lag: 500`) for deterministic loading/skeleton visual tests; `lag: true` uses a random `0–2000ms` delay.
- **Already-Processed Return Value (Bypasses `ApiDataReturn`)**: `ApiInstance.fetch()` returns the emulated value directly without passing it through `ApiDataReturn` (`toData` unwrapping of `data.data`, metadata copying, or `statusObject` / `errorObject` attachment). Author mock payloads in the **final processed shape** expected by `Api.request()` / `useApi*` consumers (not the raw wrapped backend envelope, unless the caller expects `toData: false` or `data` is already part of the final contract).

---

## 2. Registering Emulators (App / Test Setup)

Register one or more emulators with `ApiResponseEmulator.add(...)` and expose browser controls with `ApiResponseEmulator.registerWindow()`:

```typescript
import {
  ApiMethodItem,
  ApiResponseEmulator
} from '@dxtmisha/functional-basic'

ApiResponseEmulator.add([
  {
    id: 'users-list',
    description: 'Paginated list of users on the Users page',
    emulator: {
      path: 'users',
      method: ApiMethodItem.get,
      lag: 300
    },
    responses: {
      default: {
        data: [{ id: 1, name: 'Alice' }]
      },
      empty: {
        data: []
      },
      error: {
        success: false,
        status: 'error',
        code: 'SERVER_ERROR',
        message: 'Failed to load users'
      },
      dynamic: (request) => ({
        data: [{ id: 2, name: `Filtered: ${JSON.stringify(request)}` }]
      })
    }
  }
])

// Expose controls on window.__apiResponseEmulator (SSR-safe via isDomRuntime())
ApiResponseEmulator.registerWindow()
```

- Always provide a meaningful `id`, optional `description`, and a `default` key in `responses`.
- If an emulator with the same `id` is added again, the previous entry is automatically removed from `ApiResponse` and replaced.
- If the active response code (or `'default'` when no override is set) does not exist in `responses`, the emulator returns a structured error object: `{ success: false, status: 'error', code, message, error: { code, message } }`.

---

## 3. Rules for Designing Prepared Emulator Scenarios

When authoring prepared emulator suites for an application, Storybook, or automated/visual test harness, **never limit an emulator to a single static happy-path object**. Every prepared emulator MUST be designed as a complete, realistic test matrix covering all practical business states, data volumes, request parameters, and UI edge cases.

### 3.1 Full Scenario Coverage (All Possible Endpoint States)

Analyze the endpoint's TypeScript contract, UI consumers, and business logic, and register responses for every state the UI can encounter:

- **Happy Paths**:
  - `default` — realistic baseline response (for lists/searches, prefer a dynamic request-aware handler over a static array).
  - Domain-specific business states where applicable (e.g. `draft`, `published`, `archived`, `pending`, `readonly`, `admin`, `guest`).
- **Empty & Missing States**:
  - `empty` — empty collection (`data: []`, `total: 0`) to verify empty-state placeholders and CTAs.
  - `notFound` — missing entity (`404`-equivalent payload) for detail pages and direct links.
  - `partialData` / `minimal` — valid records where optional/nullable fields (`avatar`, `description`, `phone`, `tags`, `metadata`) are omitted or `null`, testing fallback rendering and null safety.
- **Error & Edge Transport States**:
  - `error` / `serverError` — unexpected backend failure (`500`-equivalent structured error).
  - `validationError` — field-level validation errors (`422`-equivalent) mapped to real form field keys for `POST` / `PUT` / `PATCH` endpoints.
  - `unauthorized` / `forbidden` — authentication expiry (`401`) and permission denial (`403`) states.
  - `conflict` / `rateLimit` — duplicate resource (`409`) or throttling (`429`) when relevant to mutations.
  - `partialSuccess` — batch/bulk endpoints where some items succeed and others return per-item errors.
- **Loading & Slow Network**:
  - Use deterministic numeric `lag` (e.g., `lag: 500`) to test skeleton loaders, spinners, disabled submit buttons, and concurrent request cancellation without flaky timing.

### 3.2 List & Collection Volume Matrix (Small to Very Large)

Whenever an endpoint returns a list, table, feed, select options, or paginated collection, prepared scenarios **MUST** cover the full record-count spectrum so layout, scrolling, sticky headers, pagination, and performance are verified across extremes:

| Code | Record Count | What It Verifies |
|---|---|---|
| `empty` | `0` | Empty state UI, zero counters, hidden pagination |
| `single` | `1` | Singular/plural copy, single-row borders, minimal layout height |
| `few` | `2–5` | Short list fitting inside the viewport without scrollbars |
| `default` | `10–25` | Realistic standard page size matching production defaults |
| `large` | `50–200` | Vertical/horizontal scrolling, sticky headers/footers, multi-page pagination (first, middle, last partial page) |
| `veryLarge` | `500–2000+` | Stress testing render speed, layout stability, search/filter responsiveness, and high page/counter digits |

- **Generate Large Datasets Programmatically**: Build `large` and `veryLarge` lists with deterministic `Array.from({ length }, ...)` factories — never hardcode hundreds of repetitive object literals.
- **Keep Pagination Metadata Consistent**: Always calculate `total`, `page`, `limit` / `perPage`, `totalPages`, and `hasMore` from the actual dataset length and incoming pagination params (including out-of-range `page` handling).

### 3.3 Request-Aware & Parameter-Driven Responses

Whenever an endpoint accepts input parameters (search queries, filters, sorting, pagination, route parameters, or form payloads), **do NOT ignore `request` with a hardcoded static response**:

1. **Dynamic Factory Functions `(request) => ...` (Wildcard Matching by Default)**:
   Because `ApiResponseEmulator` defaults `emulator.request` to `'*any'` automatically, inspect the incoming `request` object inside `default` (or dedicated dynamic scenarios) and compute a coherent response that genuinely corresponds to the submitted values. Specify an explicit `emulator.request` only if you need to bind an emulator to a narrow payload shape.
2. **Search Parameters (`search` / `query` / `q`) — Realistic Behavior & Edge Cases**:
   - **Dynamic Matching (`default`)**: Filter a plausible dataset against the incoming search term using case-insensitive substring matching (and multi-field matching such as `name`, `email`, `code`, `description`). Every returned item MUST realistically match the query — never return synthetic debug text like `"Filtered: {...}"` in prepared app mocks.
   - **Partial / Inexact Matches (`searchPartial`)**: Ensure partial substrings (e.g., searching `"nguyen"` or `"ali"`) return believable matching records (`"Nguyễn Minh Anh"`, `"Alice Johnson"`).
   - **Matched Result (`searchFound`)**: Deterministic preset guaranteeing realistic search hits for automated assertions and highlight rendering.
   - **No Matches (`searchEmpty`)**: Empty search result (`data: []`, `total: 0`) distinct from an empty catalog (`empty`), allowing tests to verify *"Nothing found for your query"* vs *"No records yet"* UX.
   - **Special & Boundary Queries**: Handle empty/whitespace-only strings (`""`, `"   "` -> return full list), diacritics/Unicode (`"Nguyễn"`, `"Привет"`, `"東京"`), and punctuation/regex metacharacters (`"C++"`, `"$100"`, `"user+tag@example.com"`) safely without throwing or corrupting results.
3. **Filters, Sorting & Pagination Coherence**:
   - Apply incoming `status`, `category`, `role`, date ranges, `sort`, `sortDir` (`asc` / `desc`), `page`, and `limit` to the mock dataset so interacting with UI controls produces authentic, verifiable changes.
4. **Mutations (`POST` / `PUT` / `PATCH` / `DELETE`)**:
   - In success responses, reflect realistic normalized values from the submitted `request` payload (e.g., echoing submitted fields with a deterministic `id` and ISO timestamp).
   - In `validationError` responses, validate real required/format rules or return realistic field-keyed error messages matching the form's schema.

### 3.4 Realistic Data, Visual Edge Cases & Determinism

Prepared mocks MUST look and behave like real production payloads:

- **Plausible Domain Data**: Use realistic names, emails, phones, addresses, ISO 8601 timestamps, statuses, and numeric values matching actual domain semantics — never use meaningless placeholders (`"test"`, `"foo"`, `"asdf"`, `"item 1"`).
- **Typography & Overflow Stress (`longContent`)**: Provide a scenario (or dedicated items) containing very long unbroken strings (URLs, emails, SKUs), long multi-word titles, multi-line descriptions, and extreme numeric boundaries (`0`, `0.01`, `-500`, `9999999.99`) to verify truncation (`text-overflow: ellipsis`), line clamping, wrapping, and table column stability.
- **Multilingual & Unicode Diversity**: Include realistic Latin, Cyrillic, Vietnamese diacritics (`Nguyễn Thị Lan`, `Hồ Chí Minh`), CJK, and multi-byte Emoji where user text is rendered.
- **Zero Non-Determinism**: Never call `Math.random()`, `Date.now()`, or `new Date()` (current clock) inside prepared fixtures. Use fixed base dates and deterministic index-based formulas so unit tests and visual regression screenshots are 100% reproducible.
- **Strict Type Alignment**: Type mock payloads against the application's actual API response interfaces (`satisfies` or typed builder helpers) so contract changes are caught by TypeScript immediately.

### 3.5 Naming Conventions & Discoverability

- **Canonical Scenario Codes**: Standardize response keys across endpoints so AI agents and developers recognize them instantly in `getInfoList()`:
  - General: `default`, `empty`, `notFound`, `error`, `unauthorized`, `forbidden`, `validationError`, `conflict`, `partialSuccess`
  - Cardinality: `single`, `few`, `large`, `veryLarge`
  - Search / Data edge cases: `searchFound`, `searchPartial`, `searchEmpty`, `longContent`, `partialData`
- **Informative `description`**: Always document the endpoint's purpose and supported request parameters (e.g. `"Users table endpoint (supports search, status, sort, sortDir, page, limit)"`) in `description`.

### 3.6 Complete Prepared Emulator Example (List + Search + Volumes + Errors)

```typescript
import {
  ApiMethodItem,
  ApiResponseEmulator
} from '@dxtmisha/functional-basic'

interface UserRecord {
  id: number
  name: string
  email: string
  role: 'admin' | 'editor' | 'viewer'
  status: 'active' | 'inactive'
  bio?: string | null
  createdAt: string
}

interface UsersRequest {
  search?: string
  status?: UserRecord['status']
  page?: number
  limit?: number
}

const SAMPLE_NAMES = [
  'Alice Johnson',
  'Nguyễn Minh Anh',
  'Дмитрий Соколов',
  'Hanna Lindqvist',
  'Trần Quốc Bảo',
  'Kenji Takahashi'
] as const

const createUsersDataset = (count: number): UserRecord[] => (
  Array.from({ length: count }, (_, index) => {
    const number = index + 1
    const name = `${SAMPLE_NAMES[index % SAMPLE_NAMES.length]} #${number}`

    return {
      id: number,
      name,
      email: `user.${number}@example.com`,
      role: (['admin', 'editor', 'viewer'] as const)[index % 3]!,
      status: index % 4 === 0 ? 'inactive' : 'active',
      bio: index % 3 === 0 ? null : `Operations specialist in department ${number}`,
      createdAt: `2026-01-${String((index % 28) + 1).padStart(2, '0')}T09:00:00.000Z`
    }
  })
)

const BASE_USERS = createUsersDataset(24)

const buildPaginatedResponse = (
  dataset: readonly UserRecord[],
  request?: UsersRequest
) => {
  const query = (request?.search ?? '').trim().toLowerCase()
  const page = Math.max(1, Number(request?.page ?? 1))
  const limit = Math.max(1, Number(request?.limit ?? 10))

  const filtered = dataset.filter((user) => {
    if (request?.status && user.status !== request.status) {
      return false
    }

    if (!query) {
      return true
    }

    return (
      user.name.toLowerCase().includes(query)
      || user.email.toLowerCase().includes(query)
      || (user.bio ?? '').toLowerCase().includes(query)
    )
  })

  const start = (page - 1) * limit
  const items = filtered.slice(start, start + limit)

  return {
    data: items,
    meta: {
      total: filtered.length,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(filtered.length / limit))
    }
  }
}

ApiResponseEmulator.add([
  {
    id: 'users-list',
    description: 'Paginated users list (supports search, status, page, limit)',
    emulator: {
      path: 'users',
      method: ApiMethodItem.get,
      lag: 250
    },
    responses: {
      // Request-aware baseline: realistic search, filter, and pagination
      default: (request) => buildPaginatedResponse(BASE_USERS, request as UsersRequest | undefined),

      // Cardinality matrix
      empty: { data: [], meta: { total: 0, page: 1, limit: 10, totalPages: 1 } },
      single: (request) => buildPaginatedResponse(BASE_USERS.slice(0, 1), request as UsersRequest | undefined),
      few: (request) => buildPaginatedResponse(BASE_USERS.slice(0, 3), request as UsersRequest | undefined),
      large: (request) => buildPaginatedResponse(createUsersDataset(120), request as UsersRequest | undefined),
      veryLarge: (request) => buildPaginatedResponse(createUsersDataset(1500), request as UsersRequest | undefined),

      // Search-specific deterministic scenarios
      searchFound: {
        data: BASE_USERS.filter(user => user.name.includes('Nguyễn')).slice(0, 3),
        meta: { total: 3, page: 1, limit: 10, totalPages: 1 }
      },
      searchEmpty: {
        data: [],
        meta: { total: 0, page: 1, limit: 10, totalPages: 1 }
      },

      // Visual & data edge cases
      partialData: {
        data: [{
          id: 1,
          name: 'Minimal Profile',
          email: 'minimal@example.com',
          role: 'viewer',
          status: 'active',
          bio: null,
          createdAt: '2026-01-01T00:00:00.000Z'
        }],
        meta: { total: 1, page: 1, limit: 10, totalPages: 1 }
      },
      longContent: {
        data: [{
          id: 1,
          name: 'Alexandr Konstantinopolsky-Vasilievich Senior Principal Enterprise Architect',
          email: 'very.long.department.operations.representative+enterprise@sub.organization-domain.example.com',
          role: 'admin',
          status: 'active',
          bio: 'Long multi-sentence biography intended to validate wrapping, ellipsis truncation, row height alignment, and horizontal overflow resilience across desktop and mobile viewports.',
          createdAt: '2026-01-15T12:30:00.000Z'
        }],
        meta: { total: 1, page: 1, limit: 10, totalPages: 1 }
      },

      // Error states
      unauthorized: {
        success: false,
        status: 'error',
        code: 'UNAUTHORIZED',
        message: 'Session expired. Please sign in again.'
      },
      error: {
        success: false,
        status: 'error',
        code: 'SERVER_ERROR',
        message: 'Failed to load users list'
      }
    }
  }
])
```

---

## 4. AI Browser & Visual Testing Workflow (`window.__apiResponseEmulator`)

When running browser or visual tests (Chrome DevTools CDP / `evaluate_script`, Playwright, or Xcode Simulator), always follow this protocol:

### Step 1 — Discover Available Emulators First
Never guess emulator `id`s or response `code`s. Query the JSON-serializable registry summary first:

```javascript
window.__apiResponseEmulator.getInfoList()
// [
//   {
//     id: 'users-list',
//     description: 'Paginated list of users on the Users page',
//     path: 'users',
//     method: 'GET',
//     activeCode: 'default',
//     codes: ['default', 'empty', 'error', 'dynamic']
//   }
// ]

window.__apiResponseEmulator.getInfo('users-list')
```

### Step 2 — Switch Active Scenarios
Switch a single emulator or an entire multi-endpoint page scenario and **always check the returned `boolean`**:

```javascript
// Single emulator
const ok = window.__apiResponseEmulator.setResponse('users-list', 'empty')

// Reset a single emulator back to 'default'
window.__apiResponseEmulator.setResponse('users-list', undefined)

// Batch switch for composite page states
const allOk = window.__apiResponseEmulator.setResponses({
  'users-list': 'empty',
  'user-profile': 'error'
})
```

### Step 3 — Inject Ad-Hoc Responses On The Fly
Add custom test payloads dynamically without editing source files:

```javascript
// Add a single response and immediately activate its code
window.__apiResponseEmulator.addResponse('users-list', 'long-names', {
  data: [{ id: 1, name: 'Very Long User Name For Ellipsis Overflow Visual Check' }]
})

// Add or override multiple named responses without changing activeCode
window.__apiResponseEmulator.addResponses('users-list', {
  single: { data: [{ id: 1, name: 'Only One' }] },
  many: { data: Array.from({ length: 50 }, (_, index) => ({ id: index + 1, name: `User ${index + 1}` })) }
})
```

### Step 4 — Reset Between Test Cases
Call `resetActive()` between test cases to restore every emulator back to `'default'` **without** unregistering them:

```javascript
window.__apiResponseEmulator.resetActive()
```

---

## 5. Error Feedback & Validation

`setResponse`, `setResponses`, `addResponse`, and `addResponses` never fail silently:

- **Return Value**: Return `true` on success and `false` if the target emulator `id` or response `code` does not exist.
- **`ErrorCenter` Diagnostics**: Invalid lookups are routed through `ErrorCenter.on(...)` under group `'api-response-emulator'` with codes:
  - `'emulatorNotFound'` — unknown emulator `id`.
  - `'codeNotFound'` — unknown response `code` (includes the list of available `codes` in `message` and `details`).
- **No Corrupted State**: Invalid `setResponse` calls do not overwrite `active` with a non-existent code.

---

## 6. API Reference

### Constants & Types (`@dxtmisha/functional-basic`)
- `API_RESPONSE_EMULATOR_DEFAULT`: `'default'` — default response key when no active override is set.
- `API_RESPONSE_EMULATOR_WINDOW_KEY`: `'__apiResponseEmulator'` — default property name on `window`.
- `ApiResponseEmulatorItem`: `{ id: string; name?: string; description?: string; emulator: Omit<ApiResponseItem, 'response'>; responses: ApiResponseEmulatorResponses }`.
- `ApiResponseEmulatorInfo`: `{ id: string; name?: string; description?: string; path: string; method: ApiMethod; activeCode: string; codes: string[] }`.
- `ApiResponseEmulatorActiveMap`: `Record<string, string | undefined>`.
- `ApiResponseEmulatorResponses`: `Record<string, ApiResponseItem['response']> & { default?: ApiResponseItem['response'] }`.
- `ApiResponseEmulatorWindow`: interface of the object exposed at `window[key]`.

### `ApiResponseEmulator` Static Methods

| Method | Exposed on `window` | Description |
|---|:---:|---|
| `isActive(): boolean` | — | Returns `true` if at least one emulator is registered. |
| `has(id: string): boolean` | — | Checks whether an emulator with `id` is registered. |
| `get(id: string): ApiResponseEmulatorItem \| undefined` | — | Returns raw emulator configuration by `id`. |
| `getList(): ApiResponseEmulatorList` | — | Returns all raw emulator configurations. |
| `getInfo(id: string): ApiResponseEmulatorInfo \| undefined` | Yes | Returns JSON-serializable summary for one emulator. |
| `getInfoList(): ApiResponseEmulatorInfo[]` | Yes | Returns JSON-serializable summaries for all emulators. |
| `getResponse(id: string): ApiResponseItem \| undefined` | — | Returns the registered `ApiResponseItem` for `id`. |
| `getResponseList(): ApiResponseItem[]` | — | Returns all registered `ApiResponseItem` entries. |
| `setResponse(id: string, code?: string): boolean` | Yes | Activates `code` (or resets to `'default'` when `undefined`). |
| `setResponses(responses: ApiResponseEmulatorActiveMap): boolean` | Yes | Batch-updates active response codes for multiple emulators. |
| `add(item: ApiResponseEmulatorItem \| ApiResponseEmulatorList): void` | — | Registers or replaces one or more emulators and enables `devMode`. |
| `addResponse(id: string, code: string, response: ApiResponseItem['response']): boolean` | Yes | Adds/overrides a single response for `id` and activates `code`. |
| `addResponses(id: string, responses: ApiResponseEmulatorResponses): boolean` | Yes | Merges named responses into existing emulator `id`. |
| `remove(id: string): boolean` | — | Unregisters an emulator and clears its active code. |
| `reset(): void` | — | Removes all emulators from `ApiResponse` and clears `active`. |
| `resetActive(): void` | Yes | Clears all active overrides while keeping registered emulators. |
| `registerWindow(key?: string): void` | — | Registers controls on `window[key]` (default `'__apiResponseEmulator'`) in DOM runtimes. |

---

## 7. Operational Guidelines for AI Assistants

1. **Inspect before switching**: Always call `window.__apiResponseEmulator.getInfoList()` first to read real `id`s, `description`s, and available `codes`.
2. **Verify `boolean` returns**: Always check that `setResponse`, `setResponses`, `addResponse`, and `addResponses` returned `true` before capturing screenshots or asserting UI states.
3. **Prefer `resetActive()` between cases**: Use `resetActive()` to return to default mocks between scenarios; only use `ApiResponseEmulator.reset()` when tearing down the test suite.
4. **Use numeric `lag` for loading states**: Prefer fixed numeric `lag` (e.g., `lag: 500`) over `lag: true` whenever testing skeleton loaders or loading spinners so visual captures are deterministic.
5. **Respect `ErrorCenter`**: Never replace `ErrorCenter.on(...)` diagnostics with direct `console.*` logging when extending `ApiResponseEmulator`.
6. **Cover all realistic states & cardinalities**: When creating prepared emulators or running visual test passes, always exercise empty, small (`single`/`few`), standard (`default`), large (`large`/`veryLarge`), search/filter (matched, partial, empty, special chars), overflow (`longContent`/`partialData`), and error (`error`/`validationError`/`unauthorized`) states with realistic deterministic data.
