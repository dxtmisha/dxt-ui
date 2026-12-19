import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsAuthToken - Opaque Session Tokens & SHA-256 (Static)`}),`
`,c.jsx(n.h1,{id:`cmsauthtoken-class`,children:`CmsAuthToken Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsAuthToken`}),` class is a `,c.jsx(n.strong,{children:`Static Security Utility Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` for generating cryptographically strong opaque session tokens, hashing them with SHA-256 via the standard `,c.jsx(n.strong,{children:`Web Crypto API`}),` (`,c.jsx(n.code,{children:`globalThis.crypto`}),`), and comparing strings or digests in constant time. It has zero Node.js-specific dependencies and works identically across Node.js, Bun, Deno, Nitro, Cloudflare Workers, Edge runtimes, and browsers.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cryptographically Strong Opaque Tokens`}),` — generates URL-safe unpadded RFC 4648 Section 5 Base64URL tokens via `,c.jsx(n.code,{children:`crypto.getRandomValues()`}),` with automatic byte-length clamping (`,c.jsx(n.code,{children:`16`}),`–`,c.jsx(n.code,{children:`128`}),` bytes, defaulting to `,c.jsx(n.code,{children:`32`}),` bytes / 256 bits).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Database Storage Hashing`}),` — computes deterministic 64-character lowercase SHA-256 hexadecimal digests via `,c.jsx(n.code,{children:`crypto.subtle.digest('SHA-256', ...)`}),` so raw session tokens never need to be stored in the database.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Constant-Time UTF-8 Comparison`}),` — compares UTF-8 byte representations without early exits via `,c.jsx(n.code,{children:`isEqual()`}),` to mitigate timing side-channel leaks and safely handles omitted, nullish, or non-string values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero-State SSR Isomorphism & ErrorCenter Integration`}),` — holds no mutable state or browser globals and routes errors cleanly through `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` under `,c.jsx(n.code,{children:`CMS_AUTH_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-auth'`}),`) without exposing raw token payloads.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`cmsauthtokengenerate`,children:c.jsx(n.code,{children:`CmsAuthToken.generate`})}),`
`,c.jsxs(n.p,{children:[`Generates a cryptographically strong URL-safe unpadded Base64URL opaque token using Web Crypto `,c.jsx(n.code,{children:`getRandomValues()`}),`. Positive integer values outside `,c.jsx(n.code,{children:`[16, 128]`}),` are clamped to the nearest bound; non-positive, fractional, `,c.jsx(n.code,{children:`NaN`}),`, or non-finite values fall back to `,c.jsx(n.code,{children:`32`}),` bytes (`,c.jsx(n.code,{children:`43`}),` characters).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`byteLength: number = 32`}),` — Number of random bytes to generate (clamped between `,c.jsx(n.code,{children:`16`}),` and `,c.jsx(n.code,{children:`128`}),`, defaults to `,c.jsx(n.code,{children:`32`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` — Unpadded Base64URL-encoded opaque token (`,c.jsx(n.code,{children:`[A-Za-z0-9_-]`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthToken } from '@dxtmisha/cms-api'

// Default 32 bytes (256 bits) -> 43 Base64URL characters
const sessionToken = CmsAuthToken.generate()

// Custom 64 bytes (512 bits) -> 86 Base64URL characters
const longToken = CmsAuthToken.generate(64)
`})}),`
`,c.jsx(n.h3,{id:`cmsauthtokenhash`,children:c.jsx(n.code,{children:`CmsAuthToken.hash`})}),`
`,c.jsxs(n.p,{children:[`Computes a deterministic 64-character lowercase SHA-256 hexadecimal digest of an opaque token for safe database storage. Preserves exact UTF-8 bytes without trimming. Throws `,c.jsx(n.code,{children:`cms-auth:unauthorized`}),` via `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` if `,c.jsx(n.code,{children:`token`}),` is empty or not a string, and `,c.jsx(n.code,{children:`cms-auth:cryptoUnavailable`}),` if Web Crypto API is unavailable.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`token: string`}),` — Non-empty raw opaque token string to hash.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<string>`}),` — 64-character lowercase hexadecimal SHA-256 digest.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthToken } from '@dxtmisha/cms-api'

const rawToken = CmsAuthToken.generate()
const tokenHash = await CmsAuthToken.hash(rawToken)
// Store \`tokenHash\` in the database; send \`rawToken\` only in an HttpOnly cookie
`})}),`
`,c.jsx(n.h3,{id:`cmsauthtokenisequal`,children:c.jsx(n.code,{children:`CmsAuthToken.isEqual`})}),`
`,c.jsxs(n.p,{children:[`Compares two values in constant time over their UTF-8 byte representations to prevent timing side-channel leaks. Safely returns `,c.jsx(n.code,{children:`false`}),` when either value is omitted, `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, or not a string.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`left?: unknown`}),` — First value to compare.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`right?: unknown`}),` — Second value to compare.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if both values are identical strings, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthToken } from '@dxtmisha/cms-api'

const isMatch = CmsAuthToken.isEqual(receivedHash, storedHash)
// Safely handles optional/nullish request values without extra checks
const isSafe = CmsAuthToken.isEqual(headerToken, expectedToken)
`})}),`
`,c.jsx(n.h2,{id:`security--error-routing`,children:`Security & Error Routing`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Opaque Token Storage Pattern`}),` — always persist only `,c.jsx(n.code,{children:`await CmsAuthToken.hash(rawToken)`}),` in database tables (such as `,c.jsx(n.code,{children:`CmsSessionItem`}),`), transmitting `,c.jsx(n.code,{children:`rawToken`}),` exclusively in `,c.jsx(n.code,{children:`HttpOnly; Secure; SameSite=Lax`}),` cookies or `,c.jsx(n.code,{children:`Authorization: Bearer`}),` headers.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Error Codes (`,c.jsx(n.code,{children:`CMS_AUTH_ERROR_GROUP = 'cms-auth'`}),`)`]}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unauthorized`}),` — thrown by `,c.jsx(n.code,{children:`hash()`}),` when `,c.jsx(n.code,{children:`token`}),` is empty or not a string (raw token input is never attached to `,c.jsx(n.code,{children:`details`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cryptoUnavailable`}),` — thrown by `,c.jsx(n.code,{children:`generate()`}),` or `,c.jsx(n.code,{children:`hash()`}),` when `,c.jsx(n.code,{children:`globalThis.crypto`}),`, `,c.jsx(n.code,{children:`crypto.subtle.digest`}),`, or `,c.jsx(n.code,{children:`crypto.getRandomValues`}),` is unavailable in the runtime.`]}),`
`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};