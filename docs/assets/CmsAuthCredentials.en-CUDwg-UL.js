import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsAuthCredentials - Credential Verification & Brute-Force Guard`}),`
`,c.jsx(n.h1,{id:`cmsauthcredentials-class`,children:`CmsAuthCredentials Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsAuthCredentials`}),` class is a `,c.jsx(n.strong,{children:`Credential Verifier and Brute-Force Guard`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. It authenticates CMS users by email or username and password, enforces identifier- and IP-based lockout limits via `,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),`, equalizes response timing for unknown or passwordless accounts using a dummy PBKDF2 hash check, and verifies that the user account is active (`,c.jsx(n.code,{children:`CmsUserStatus.active`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Email & Username Resolution`}),` — detects email identifiers automatically (`,c.jsx(n.code,{children:`identifier.includes('@')`}),`) and delegates database lookup to `,c.jsx(n.code,{children:`CmsUserItem.loadByEmail()`}),` or `,c.jsx(n.code,{children:`CmsUserItem.loadByUsername()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dual-Key Brute-Force Protection`}),` — enforces `,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),` checks on both normalized login identifier (`,c.jsx(n.code,{children:`login:id:*`}),`) and optional client IP (`,c.jsx(n.code,{children:`login:ip:*`}),`), resetting keys on successful authentication.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Timing Side-Channel Mitigation`}),` — executes a dummy `,c.jsx(n.code,{children:`CmsPassword.verify()`}),` check when an account does not exist or lacks a `,c.jsx(n.code,{children:`passwordHash`}),` (for example, SSO-only or invited users) and safely ignores provider format errors.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Account Status Enforcement & ErrorCenter Routing`}),` — throws `,c.jsx(n.code,{children:`cms-auth:rateLimited`}),`, `,c.jsx(n.code,{children:`cms-auth:invalidCredentials`}),`, or `,c.jsx(n.code,{children:`cms-auth:accountInactive`}),` via `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` without leaking password payloads.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new CmsAuthCredentials(
  rateLimiter?: CmsAuthRateLimiter,
  enableRateLimit?: boolean,
  databaseInstance?: CmsDbInstance
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rateLimiter: CmsAuthRateLimiter = new CmsAuthRateLimiter()`}),` — Rate limiter instance used to track and lock out failed login attempts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`enableRateLimit: boolean = true`}),` — Whether brute-force rate limiting is enabled.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager passed to `,c.jsx(n.code,{children:`CmsUserItem`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`configuration-inspection`,children:`Configuration Inspection`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isRateLimitEnabled(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` if brute-force rate limiting is enabled, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRateLimiter(): CmsAuthRateLimiter`}),` — Returns the configured `,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),` instance.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`credential-verification`,children:`Credential Verification`}),`
`,c.jsx(n.h4,{id:`verify`,children:c.jsx(n.code,{children:`verify`})}),`
`,c.jsxs(n.p,{children:[`Verifies login credentials (`,c.jsx(n.code,{children:`identifier`}),` and `,c.jsx(n.code,{children:`password`}),`), checks rate-limit lockouts before querying the database, validates the password (preserving intentional whitespace) and active account status, and returns the authenticated `,c.jsx(n.code,{children:`CmsUserItem`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthLoginOptions`}),` — Login payload containing `,c.jsx(n.code,{children:`identifier`}),`, `,c.jsx(n.code,{children:`password`}),`, and optional `,c.jsx(n.code,{children:`ipAddress`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsUserItem>`}),` — Verified active user entity.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthCredentials, CmsAuthRateLimiter } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsauthloginoptions`,children:c.jsx(n.code,{children:`CmsAuthLoginOptions`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`identifier: string`}),` — User email address or username.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`password: string`}),` — Plain-text password candidate (whitespace is preserved).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ipAddress?: string | null`}),` — Optional client IP address for `,c.jsx(n.code,{children:`login:ip:*`}),` rate limiting.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`userAgent?: string | null`}),` — Optional client User-Agent string (used during session creation).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metadata?: Record<string, unknown>`}),` — Optional custom session metadata (used during session creation).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};