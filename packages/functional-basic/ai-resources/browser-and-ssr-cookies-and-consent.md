---
name: browser-and-ssr-cookies-and-consent
description: Cookies and consent blocking with Cookie, CookieStorage (CookieStorage.init for SSR), and CookieBlock. Use when reading, writing, or removing cookies across browser and SSR headers, or implementing GDPR/analytics cookie consent blocking.
---

# Working with Cookies & Consent Blocking (`Cookie*`)

Practical guide for reading, writing, removing, SSR-integrating, and consent-blocking cookies in `@dxtmisha/functional-basic`.

> Use `Cookie` / `CookieStorage` instead of manual `document.cookie` parsing or `Set-Cookie` string formatting. Both are isolated per SSR request via `ServerStorage`.

---

## 1. Reading, Writing & Removing (`Cookie` & `CookieStorage`)

- **`Cookie.getInstance<T>(name)`** (or `new Cookie<T>(name)`): Returns a per-request cached wrapper that remembers `CookieOptions` across calls.
- **`CookieStorage`**: Static facade for one-off `get`, `set`, `remove`, `update`, and SSR setup (`init`).

```typescript
import { Cookie, CookieStorage } from '@dxtmisha/functional-basic'

// 1. Instance-based (remembers options across updates/removals)
const authCookie = Cookie.getInstance<string>('auth')
authCookie.set('xyz', { age: 31536000, secure: true, sameSite: 'lax' })
const token = authCookie.get()
authCookie.remove()

// 2. Direct static access
CookieStorage.set('theme', 'dark', { age: 31536000, secure: true })
const theme = CookieStorage.get<string, string>('theme', 'light') // Sets 'light' if missing
CookieStorage.remove('theme')

// Re-sync in-memory cache from document.cookie if modified externally in DOM
CookieStorage.update()
```

### Important Defaults & Behaviors
- **Defaults**: `age` is in **seconds** (default `604800` = 7 days), `path` defaults to `'/'`, `sameSite` defaults to `'Strict'`.
- **RFC 6265bis `Secure` auto-flag**: `Secure` is added automatically whenever `sameSite === 'none'` or `partitioned: true`.
- **Type transformation**: `CookieStorage.get()` parses values with `transformation()` (converting `'true'`/`'false'`, numbers, and JSON-like strings automatically).
- **Matching `path` / `domain` on `remove()`**: Always pass the same `path` / `domain` used when setting the cookie (or use `Cookie.getInstance()`, which retains its `options`).

---

## 2. SSR Integration (`CookieStorage.init`)

During SSR (`!isDomRuntime()`), wire `CookieStorage.init(getListener, getListenerRaw, setListener)` to your server request/response adapter:

```typescript
import { CookieStorage } from '@dxtmisha/functional-basic'

CookieStorage.init(
  undefined, // Optional direct getter (key) => value; takes precedence over parsed cache
  () => request.headers.cookie ?? '', // Raw Cookie header for SSR parsing
  (key, value, formattedCookie, options) => {
    response.appendHeader('Set-Cookie', formattedCookie)
  }
)
```

- **Omitted parameters**:
  - Without `getListenerRaw` in SSR, initial cookie storage starts empty (`{}`). In the browser, `document.cookie` is used automatically.
  - Without `setListener` in SSR, writes stay in-memory for the current request only. In the browser, writes go directly to `document.cookie`.
- Without a request context on the server (`ServerStorage.hasContext()` is `false`) cookies are not remembered: `set()` only calls `setListener`, and `get()` re-reads `getListenerRaw`.
- Call `CookieStorage.reset()` in tests to clear listeners and the current request's cookie cache.

---

## 3. Consent / Global Cookie Blocking (`CookieBlock`)

`CookieBlock` manages a persistent block flag via `CookieBlockInstance` (stored in `DataStorage` under `'__ui:cookie-block__'`, isolated per SSR request via `ServerStorage`):

```typescript
import { CookieBlock, CookieStorage } from '@dxtmisha/functional-basic'

// Disable all cookie writes when user declines consent
CookieBlock.set(true)

if (!CookieBlock.get()) {
  // CookieStorage.set() / Cookie.set() silently no-op while blocked
  CookieStorage.set('analytics_id', 'abc')
}
```
