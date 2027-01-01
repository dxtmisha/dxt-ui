import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsAuthToken - Opaque Session Tokens & SHA-256 (Static)`}),`
`,c.jsx(t.h1,{id:`cmsauthtoken-class`,children:`CmsAuthToken Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsAuthToken`}),` class is a `,c.jsx(t.strong,{children:`Static Security Utility Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` for generating cryptographically strong opaque session tokens, hashing them with SHA-256 via the standard `,c.jsx(t.strong,{children:`Web Crypto API`}),` (`,c.jsx(t.code,{children:`globalThis.crypto`}),`), and comparing strings or digests in constant time. It has zero Node.js-specific dependencies and works identically across Node.js, Bun, Deno, Nitro, Cloudflare Workers, Edge runtimes, and browsers.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cryptographically Strong Opaque Tokens`}),` — generates URL-safe unpadded RFC 4648 Section 5 Base64URL tokens via `,c.jsx(t.code,{children:`crypto.getRandomValues()`}),` with automatic byte-length clamping (`,c.jsx(t.code,{children:`16`}),`–`,c.jsx(t.code,{children:`128`}),` bytes, defaulting to `,c.jsx(t.code,{children:`32`}),` bytes / 256 bits).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Database Storage Hashing`}),` — computes deterministic 64-character lowercase SHA-256 hexadecimal digests via `,c.jsx(t.code,{children:`crypto.subtle.digest('SHA-256', ...)`}),` so raw session tokens never need to be stored in the database.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Constant-Time UTF-8 Comparison`}),` — compares UTF-8 byte representations without early exits via `,c.jsx(t.code,{children:`isEqual()`}),` to mitigate timing side-channel leaks and safely handles omitted, nullish, or non-string values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero-State SSR Isomorphism & ErrorCenter Integration`}),` — holds no mutable state or browser globals and routes errors cleanly through `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` under `,c.jsx(t.code,{children:`CMS_AUTH_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-auth'`}),`) without exposing raw token payloads.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`cmsauthtokengenerate`,children:c.jsx(t.code,{children:`CmsAuthToken.generate`})}),`
`,c.jsxs(t.p,{children:[`Generates a cryptographically strong URL-safe unpadded Base64URL opaque token using Web Crypto `,c.jsx(t.code,{children:`getRandomValues()`}),`. Positive integer values outside `,c.jsx(t.code,{children:`[16, 128]`}),` are clamped to the nearest bound; non-positive, fractional, `,c.jsx(t.code,{children:`NaN`}),`, or non-finite values fall back to `,c.jsx(t.code,{children:`32`}),` bytes (`,c.jsx(t.code,{children:`43`}),` characters).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`byteLength: number = 32`}),` — Number of random bytes to generate (clamped between `,c.jsx(t.code,{children:`16`}),` and `,c.jsx(t.code,{children:`128`}),`, defaults to `,c.jsx(t.code,{children:`32`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — Unpadded Base64URL-encoded opaque token (`,c.jsx(t.code,{children:`[A-Za-z0-9_-]`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthToken } from '@dxtmisha/cms-api'

// Default 32 bytes (256 bits) -> 43 Base64URL characters
const sessionToken = CmsAuthToken.generate()

// Custom 64 bytes (512 bits) -> 86 Base64URL characters
const longToken = CmsAuthToken.generate(64)
`})}),`
`,c.jsx(t.h3,{id:`cmsauthtokenhash`,children:c.jsx(t.code,{children:`CmsAuthToken.hash`})}),`
`,c.jsxs(t.p,{children:[`Computes a deterministic 64-character lowercase SHA-256 hexadecimal digest of an opaque token for safe database storage. Preserves exact UTF-8 bytes without trimming. Throws `,c.jsx(t.code,{children:`cms-auth:unauthorized`}),` via `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` if `,c.jsx(t.code,{children:`token`}),` is empty or not a string, and `,c.jsx(t.code,{children:`cms-auth:cryptoUnavailable`}),` if Web Crypto API is unavailable.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`token: string`}),` — Non-empty raw opaque token string to hash.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<string>`}),` — 64-character lowercase hexadecimal SHA-256 digest.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthToken } from '@dxtmisha/cms-api'

const rawToken = CmsAuthToken.generate()
const tokenHash = await CmsAuthToken.hash(rawToken)
// Store \`tokenHash\` in the database; send \`rawToken\` only in an HttpOnly cookie
`})}),`
`,c.jsx(t.h3,{id:`cmsauthtokenisequal`,children:c.jsx(t.code,{children:`CmsAuthToken.isEqual`})}),`
`,c.jsxs(t.p,{children:[`Compares two values in constant time over their UTF-8 byte representations to prevent timing side-channel leaks. Safely returns `,c.jsx(t.code,{children:`false`}),` when either value is omitted, `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, or not a string.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`left?: unknown`}),` — First value to compare.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`right?: unknown`}),` — Second value to compare.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if both values are identical strings, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthToken } from '@dxtmisha/cms-api'

const isMatch = CmsAuthToken.isEqual(receivedHash, storedHash)
// Safely handles optional/nullish request values without extra checks
const isSafe = CmsAuthToken.isEqual(headerToken, expectedToken)
`})}),`
`,c.jsx(t.h2,{id:`security--error-routing`,children:`Security & Error Routing`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Opaque Token Storage Pattern`}),` — always persist only `,c.jsx(t.code,{children:`await CmsAuthToken.hash(rawToken)`}),` in database tables (such as `,c.jsx(t.code,{children:`CmsSessionItem`}),`), transmitting `,c.jsx(t.code,{children:`rawToken`}),` exclusively in `,c.jsx(t.code,{children:`HttpOnly; Secure; SameSite=Lax`}),` cookies or `,c.jsx(t.code,{children:`Authorization: Bearer`}),` headers.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Error Codes (`,c.jsx(t.code,{children:`CMS_AUTH_ERROR_GROUP = 'cms-auth'`}),`)`]}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unauthorized`}),` — thrown by `,c.jsx(t.code,{children:`hash()`}),` when `,c.jsx(t.code,{children:`token`}),` is empty or not a string (raw token input is never attached to `,c.jsx(t.code,{children:`details`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cryptoUnavailable`}),` — thrown by `,c.jsx(t.code,{children:`generate()`}),` or `,c.jsx(t.code,{children:`hash()`}),` when `,c.jsx(t.code,{children:`globalThis.crypto`}),`, `,c.jsx(t.code,{children:`crypto.subtle.digest`}),`, or `,c.jsx(t.code,{children:`crypto.getRandomValues`}),` is unavailable in the runtime.`]}),`
`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};