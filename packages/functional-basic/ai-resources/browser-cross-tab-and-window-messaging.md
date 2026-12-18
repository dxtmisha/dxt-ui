---
name: browser-cross-tab-and-window-messaging
description: Send and receive cross-tab and cross-window messages on the same origin using BroadcastMessage in @dxtmisha/functional-basic (instead of raw BroadcastChannel). Use when synchronizing auth, logout, or state events across browser tabs safely across SSR and DOM runtimes.
---

# Cross-Tab Messaging (`BroadcastMessage`)

Practical guide for sending and receiving messages across browser tabs and windows on the same origin using `BroadcastMessage` in `@dxtmisha/functional-basic`.

> Use `BroadcastMessage<Message>` instead of raw `BroadcastChannel`. It is SSR-safe (`isDomRuntime()` guard) and routes channel initialization/send errors to `ErrorCenter`.

---

## 1. Creating, Listening & Sending

```typescript
import { BroadcastMessage } from '@dxtmisha/functional-basic'

type AuthEvent = { type: 'login' | 'logout'; userId?: string }

const channel = new BroadcastMessage<AuthEvent>(
  'auth-sync',
  (event) => {
    // Runs in OTHER tabs/windows (or other instances) on the same origin
    if (event.data.type === 'logout') {
      handleLogout()
    }
  },
  (errorEvent) => {
    // Optional: handles BroadcastChannel messageerror (e.g. deserialization failure)
  }
)

// Send structured-cloneable payloads to other tabs
channel.post({ type: 'logout' })

// Update handlers dynamically (fluent chaining)
channel.setCallback((event) => console.info(event.data))

// Always close the channel on unmount / cleanup
channel.destroy()
```

---

## 2. Key Behaviors & Gotchas

- **SSR-Safe No-Op**: On the server (`!isDomRuntime()`), no `BroadcastChannel` is opened — `getChannel()` returns `undefined` and `post()` safely does nothing.
- **No Self-Echo**: Per `BroadcastChannel` semantics, `post()` delivers messages to *other* tabs/windows (or other `BroadcastMessage` instances) — not to the sender instance itself.
- **Structured Clone Only**: Payloads must be structured-cloneable (plain objects, arrays, primitives, `Blob`, etc.) — do not pass functions, DOM nodes, or class instances with methods.
- **Browser-Scoped Prefixing**: Channel names are automatically prefixed (`name_<uaHash>__${name}`, cached in `DataStorage` under `'__ui:broadcast-name__'`), so you only need a short logical `name` like `'auth-sync'`.
- **Error Routing**: Constructor failures (e.g. unsupported `BroadcastChannel`) and synchronous `post()` errors are dispatched to `ErrorCenter` (`group: 'broadcast'`, `code: 'error'`); pass a custom `errorCenter` as the 4th constructor argument to override.
