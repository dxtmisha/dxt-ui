import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsPassword - Password Hashing & Verification (Static)`}),`
`,c.jsx(t.h1,{id:`cmspassword-class`,children:`CmsPassword Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsPassword`}),` class is a `,c.jsx(t.strong,{children:`Static Utility Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` for hashing and verifying passwords with pluggable external providers (such as Argon2 or bcrypt). When no custom listeners are configured, it uses the zero-dependency `,c.jsx(t.strong,{children:`Web Crypto API PBKDF2-HMAC-SHA256`}),` algorithm out of the box (`,c.jsx(t.code,{children:`pbkdf2$sha256$100000$<salt>$<hash>`}),`) with random 16-byte salts and constant-time digest comparison.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero-Dependency Built-In Cryptography`}),` — uses `,c.jsx(t.code,{children:`globalThis.crypto`}),` PBKDF2-HMAC-SHA256 (`,c.jsx(t.code,{children:`100,000`}),` iterations, 16-byte random salt, 32-byte derived key) across Node.js, Edge runtimes, and browsers.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Pluggable External Providers (`,c.jsx(t.code,{children:`init`}),` / `,c.jsx(t.code,{children:`reset`}),`)`]}),` — allows swapping hashing and/or verification independently via `,c.jsx(t.code,{children:`CmsPassword.init(hashListener, verifyListener)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Constant-Time Verification`}),` — compares derived digests byte-by-byte via `,c.jsx(t.code,{children:`isEqualBytes`}),` to avoid timing side-channels, safely returning `,c.jsx(t.code,{children:`false`}),` on `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, non-string, or tampered hashes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Whitespace-Preserving & ErrorCenter Integrated`}),` — preserves intentional whitespace inside passwords and routes validation/runtime failures through `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` under `,c.jsx(t.code,{children:`CMS_PASSWORD_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-password'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsx(t.h4,{id:`cmspasswordinit`,children:c.jsx(t.code,{children:`CmsPassword.init`})}),`
`,c.jsxs(t.p,{children:[`Registers optional external password hashing and verification listeners. Passing `,c.jsx(t.code,{children:`undefined`}),` for either listener leaves that operation on the built-in Web Crypto PBKDF2 implementation.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hashListener?: CmsPasswordHashListener`}),` — Custom synchronous or asynchronous password hash function.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`verifyListener?: CmsPasswordVerifyListener`}),` — Custom synchronous or asynchronous password verification function.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`typeof CmsPassword`}),` — The `,c.jsx(t.code,{children:`CmsPassword`}),` class constructor for optional call chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import argon2 from 'argon2'
import { CmsPassword } from '@dxtmisha/cms-api'

CmsPassword.init(
  password => argon2.hash(password),
  (password, hash) => argon2.verify(hash, password)
)
`})}),`
`,c.jsx(t.h4,{id:`cmspasswordreset`,children:c.jsx(t.code,{children:`CmsPassword.reset`})}),`
`,c.jsx(t.p,{children:`Resets custom password hashing and verification listeners back to the built-in Web Crypto PBKDF2 default implementation.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

CmsPassword.reset()
`})}),`
`,c.jsx(t.h3,{id:`hashing--verification`,children:`Hashing & Verification`}),`
`,c.jsx(t.h4,{id:`cmspasswordhash`,children:c.jsx(t.code,{children:`CmsPassword.hash`})}),`
`,c.jsxs(t.p,{children:[`Hashes a plain-text password using the configured external `,c.jsx(t.code,{children:`hashListener`}),` or the built-in Web Crypto PBKDF2-HMAC-SHA256 formatter (`,c.jsx(t.code,{children:`pbkdf2$sha256$100000$<salt>$<hash>`}),`). Throws `,c.jsx(t.code,{children:`cms-password:invalidPassword`}),` through `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` if `,c.jsx(t.code,{children:`password`}),` is empty or not a string.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`password: string`}),` — Non-empty plain-text password to hash.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<string>`}),` — Encoded password hash string.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

const passwordHash = await CmsPassword.hash('SecretPass123!')
// 'pbkdf2$sha256$100000$...'
`})}),`
`,c.jsx(t.h4,{id:`cmspasswordverify`,children:c.jsx(t.code,{children:`CmsPassword.verify`})}),`
`,c.jsxs(t.p,{children:[`Verifies a plain-text password candidate against a stored hash using the configured `,c.jsx(t.code,{children:`verifyListener`}),` or constant-time Web Crypto PBKDF2 verification. Safely returns `,c.jsx(t.code,{children:`false`}),` when `,c.jsx(t.code,{children:`password`}),` or `,c.jsx(t.code,{children:`hash`}),` is omitted, `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, non-string, empty, or malformed.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`password?: unknown`}),` — Plain-text password candidate.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hash?: unknown`}),` — Stored password hash string (for example, `,c.jsx(t.code,{children:`user?.passwordHash`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if the password matches the stored hash, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

const isValid = await CmsPassword.verify('SecretPass123!', user?.passwordHash)
// true | false
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmspasswordhashlistener`,children:c.jsx(t.code,{children:`CmsPasswordHashListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(password: string) => Promise<string> | string`}),` — Custom password hashing callback signature.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmspasswordverifylistener`,children:c.jsx(t.code,{children:`CmsPasswordVerifyListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(password: string, hash: string) => Promise<boolean> | boolean`}),` — Custom password verification callback signature.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};