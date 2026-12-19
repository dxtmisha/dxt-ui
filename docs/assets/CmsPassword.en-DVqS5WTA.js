import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsPassword - Password Hashing & Verification (Static)`}),`
`,c.jsx(n.h1,{id:`cmspassword-class`,children:`CmsPassword Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsPassword`}),` class is a `,c.jsx(n.strong,{children:`Static Utility Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` for hashing and verifying passwords with pluggable external providers (such as Argon2 or bcrypt). When no custom listeners are configured, it uses the zero-dependency `,c.jsx(n.strong,{children:`Web Crypto API PBKDF2-HMAC-SHA256`}),` algorithm out of the box (`,c.jsx(n.code,{children:`pbkdf2$sha256$100000$<salt>$<hash>`}),`) with random 16-byte salts and constant-time digest comparison.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero-Dependency Built-In Cryptography`}),` — uses `,c.jsx(n.code,{children:`globalThis.crypto`}),` PBKDF2-HMAC-SHA256 (`,c.jsx(n.code,{children:`100,000`}),` iterations, 16-byte random salt, 32-byte derived key) across Node.js, Edge runtimes, and browsers.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Pluggable External Providers (`,c.jsx(n.code,{children:`init`}),` / `,c.jsx(n.code,{children:`reset`}),`)`]}),` — allows swapping hashing and/or verification independently via `,c.jsx(n.code,{children:`CmsPassword.init(hashListener, verifyListener)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Constant-Time Verification`}),` — compares derived digests byte-by-byte via `,c.jsx(n.code,{children:`isEqualBytes`}),` to avoid timing side-channels, safely returning `,c.jsx(n.code,{children:`false`}),` on `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, non-string, or tampered hashes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Whitespace-Preserving & ErrorCenter Integrated`}),` — preserves intentional whitespace inside passwords and routes validation/runtime failures through `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` under `,c.jsx(n.code,{children:`CMS_PASSWORD_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-password'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsx(n.h4,{id:`cmspasswordinit`,children:c.jsx(n.code,{children:`CmsPassword.init`})}),`
`,c.jsxs(n.p,{children:[`Registers optional external password hashing and verification listeners. Passing `,c.jsx(n.code,{children:`undefined`}),` for either listener leaves that operation on the built-in Web Crypto PBKDF2 implementation.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hashListener?: CmsPasswordHashListener`}),` — Custom synchronous or asynchronous password hash function.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`verifyListener?: CmsPasswordVerifyListener`}),` — Custom synchronous or asynchronous password verification function.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`typeof CmsPassword`}),` — The `,c.jsx(n.code,{children:`CmsPassword`}),` class constructor for optional call chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import argon2 from 'argon2'
import { CmsPassword } from '@dxtmisha/cms-api'

CmsPassword.init(
  password => argon2.hash(password),
  (password, hash) => argon2.verify(hash, password)
)
`})}),`
`,c.jsx(n.h4,{id:`cmspasswordreset`,children:c.jsx(n.code,{children:`CmsPassword.reset`})}),`
`,c.jsx(n.p,{children:`Resets custom password hashing and verification listeners back to the built-in Web Crypto PBKDF2 default implementation.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

CmsPassword.reset()
`})}),`
`,c.jsx(n.h3,{id:`hashing--verification`,children:`Hashing & Verification`}),`
`,c.jsx(n.h4,{id:`cmspasswordhash`,children:c.jsx(n.code,{children:`CmsPassword.hash`})}),`
`,c.jsxs(n.p,{children:[`Hashes a plain-text password using the configured external `,c.jsx(n.code,{children:`hashListener`}),` or the built-in Web Crypto PBKDF2-HMAC-SHA256 formatter (`,c.jsx(n.code,{children:`pbkdf2$sha256$100000$<salt>$<hash>`}),`). Throws `,c.jsx(n.code,{children:`cms-password:invalidPassword`}),` through `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` if `,c.jsx(n.code,{children:`password`}),` is empty or not a string.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`password: string`}),` — Non-empty plain-text password to hash.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<string>`}),` — Encoded password hash string.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

const passwordHash = await CmsPassword.hash('SecretPass123!')
// 'pbkdf2$sha256$100000$...'
`})}),`
`,c.jsx(n.h4,{id:`cmspasswordverify`,children:c.jsx(n.code,{children:`CmsPassword.verify`})}),`
`,c.jsxs(n.p,{children:[`Verifies a plain-text password candidate against a stored hash using the configured `,c.jsx(n.code,{children:`verifyListener`}),` or constant-time Web Crypto PBKDF2 verification. Safely returns `,c.jsx(n.code,{children:`false`}),` when `,c.jsx(n.code,{children:`password`}),` or `,c.jsx(n.code,{children:`hash`}),` is omitted, `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, non-string, empty, or malformed.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`password?: unknown`}),` — Plain-text password candidate.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hash?: unknown`}),` — Stored password hash string (for example, `,c.jsx(n.code,{children:`user?.passwordHash`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if the password matches the stored hash, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

const isValid = await CmsPassword.verify('SecretPass123!', user?.passwordHash)
// true | false
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmspasswordhashlistener`,children:c.jsx(n.code,{children:`CmsPasswordHashListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(password: string) => Promise<string> | string`}),` — Custom password hashing callback signature.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmspasswordverifylistener`,children:c.jsx(n.code,{children:`CmsPasswordVerifyListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(password: string, hash: string) => Promise<boolean> | boolean`}),` — Custom password verification callback signature.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};