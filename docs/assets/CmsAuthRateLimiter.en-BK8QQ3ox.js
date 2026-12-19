import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsAuthRateLimiter - Auth Rate Limiter`}),`
`,c.jsx(n.h1,{id:`cmsauthratelimiter-class`,children:`CmsAuthRateLimiter Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),` class is a `,c.jsx(n.strong,{children:`Framework-Agnostic Security Utility`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` for brute-force protection and temporary account/IP lockout on authentication endpoints. It stores attempt counters and lockout timestamps in `,c.jsx(n.code,{children:`CmsStorage`}),`, automatically supporting both the built-in in-memory store and pluggable distributed backends (Redis, Nitro `,c.jsx(n.code,{children:`useStorage`}),`, Memcached, or Cloudflare KV).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fixed-Window Tracking & Lockout`}),` — counts failed authentication attempts per key inside `,c.jsx(n.code,{children:`windowMs`}),` and activates a `,c.jsx(n.code,{children:`lockoutMs`}),` lockout once `,c.jsx(n.code,{children:`maxAttempts`}),` is reached.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Distributed Storage Ready`}),` — delegates persistence and TTL expiration to `,c.jsx(n.code,{children:`CmsStorage`}),`, isolating keys under a configurable `,c.jsx(n.code,{children:`storageGroup`}),` (defaults to `,c.jsx(n.code,{children:`'auth:rate-limit'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Error Routing`}),` — `,c.jsx(n.code,{children:`verify()`}),` integrates with `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` to throw `,c.jsx(n.code,{children:`cms-auth:rateLimited`}),` with `,c.jsx(n.code,{children:`retryAfterMs`}),` and `,c.jsx(n.code,{children:`lockedUntil`}),` details when locked out.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphic & Stateless Instance`}),` — holds no mutable per-instance caches or browser globals, making it safe for concurrent server requests.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new CmsAuthRateLimiter(
  maxAttempts?: number,
  windowMs?: number,
  lockoutMs?: number,
  storageGroup?: string
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxAttempts: number = 5`}),` — Maximum failed attempts allowed before activating lockout.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`windowMs: number = 900000`}),` — Attempt tracking window duration in milliseconds (defaults to 15 minutes).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lockoutMs: number = 900000`}),` — Lockout duration in milliseconds once `,c.jsx(n.code,{children:`maxAttempts`}),` is reached (defaults to 15 minutes).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`storageGroup: string = 'auth:rate-limit'`}),` — Logical `,c.jsx(n.code,{children:`CmsStorage`}),` group name used to isolate rate-limit entries.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`verification--attempt-tracking`,children:`Verification & Attempt Tracking`}),`
`,c.jsx(n.h4,{id:`isallowed`,children:c.jsx(n.code,{children:`isAllowed`})}),`
`,c.jsx(n.p,{children:`Checks whether a rate-limit key is currently allowed to attempt authentication without modifying counters.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — Rate-limit key (for example, `,c.jsx(n.code,{children:`'login:id:user@example.com'`}),` or `,c.jsx(n.code,{children:`'login:ip:203.0.113.1'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: number = Date.now()`}),` — Current timestamp in milliseconds.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if allowed, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthRateLimiter } from '@dxtmisha/cms-api'

const limiter = new CmsAuthRateLimiter(5, 15 * 60 * 1000, 15 * 60 * 1000)
const allowed = await limiter.isAllowed('login:id:admin@example.com')
`})}),`
`,c.jsx(n.h4,{id:`getstatus`,children:c.jsx(n.code,{children:`getStatus`})}),`
`,c.jsx(n.p,{children:`Returns the detailed current rate-limit status for a key without mutating attempt counters.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — Rate-limit key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: number = Date.now()`}),` — Current timestamp in milliseconds.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsAuthRateLimitStatus>`}),` — Object containing `,c.jsx(n.code,{children:`allowed`}),`, `,c.jsx(n.code,{children:`remaining`}),`, `,c.jsx(n.code,{children:`retryAfterMs`}),`, and optional `,c.jsx(n.code,{children:`lockedUntil`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthRateLimiter } from '@dxtmisha/cms-api'

const limiter = new CmsAuthRateLimiter()
const status = await limiter.getStatus('login:id:admin@example.com')
`})}),`
`,c.jsx(n.h4,{id:`consumefailure`,children:c.jsx(n.code,{children:`consumeFailure`})}),`
`,c.jsxs(n.p,{children:[`Records a failed authentication attempt for a key and activates lockout for `,c.jsx(n.code,{children:`lockoutMs`}),` once `,c.jsx(n.code,{children:`maxAttempts`}),` is reached.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — Rate-limit key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: number = Date.now()`}),` — Current timestamp in milliseconds.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsAuthRateLimitStatus>`}),` — Updated rate-limit status after recording the failure.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthRateLimiter } from '@dxtmisha/cms-api'

const limiter = new CmsAuthRateLimiter(3, 60_000, 120_000)
const status = await limiter.consumeFailure('login:id:admin@example.com')
`})}),`
`,c.jsx(n.h4,{id:`verify`,children:c.jsx(n.code,{children:`verify`})}),`
`,c.jsxs(n.p,{children:[`Verifies that a key is not currently locked out, throwing `,c.jsx(n.code,{children:`cms-auth:rateLimited`}),` via `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` when blocked.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — Rate-limit key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: number = Date.now()`}),` — Current timestamp in milliseconds.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsAuthRateLimitStatus>`}),` — Current allowed status when not blocked.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthRateLimiter } from '@dxtmisha/cms-api'

const limiter = new CmsAuthRateLimiter()
await limiter.verify('login:id:admin@example.com')
`})}),`
`,c.jsx(n.h3,{id:`reset--cleanup`,children:`Reset & Cleanup`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetKey(key: string): Promise<void>`}),` — Clears the rate-limit state for a specific key (typically called after a successful login).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(): Promise<void>`}),` — Clears all rate-limit entries stored in `,c.jsx(n.code,{children:`CmsStorage`}),` under this limiter's `,c.jsx(n.code,{children:`storageGroup`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsauthratelimitstatus`,children:`CmsAuthRateLimitStatus`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`allowed: boolean`}),` — Whether the request is allowed to proceed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remaining: number`}),` — Remaining attempts before lockout.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`retryAfterMs: number`}),` — Retry delay in milliseconds when locked out (`,c.jsx(n.code,{children:`0`}),` when allowed).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lockedUntil?: number`}),` — Timestamp (ms) until lockout expires if blocked.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsauthratelimitrecord`,children:`CmsAuthRateLimitRecord`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`attempts: number`}),` — Number of failed attempts recorded in the current window.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`windowExpiresAt: number`}),` — Timestamp (ms) when the current attempt window expires.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lockedUntil?: number`}),` — Optional timestamp (ms) until which attempts are locked out.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};