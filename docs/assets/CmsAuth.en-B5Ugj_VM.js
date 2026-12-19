import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsAuth - Session Authentication Orchestrator`}),`
`,c.jsx(n.h1,{id:`cmsauth-class`,children:`CmsAuth Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsAuth`}),` class is the `,c.jsx(n.strong,{children:`Framework-Agnostic Server-Side Authentication Orchestrator`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. It extends `,c.jsx(n.code,{children:`CmsAuthSession`}),` and composes `,c.jsx(n.code,{children:`CmsAuthCookie`}),` and `,c.jsx(n.code,{children:`CmsAuthCredentials`}),` to provide end-to-end Admin UI authentication: credential verification with brute-force protection, opaque 256-bit session tokens stored strictly as SHA-256 hashes in PostgreSQL, `,c.jsx(n.code,{children:`HttpOnly`}),` cookie transport via `,c.jsx(n.code,{children:`CookieStorage`}),`, sliding expiration, active session listing, and IDOR-safe session revocation.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Extends `,c.jsx(n.code,{children:`CmsAuthSession`})]}),` — inherits `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`resolve()`}),`, `,c.jsx(n.code,{children:`authenticate()`}),`, `,c.jsx(n.code,{children:`logout()`}),`, `,c.jsx(n.code,{children:`logoutAll()`}),`, `,c.jsx(n.code,{children:`revokeSession()`}),`, `,c.jsx(n.code,{children:`getActiveSessions()`}),`, and `,c.jsx(n.code,{children:`getCookie()`}),` directly without wrapper boilerplate.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Global & Per-Instance Configuration`}),` — supports application-wide defaults via `,c.jsx(n.code,{children:`CmsAuth.init(config)`}),` with non-destructive per-instance overrides (`,c.jsx(n.code,{children:`undefined`}),` keys and prototype pollution keys are safely ignored).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Brute-Force & Timing Attack Protection`}),` — delegates login verification to `,c.jsx(n.code,{children:`CmsAuthCredentials`}),` (`,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),` + `,c.jsx(n.code,{children:`DUMMY_PASSWORD_HASH`}),` timing equalization + active user checks).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Framework-Agnostic & SSR Isomorphic`}),` — reads and writes `,c.jsx(n.code,{children:`HttpOnly; Secure; SameSite=Lax`}),` cookies transparently through `,c.jsx(n.code,{children:`CookieStorage.init(...)`}),` across Nitro/H3, Express, Fastify, Hono, and Edge runtimes.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new CmsAuth(
  config?: CmsAuthConfig,
  databaseInstance?: CmsDbInstance
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: CmsAuthConfig = {}`}),` — Optional authentication configuration overrides merged non-destructively with `,c.jsx(n.code,{children:`CmsAuth.init()`}),` defaults.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`global-configuration-static`,children:`Global Configuration (Static)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsAuth.init(config?: CmsAuthConfig): typeof CmsAuth`}),` — Sets global defaults for all `,c.jsx(n.code,{children:`CmsAuth`}),` instances and `,c.jsx(n.code,{children:`apiCmsAuth*`}),` helpers and initializes the shared default `,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsAuth.getDefaultConfig(): CmsAuthConfig`}),` — Returns a cloned copy of the global default configuration (including `,c.jsx(n.code,{children:`cookieOptions`}),` and `,c.jsx(n.code,{children:`rateLimitOptions`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsAuth.reset(): void`}),` — Resets global defaults and clears the shared default rate limiter, routing any async storage errors to `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`authentication--cookie-helpers`,children:`Authentication & Cookie Helpers`}),`
`,c.jsx(n.h4,{id:`login`,children:c.jsx(n.code,{children:`login`})}),`
`,c.jsxs(n.p,{children:[`Verifies user credentials via `,c.jsx(n.code,{children:`CmsAuthCredentials.verify()`}),`, enforces brute-force rate limits and active account status, creates a hashed database session via inherited `,c.jsx(n.code,{children:`create()`}),`, updates `,c.jsx(n.code,{children:`lastLoginAt`}),`, and sets the `,c.jsx(n.code,{children:`HttpOnly`}),` session cookie.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthLoginOptions`}),` — Login credentials (`,c.jsx(n.code,{children:`identifier`}),`, `,c.jsx(n.code,{children:`password`}),`) and optional client metadata (`,c.jsx(n.code,{children:`ipAddress`}),`, `,c.jsx(n.code,{children:`userAgent`}),`, `,c.jsx(n.code,{children:`metadata`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsAuthLoginResult>`}),` — Authenticated `,c.jsx(n.code,{children:`user`}),`, created `,c.jsx(n.code,{children:`session`}),`, and safe public JSON `,c.jsx(n.code,{children:`data`}),` (without `,c.jsx(n.code,{children:`passwordHash`}),` or `,c.jsx(n.code,{children:`tokenHash`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuth } from '@dxtmisha/cms-api'

CmsAuth.init({
  cookieName: 'dxt_cms_sid',
  sessionTtlMs: 7 * 24 * 60 * 60 * 1000
})

const auth = new CmsAuth()
const result = await auth.login({
  identifier: 'admin@example.com',
  password: 'StrongPassword123!',
  ipAddress: '203.0.113.10',
  userAgent: 'Mozilla/5.0'
})
`})}),`
`,c.jsx(n.h3,{id:`inspection--cookie-cleanup`,children:`Inspection & Cookie Cleanup`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCookieName(): string`}),` — Returns the configured session cookie name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCredentials(): CmsAuthCredentials`}),` — Returns the composed `,c.jsx(n.code,{children:`CmsAuthCredentials`}),` verifier instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clearSessionCookie(): void`}),` — Clears the session cookie via `,c.jsx(n.code,{children:`CmsAuthCookie.clear()`}),`.`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`inherited-api-cmsauthsession`,children:[`Inherited API (`,c.jsx(n.code,{children:`CmsAuthSession`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`create(userItem: CmsUserItem, options?: CmsAuthSessionCreateOptions, now?: Date): Promise<CmsAuthLoginResult>`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`resolve(options?: CmsAuthResolveOptions): Promise<CmsAuthAuthenticateResult | undefined>`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`authenticate(options?: CmsAuthResolveOptions): Promise<CmsAuthAuthenticateResult>`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`logout(options?: CmsAuthResolveOptions): Promise<CmsAuthLogoutResult>`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`logoutAll(userId: number, excludeSessionId?: unknown): Promise<CmsAuthLogoutAllResult>`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`revokeSession(userId: number, sessionId: number): Promise<boolean>`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`getActiveSessions(userId: number, currentSessionId?: number): Promise<CmsSessionPublicItem[]>`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`getCookie(): CmsAuthCookie`})}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsauthconfig`,children:c.jsx(n.code,{children:`CmsAuthConfig`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cookieName?: string`}),` — Session cookie name (defaults to `,c.jsx(n.code,{children:`'cms_session'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cookieOptions?: Omit<CookieOptions, 'age'>`}),` — Base `,c.jsx(n.code,{children:`CookieStorage`}),` attributes (defaults to `,c.jsx(n.code,{children:`httpOnly: true, secure: true, sameSite: 'lax', path: '/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sessionTtlMs?: number`}),` — Session lifetime in milliseconds (defaults to 7 days).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slidingExpiration?: boolean`}),` — Enables sliding session extension on activity (defaults to `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slidingRefreshThresholdMs?: number`}),` — Minimum elapsed ms before touching DB (supports `,c.jsx(n.code,{children:`0`}),`, defaults to 24 hours).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`enableRateLimit?: boolean`}),` — Enables login brute-force rate limiting (defaults to `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rateLimitOptions?: CmsAuthRateLimitOptions`}),` — Custom rate-limit thresholds (`,c.jsx(n.code,{children:`maxAttempts`}),`, `,c.jsx(n.code,{children:`windowMs`}),`, `,c.jsx(n.code,{children:`lockoutMs`}),`, `,c.jsx(n.code,{children:`storageGroup`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};