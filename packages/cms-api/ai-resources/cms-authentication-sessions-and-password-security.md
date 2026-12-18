---
name: cms-authentication-sessions-and-password-security
description: Authenticate users, manage HttpOnly session cookies, configure password hashing (CmsPassword), and guard login attempts with rate limiting using CmsAuth, CmsAuthSession, and apiCmsAuth* helpers in @dxtmisha/cms-api. Use when implementing login, logout, session inspection, or server-side auth middleware.
---

# CMS Authentication, Sessions & Security (`CmsAuth`, `CmsPassword`)

Practical guide for server-side authentication, session management, password hashing, and cookie transport in `@dxtmisha/cms-api`.

> Never manipulate the `sessions` table directly, store raw session tokens in PostgreSQL (only SHA-256 `tokenHash` is persisted), or read `document.cookie` / `req.headers.cookie` manually.

---

## 1. Startup Configuration (`CmsPassword.init` & `CmsAuth.init`)

Configure password hashing (defaults to Web Crypto PBKDF2-HMAC-SHA256) and global auth defaults once during server bootstrap:

```typescript
import { CmsAuth, CmsPassword } from '@dxtmisha/cms-api'

// Optional: plug in Argon2 / bcrypt (omit to use built-in PBKDF2-HMAC-SHA256)
CmsPassword.init(
  async password => await myArgon2Hash(password),
  async (password, hash) => await myArgon2Verify(password, hash)
)

// Optional: set global defaults for all CmsAuth instances & apiCmsAuth* helpers
CmsAuth.init({
  cookieName: 'cms_session',
  cookieOptions: {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/'
  },
  enableRateLimit: true,
  rateLimitOptions: {
    maxAttempts: 5,
    windowMs: 60_000
  }
})
```

---

## 2. Standard Auth API Functions (`apiCmsAuth*`)

In SSR/server runtimes (Nitro/H3, Express, Fastify, Hono), bind `CookieStorage.init(...)` to the per-request context before calling `apiCmsAuth*`:

```typescript
import {
  apiCmsAuthLogin,
  apiCmsAuthLogout,
  apiCmsAuthLogoutAll,
  apiCmsAuthMe,
  apiCmsAuthSessionList,
  apiCmsAuthSessionRevoke
} from '@dxtmisha/cms-api'

// 1. Login: verifies identifier + password, creates session, sets HttpOnly cookie
const loginRes = await apiCmsAuthLogin({
  identifier: 'admin@example.com',
  password: 'secret-password',
  userAgent: requestHeaders['user-agent'],
  ipAddress: clientIp
})

// 2. Authenticate current caller (reads cookie or explicit token, refreshes sliding TTL)
const meRes = await apiCmsAuthMe()
const meByTokenRes = await apiCmsAuthMe({ token: bearerToken })

// 3. List active sessions for the authenticated user (includes isCurrent flag)
const sessionsRes = await apiCmsAuthSessionList()

// 4. Revoke a specific session owned by the user (IDOR-safe; clears cookie if current)
await apiCmsAuthSessionRevoke({ sessionId: 42 })

// 5. Logout current session or all sessions (optionally keeping current)
await apiCmsAuthLogout()
await apiCmsAuthLogoutAll({ keepCurrent: true })
```

---

## 3. Direct Orchestrator Usage (`CmsAuth`)

Use `CmsAuth` directly when you need custom per-call overrides or explicit session revocation:

```typescript
import { CmsAuth, type CmsDbInstance } from '@dxtmisha/cms-api'

export async function revokeUserSessionSafely(
  userId: number,
  sessionId: number,
  databaseInstance?: CmsDbInstance
): Promise<boolean> {
  const auth = new CmsAuth({ enableRateLimit: true }, databaseInstance)

  // Always pass userId so users cannot revoke another user's session
  return await auth.revokeSession(userId, sessionId)
}
```

### Security Rules
- **No sensitive fields in responses**: Return `CmsUserJson`, `CmsSessionPublic`, `CmsSessionPublicItem`, or `CmsAuthSessionData` — never expose `passwordHash` or `tokenHash`.
- **Rate limiting**: `CmsAuthRateLimiter` guards login attempts via `CmsStorage` (`auth:rate-limit` group); keep `enableRateLimit` enabled in production.
- **No global mutable request state**: Pass `CmsAuthConfig` / `CmsDbInstance` explicitly or configure defaults via `CmsAuth.init()`.
