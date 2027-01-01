import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsAuth - Session Authentication Orchestrator`}),`
`,c.jsx(t.h1,{id:`cmsauth-class`,children:`CmsAuth Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsAuth`}),` class is the `,c.jsx(t.strong,{children:`Framework-Agnostic Server-Side Authentication Orchestrator`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. It extends `,c.jsx(t.code,{children:`CmsAuthSession`}),` and composes `,c.jsx(t.code,{children:`CmsAuthCookie`}),` and `,c.jsx(t.code,{children:`CmsAuthCredentials`}),` to provide end-to-end Admin UI authentication: credential verification with brute-force protection, opaque 256-bit session tokens stored strictly as SHA-256 hashes in PostgreSQL, `,c.jsx(t.code,{children:`HttpOnly`}),` cookie transport via `,c.jsx(t.code,{children:`CookieStorage`}),`, sliding expiration, active session listing, and IDOR-safe session revocation.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Extends `,c.jsx(t.code,{children:`CmsAuthSession`})]}),` — inherits `,c.jsx(t.code,{children:`create()`}),`, `,c.jsx(t.code,{children:`resolve()`}),`, `,c.jsx(t.code,{children:`authenticate()`}),`, `,c.jsx(t.code,{children:`logout()`}),`, `,c.jsx(t.code,{children:`logoutAll()`}),`, `,c.jsx(t.code,{children:`revokeSession()`}),`, `,c.jsx(t.code,{children:`getActiveSessions()`}),`, and `,c.jsx(t.code,{children:`getCookie()`}),` directly without wrapper boilerplate.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Global & Per-Instance Configuration`}),` — supports application-wide defaults via `,c.jsx(t.code,{children:`CmsAuth.init(config)`}),` with non-destructive per-instance overrides (`,c.jsx(t.code,{children:`undefined`}),` keys and prototype pollution keys are safely ignored).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Brute-Force & Timing Attack Protection`}),` — delegates login verification to `,c.jsx(t.code,{children:`CmsAuthCredentials`}),` (`,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),` + `,c.jsx(t.code,{children:`DUMMY_PASSWORD_HASH`}),` timing equalization + active user checks).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Framework-Agnostic & SSR Isomorphic`}),` — reads and writes `,c.jsx(t.code,{children:`HttpOnly; Secure; SameSite=Lax`}),` cookies transparently through `,c.jsx(t.code,{children:`CookieStorage.init(...)`}),` across Nitro/H3, Express, Fastify, Hono, and Edge runtimes.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new CmsAuth(
  config?: CmsAuthConfig,
  databaseInstance?: CmsDbInstance
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: CmsAuthConfig = {}`}),` — Optional authentication configuration overrides merged non-destructively with `,c.jsx(t.code,{children:`CmsAuth.init()`}),` defaults.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`global-configuration-static`,children:`Global Configuration (Static)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsAuth.init(config?: CmsAuthConfig): typeof CmsAuth`}),` — Sets global defaults for all `,c.jsx(t.code,{children:`CmsAuth`}),` instances and `,c.jsx(t.code,{children:`apiCmsAuth*`}),` helpers and initializes the shared default `,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsAuth.getDefaultConfig(): CmsAuthConfig`}),` — Returns a cloned copy of the global default configuration (including `,c.jsx(t.code,{children:`cookieOptions`}),` and `,c.jsx(t.code,{children:`rateLimitOptions`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsAuth.reset(): void`}),` — Resets global defaults and clears the shared default rate limiter, routing any async storage errors to `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`authentication--cookie-helpers`,children:`Authentication & Cookie Helpers`}),`
`,c.jsx(t.h4,{id:`login`,children:c.jsx(t.code,{children:`login`})}),`
`,c.jsxs(t.p,{children:[`Verifies user credentials via `,c.jsx(t.code,{children:`CmsAuthCredentials.verify()`}),`, enforces brute-force rate limits and active account status, creates a hashed database session via inherited `,c.jsx(t.code,{children:`create()`}),`, updates `,c.jsx(t.code,{children:`lastLoginAt`}),`, and sets the `,c.jsx(t.code,{children:`HttpOnly`}),` session cookie.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthLoginOptions`}),` — Login credentials (`,c.jsx(t.code,{children:`identifier`}),`, `,c.jsx(t.code,{children:`password`}),`) and optional client metadata (`,c.jsx(t.code,{children:`ipAddress`}),`, `,c.jsx(t.code,{children:`userAgent`}),`, `,c.jsx(t.code,{children:`metadata`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsAuthLoginResult>`}),` — Authenticated `,c.jsx(t.code,{children:`user`}),`, created `,c.jsx(t.code,{children:`session`}),`, and safe public JSON `,c.jsx(t.code,{children:`data`}),` (without `,c.jsx(t.code,{children:`passwordHash`}),` or `,c.jsx(t.code,{children:`tokenHash`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuth } from '@dxtmisha/cms-api'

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
`,c.jsx(t.h3,{id:`inspection--cookie-cleanup`,children:`Inspection & Cookie Cleanup`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCookieName(): string`}),` — Returns the configured session cookie name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCredentials(): CmsAuthCredentials`}),` — Returns the composed `,c.jsx(t.code,{children:`CmsAuthCredentials`}),` verifier instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clearSessionCookie(): void`}),` — Clears the session cookie via `,c.jsx(t.code,{children:`CmsAuthCookie.clear()`}),`.`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`inherited-api-cmsauthsession`,children:[`Inherited API (`,c.jsx(t.code,{children:`CmsAuthSession`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`create(userItem: CmsUserItem, options?: CmsAuthSessionCreateOptions, now?: Date): Promise<CmsAuthLoginResult>`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`resolve(options?: CmsAuthResolveOptions): Promise<CmsAuthAuthenticateResult | undefined>`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`authenticate(options?: CmsAuthResolveOptions): Promise<CmsAuthAuthenticateResult>`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`logout(options?: CmsAuthResolveOptions): Promise<CmsAuthLogoutResult>`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`logoutAll(userId: number, excludeSessionId?: unknown): Promise<CmsAuthLogoutAllResult>`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`revokeSession(userId: number, sessionId: number): Promise<boolean>`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`getActiveSessions(userId: number, currentSessionId?: number): Promise<CmsSessionPublicItem[]>`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`getCookie(): CmsAuthCookie`})}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsauthconfig`,children:c.jsx(t.code,{children:`CmsAuthConfig`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cookieName?: string`}),` — Session cookie name (defaults to `,c.jsx(t.code,{children:`'cms_session'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cookieOptions?: Omit<CookieOptions, 'age'>`}),` — Base `,c.jsx(t.code,{children:`CookieStorage`}),` attributes (defaults to `,c.jsx(t.code,{children:`httpOnly: true, secure: true, sameSite: 'lax', path: '/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sessionTtlMs?: number`}),` — Session lifetime in milliseconds (defaults to 7 days).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slidingExpiration?: boolean`}),` — Enables sliding session extension on activity (defaults to `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slidingRefreshThresholdMs?: number`}),` — Minimum elapsed ms before touching DB (supports `,c.jsx(t.code,{children:`0`}),`, defaults to 24 hours).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`enableRateLimit?: boolean`}),` — Enables login brute-force rate limiting (defaults to `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rateLimitOptions?: CmsAuthRateLimitOptions`}),` — Custom rate-limit thresholds (`,c.jsx(t.code,{children:`maxAttempts`}),`, `,c.jsx(t.code,{children:`windowMs`}),`, `,c.jsx(t.code,{children:`lockoutMs`}),`, `,c.jsx(t.code,{children:`storageGroup`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};