# CMS Authentication, Sessions & Security Rules

Guidelines for implementing and extending authentication, session management, password verification, and cookie transport in `@dxtmisha/cms-api`.

---

## 1. Core Architecture (`CmsAuth` / `CmsAuthSession`)

- **Orchestrator**: Always use `CmsAuth` (or `apiCmsAuth*` helpers) rather than manipulating the `sessions` table directly.
- **Token Security (`CmsAuthToken`)**:
  - Session tokens are 256-bit opaque random values.
  - **NEVER** store raw session tokens in PostgreSQL; only their SHA-256 hex digest (`tokenHash`) is persisted.
- **Password Security (`CmsPassword`)**:
  - **NEVER** implement custom inline password hashing or plain-text comparisons.
  - Configure `CmsPassword.init(hashFn, verifyFn)` once at server startup and rely on `CmsAuthCredentials`.
- **Rate Limiting (`CmsAuthRateLimiter`)**:
  - Login attempts are guarded via `CmsStorage` (`auth:rate-limit` group by default). Do not bypass rate limiting in production endpoints.

---

## 2. Framework-Agnostic Cookie Transport (`CmsAuthCookie`)

- `CmsAuthCookie` delegates all reading, writing, and clearing to `CookieStorage` from `@dxtmisha/functional-basic`.
- Default attributes: `httpOnly: true`, `secure: true`, `sameSite: 'lax'`, `path: '/'`.
- In SSR / server runtimes (Nitro/H3, Express, Fastify, Hono), ensure `CookieStorage.init(...)` is bound to the per-request context (e.g., via `AsyncLocalStorage` in `@dxtmisha/cms-nitro`) before calling `apiCmsAuth*`.
- **NEVER** read `document.cookie` or `req.headers.cookie` manually inside `@dxtmisha/cms-api`.

---

## 3. Standard Auth API Functions

Use the built-in functions in `src/functions/api/auth/`:

| Function | Purpose |
| --- | --- |
| `apiCmsAuthLogin` | Verifies identifier + password, creates session, sets `HttpOnly` cookie |
| `apiCmsAuthMe` | Authenticates caller from cookie or explicit token, refreshes sliding TTL |
| `apiCmsAuthLogout` | Revokes current session and clears session cookie |
| `apiCmsAuthLogoutAll` | Revokes all active sessions for the user (`keepCurrent` optional) |
| `apiCmsAuthSessionList` | Lists active non-revoked, non-expired sessions (`isCurrent` flag) |
| `apiCmsAuthSessionRevoke` | Revokes a specific session owned by the authenticated user (IDOR-safe) |

---

## 4. Prohibited Patterns

- **No raw `passwordHash` or `tokenHash` in responses**: Always return `CmsUserJson` / `CmsSessionPublic` / `CmsAuthSessionData`.
- **No direct session revocation without ownership check**: Always pass `userId` to `auth.revokeSession(userId, sessionId)` so users cannot revoke another user's session.
- **No global mutable request state**: Pass `CmsAuthConfig` or `CmsDbInstance` explicitly or configure defaults via `CmsAuth.init()`.
