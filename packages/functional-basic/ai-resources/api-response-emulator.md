# API Response Emulator Guide (`ApiResponseEmulator`)

Mandatory instructions for AI coding assistants on configuring, discovering, and controlling mocked API responses during automated and visual testing with `@dxtmisha/functional-basic`.

---

## 1. Purpose & Scope

`ApiResponseEmulator` is a static registry of named API response mocks built on top of `Api.getResponse()` (`ApiResponse`). It is designed specifically for automated testing and AI-driven visual/browser testing:

- **Testing Only**: Register emulators and call `registerWindow()` strictly in test, Storybook, or local development environments — never in production bundles.
- **Shared Registry**: Intentionally shared across SSR requests without per-request isolation.
- **Automatic `devMode`**: Every call to `ApiResponseEmulator.add(...)` automatically enables `Api.getResponse().setDevMode(true)` so repeated requests, mutating HTTP methods (`POST`, `PUT`, `PATCH`, `DELETE`), and `remove()` / `reset()` work reliably.
- **Deterministic Latency (`lag`)**: `ApiResponseItem.lag` accepts `boolean | number`. Pass a fixed number in milliseconds (e.g., `lag: 500`) for deterministic loading/skeleton visual tests; `lag: true` uses a random `0–2000ms` delay.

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
      request: '*any',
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

## 3. AI Browser & Visual Testing Workflow (`window.__apiResponseEmulator`)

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

## 4. Error Feedback & Validation

`setResponse`, `setResponses`, `addResponse`, and `addResponses` never fail silently:

- **Return Value**: Return `true` on success and `false` if the target emulator `id` or response `code` does not exist.
- **`ErrorCenter` Diagnostics**: Invalid lookups are routed through `ErrorCenter.on(...)` under group `'api-response-emulator'` with codes:
  - `'emulatorNotFound'` — unknown emulator `id`.
  - `'codeNotFound'` — unknown response `code` (includes the list of available `codes` in `message` and `details`).
- **No Corrupted State**: Invalid `setResponse` calls do not overwrite `active` with a non-existent code.

---

## 5. API Reference

### Constants & Types (`@dxtmisha/functional-basic`)
- `API_RESPONSE_EMULATOR_DEFAULT`: `'default'` — default response key when no active override is set.
- `API_RESPONSE_EMULATOR_WINDOW_KEY`: `'__apiResponseEmulator'` — default property name on `window`.
- `ApiResponseEmulatorItem`: `{ id: string; description?: string; emulator: Omit<ApiResponseItem, 'response'>; responses: ApiResponseEmulatorResponses }`.
- `ApiResponseEmulatorInfo`: `{ id: string; description?: string; path: string; method: ApiMethod; activeCode: string; codes: string[] }`.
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

## 6. Operational Guidelines for AI Assistants

1. **Inspect before switching**: Always call `window.__apiResponseEmulator.getInfoList()` first to read real `id`s, `description`s, and available `codes`.
2. **Verify `boolean` returns**: Always check that `setResponse`, `setResponses`, `addResponse`, and `addResponses` returned `true` before capturing screenshots or asserting UI states.
3. **Prefer `resetActive()` between cases**: Use `resetActive()` to return to default mocks between scenarios; only use `ApiResponseEmulator.reset()` when tearing down the test suite.
4. **Use numeric `lag` for loading states**: Prefer fixed numeric `lag` (e.g., `lag: 500`) over `lag: true` whenever testing skeleton loaders or loading spinners so visual captures are deterministic.
5. **Respect `ErrorCenter`**: Never replace `ErrorCenter.on(...)` diagnostics with direct `console.*` logging when extending `ApiResponseEmulator`.
