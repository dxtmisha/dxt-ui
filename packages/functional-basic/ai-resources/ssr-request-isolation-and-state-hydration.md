---
name: ssr-request-isolation-and-state-hydration
description: Isolate per-request SSR singletons and state (via AsyncLocalStorage or server request context) and hydrate JSON state to the browser using ServerStorage in @dxtmisha/functional-basic (instead of module-level global variables in SSR). Use when wiring SSR request context, creating request-scoped singletons/services, or transferring SSR state to the client.
---

# Request-Isolated SSR Storage & Hydration (`ServerStorage`)

Practical guide for storing per-request singletons and state safely across SSR and browser runtimes using `ServerStorage` in `@dxtmisha/functional-basic`.

> Never store request- or user-scoped state in module-level variables (`let service = ...`) in SSR applications. Wrap lazy initialization in `ServerStorage.get()` instead.

---

## 1. Server Context Initialization (`ServerStorage.init`)

During SSR (`!isDomRuntime()`), bind `ServerStorage` once at server startup to a resolver returning the current request context object (e.g., via `AsyncLocalStorage` or Nitro/H3 event context):

```typescript
import { ServerStorage } from '@dxtmisha/functional-basic'

// Configure once on server startup (first init() call wins; use reset() in tests)
ServerStorage.init(() => asyncLocalStorage.getStore()?.requestContext)
```

- **How isolation works**: State is attached to `context['__ui:server-storage__']`, keeping parallel SSR requests completely isolated.
- **Missing context fallback**: If `init()` was not called or the listener returns `undefined` (or throws), `ServerStorage` falls back to a **process-wide in-memory object** (shared across requests) and reports `{ group: 'storage', code: 'context' }` to `ErrorCenter`.
- **Suppressing context errors**: Call `ServerStorage.setErrorStatus(true)` (e.g. in CLI scripts/unit tests without an SSR request context) or pass `reportContextError: false` to `ServerStorage.get()`.

---

## 2. Reading, Writing & Lazy Singletons

```typescript
import { ServerStorage } from '@dxtmisha/functional-basic'

// 1. Lazy per-request singleton (factory runs once per request/browser session)
export function getUserSession(): UserSession {
  return ServerStorage.get('app:user-session', () => new UserSession())
}

// 2. Read without initializing (returns undefined if missing)
const current = ServerStorage.get<UserSession>('app:user-session')

// 3. Explicit write, existence check, and removal
ServerStorage.set('app:theme', 'dark')
const exists = ServerStorage.has('app:theme') // true
ServerStorage.remove('app:theme')
```

- **Storing functions**: Both `get()` and `set()` invoke function arguments via `executeFunction()`. To store a function itself, wrap it in a factory: `ServerStorage.set('my-fn', () => myFn)`.

---

## 3. SSR-to-Client Hydration (`hydration: true`)

Pass `hydration = true` as the 3rd argument to `get()` or `set()` to transfer JSON-serializable state from SSR to the browser:

```typescript
// Server (SSR): mark serializable data for hydration
const config = ServerStorage.get('app:public-config', () => ({ region: 'vn' }), true)

// Inject safe <script id="__ui:server:storage:id__"> into SSR HTML
const hydrationScript = ServerStorage.toString()
```

- **Client startup**: In the browser (`isDomRuntime()`), `ServerStorage` automatically parses the hydration script on first access and populates its client-side store.
- **JSON-only rule**: Only set `hydration: true` on plain JSON-serializable values — never on class instances with methods, functions, or sensitive secrets.
