import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsAuthRateLimiter - Auth Rate Limiter`}),`
`,c.jsx(t.h1,{id:`cmsauthratelimiter-class`,children:`CmsAuthRateLimiter Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),` class is a `,c.jsx(t.strong,{children:`Framework-Agnostic Security Utility`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` for brute-force protection and temporary account/IP lockout on authentication endpoints. It stores attempt counters and lockout timestamps in `,c.jsx(t.code,{children:`CmsStorage`}),`, automatically supporting both the built-in in-memory store and pluggable distributed backends (Redis, Nitro `,c.jsx(t.code,{children:`useStorage`}),`, Memcached, or Cloudflare KV).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fixed-Window Tracking & Lockout`}),` — counts failed authentication attempts per key inside `,c.jsx(t.code,{children:`windowMs`}),` and activates a `,c.jsx(t.code,{children:`lockoutMs`}),` lockout once `,c.jsx(t.code,{children:`maxAttempts`}),` is reached.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Distributed Storage Ready`}),` — delegates persistence and TTL expiration to `,c.jsx(t.code,{children:`CmsStorage`}),`, isolating keys under a configurable `,c.jsx(t.code,{children:`storageGroup`}),` (defaults to `,c.jsx(t.code,{children:`'auth:rate-limit'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Error Routing`}),` — `,c.jsx(t.code,{children:`verify()`}),` integrates with `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` to throw `,c.jsx(t.code,{children:`cms-auth:rateLimited`}),` with `,c.jsx(t.code,{children:`retryAfterMs`}),` and `,c.jsx(t.code,{children:`lockedUntil`}),` details when locked out.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphic & Stateless Instance`}),` — holds no mutable per-instance caches or browser globals, making it safe for concurrent server requests.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new CmsAuthRateLimiter(
  maxAttempts?: number,
  windowMs?: number,
  lockoutMs?: number,
  storageGroup?: string
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxAttempts: number = 5`}),` — Maximum failed attempts allowed before activating lockout.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`windowMs: number = 900000`}),` — Attempt tracking window duration in milliseconds (defaults to 15 minutes).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lockoutMs: number = 900000`}),` — Lockout duration in milliseconds once `,c.jsx(t.code,{children:`maxAttempts`}),` is reached (defaults to 15 minutes).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`storageGroup: string = 'auth:rate-limit'`}),` — Logical `,c.jsx(t.code,{children:`CmsStorage`}),` group name used to isolate rate-limit entries.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`verification--attempt-tracking`,children:`Verification & Attempt Tracking`}),`
`,c.jsx(t.h4,{id:`isallowed`,children:c.jsx(t.code,{children:`isAllowed`})}),`
`,c.jsx(t.p,{children:`Checks whether a rate-limit key is currently allowed to attempt authentication without modifying counters.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — Rate-limit key (for example, `,c.jsx(t.code,{children:`'login:id:user@example.com'`}),` or `,c.jsx(t.code,{children:`'login:ip:203.0.113.1'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: number = Date.now()`}),` — Current timestamp in milliseconds.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if allowed, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthRateLimiter } from '@dxtmisha/cms-api'

const limiter = new CmsAuthRateLimiter(5, 15 * 60 * 1000, 15 * 60 * 1000)
const allowed = await limiter.isAllowed('login:id:admin@example.com')
`})}),`
`,c.jsx(t.h4,{id:`getstatus`,children:c.jsx(t.code,{children:`getStatus`})}),`
`,c.jsx(t.p,{children:`Returns the detailed current rate-limit status for a key without mutating attempt counters.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — Rate-limit key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: number = Date.now()`}),` — Current timestamp in milliseconds.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsAuthRateLimitStatus>`}),` — Object containing `,c.jsx(t.code,{children:`allowed`}),`, `,c.jsx(t.code,{children:`remaining`}),`, `,c.jsx(t.code,{children:`retryAfterMs`}),`, and optional `,c.jsx(t.code,{children:`lockedUntil`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthRateLimiter } from '@dxtmisha/cms-api'

const limiter = new CmsAuthRateLimiter()
const status = await limiter.getStatus('login:id:admin@example.com')
`})}),`
`,c.jsx(t.h4,{id:`consumefailure`,children:c.jsx(t.code,{children:`consumeFailure`})}),`
`,c.jsxs(t.p,{children:[`Records a failed authentication attempt for a key and activates lockout for `,c.jsx(t.code,{children:`lockoutMs`}),` once `,c.jsx(t.code,{children:`maxAttempts`}),` is reached.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — Rate-limit key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: number = Date.now()`}),` — Current timestamp in milliseconds.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsAuthRateLimitStatus>`}),` — Updated rate-limit status after recording the failure.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthRateLimiter } from '@dxtmisha/cms-api'

const limiter = new CmsAuthRateLimiter(3, 60_000, 120_000)
const status = await limiter.consumeFailure('login:id:admin@example.com')
`})}),`
`,c.jsx(t.h4,{id:`verify`,children:c.jsx(t.code,{children:`verify`})}),`
`,c.jsxs(t.p,{children:[`Verifies that a key is not currently locked out, throwing `,c.jsx(t.code,{children:`cms-auth:rateLimited`}),` via `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` when blocked.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — Rate-limit key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: number = Date.now()`}),` — Current timestamp in milliseconds.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsAuthRateLimitStatus>`}),` — Current allowed status when not blocked.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthRateLimiter } from '@dxtmisha/cms-api'

const limiter = new CmsAuthRateLimiter()
await limiter.verify('login:id:admin@example.com')
`})}),`
`,c.jsx(t.h3,{id:`reset--cleanup`,children:`Reset & Cleanup`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetKey(key: string): Promise<void>`}),` — Clears the rate-limit state for a specific key (typically called after a successful login).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(): Promise<void>`}),` — Clears all rate-limit entries stored in `,c.jsx(t.code,{children:`CmsStorage`}),` under this limiter's `,c.jsx(t.code,{children:`storageGroup`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsauthratelimitstatus`,children:`CmsAuthRateLimitStatus`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`allowed: boolean`}),` — Whether the request is allowed to proceed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remaining: number`}),` — Remaining attempts before lockout.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`retryAfterMs: number`}),` — Retry delay in milliseconds when locked out (`,c.jsx(t.code,{children:`0`}),` when allowed).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lockedUntil?: number`}),` — Timestamp (ms) until lockout expires if blocked.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsauthratelimitrecord`,children:`CmsAuthRateLimitRecord`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`attempts: number`}),` — Number of failed attempts recorded in the current window.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`windowExpiresAt: number`}),` — Timestamp (ms) when the current attempt window expires.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lockedUntil?: number`}),` — Optional timestamp (ms) until which attempts are locked out.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};