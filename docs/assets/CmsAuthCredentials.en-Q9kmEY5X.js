import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsAuthCredentials - Credential Verification & Brute-Force Guard`}),`
`,c.jsx(t.h1,{id:`cmsauthcredentials-class`,children:`CmsAuthCredentials Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsAuthCredentials`}),` class is a `,c.jsx(t.strong,{children:`Credential Verifier and Brute-Force Guard`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. It authenticates CMS users by email or username and password, enforces identifier- and IP-based lockout limits via `,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),`, equalizes response timing for unknown or passwordless accounts using a dummy PBKDF2 hash check, and verifies that the user account is active (`,c.jsx(t.code,{children:`CmsUserStatus.active`}),`).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Email & Username Resolution`}),` — detects email identifiers automatically (`,c.jsx(t.code,{children:`identifier.includes('@')`}),`) and delegates database lookup to `,c.jsx(t.code,{children:`CmsUserItem.loadByEmail()`}),` or `,c.jsx(t.code,{children:`CmsUserItem.loadByUsername()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dual-Key Brute-Force Protection`}),` — enforces `,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),` checks on both normalized login identifier (`,c.jsx(t.code,{children:`login:id:*`}),`) and optional client IP (`,c.jsx(t.code,{children:`login:ip:*`}),`), resetting keys on successful authentication.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Timing Side-Channel Mitigation`}),` — executes a dummy `,c.jsx(t.code,{children:`CmsPassword.verify()`}),` check when an account does not exist or lacks a `,c.jsx(t.code,{children:`passwordHash`}),` (for example, SSO-only or invited users) and safely ignores provider format errors.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Account Status Enforcement & ErrorCenter Routing`}),` — throws `,c.jsx(t.code,{children:`cms-auth:rateLimited`}),`, `,c.jsx(t.code,{children:`cms-auth:invalidCredentials`}),`, or `,c.jsx(t.code,{children:`cms-auth:accountInactive`}),` via `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` without leaking password payloads.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new CmsAuthCredentials(
  rateLimiter?: CmsAuthRateLimiter,
  enableRateLimit?: boolean,
  databaseInstance?: CmsDbInstance
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rateLimiter: CmsAuthRateLimiter = new CmsAuthRateLimiter()`}),` — Rate limiter instance used to track and lock out failed login attempts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`enableRateLimit: boolean = true`}),` — Whether brute-force rate limiting is enabled.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager passed to `,c.jsx(t.code,{children:`CmsUserItem`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`configuration-inspection`,children:`Configuration Inspection`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isRateLimitEnabled(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` if brute-force rate limiting is enabled, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRateLimiter(): CmsAuthRateLimiter`}),` — Returns the configured `,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),` instance.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`credential-verification`,children:`Credential Verification`}),`
`,c.jsx(t.h4,{id:`verify`,children:c.jsx(t.code,{children:`verify`})}),`
`,c.jsxs(t.p,{children:[`Verifies login credentials (`,c.jsx(t.code,{children:`identifier`}),` and `,c.jsx(t.code,{children:`password`}),`), checks rate-limit lockouts before querying the database, validates the password (preserving intentional whitespace) and active account status, and returns the authenticated `,c.jsx(t.code,{children:`CmsUserItem`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthLoginOptions`}),` — Login payload containing `,c.jsx(t.code,{children:`identifier`}),`, `,c.jsx(t.code,{children:`password`}),`, and optional `,c.jsx(t.code,{children:`ipAddress`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsUserItem>`}),` — Verified active user entity.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthCredentials, CmsAuthRateLimiter } from '@dxtmisha/cms-api'

const credentials = new CmsAuthCredentials(
  new CmsAuthRateLimiter(5, 15 * 60 * 1000, 15 * 60 * 1000),
  true
)

const userItem = await credentials.verify({
  identifier: 'admin@example.com',
  password: 'StrongPassword123!',
  ipAddress: '203.0.113.10'
})
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsauthloginoptions`,children:c.jsx(t.code,{children:`CmsAuthLoginOptions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`identifier: string`}),` — User email address or username.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`password: string`}),` — Plain-text password candidate (whitespace is preserved).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ipAddress?: string | null`}),` — Optional client IP address for `,c.jsx(t.code,{children:`login:ip:*`}),` rate limiting.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`userAgent?: string | null`}),` — Optional client User-Agent string (used during session creation).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metadata?: Record<string, unknown>`}),` — Optional custom session metadata (used during session creation).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};