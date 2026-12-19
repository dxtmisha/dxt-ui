import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsAuthCookie - Session Cookie Transport`}),`
`,c.jsx(n.h1,{id:`cmsauthcookie-class`,children:`CmsAuthCookie Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsAuthCookie`}),` class is a `,c.jsx(n.strong,{children:`Framework-Agnostic Session Cookie Transport`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` built on top of `,c.jsx(n.code,{children:`CookieStorage`}),` from `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),`. It encapsulates reading, writing, and clearing opaque CMS session tokens while enforcing secure defaults (`,c.jsx(n.code,{children:`httpOnly: true`}),`, `,c.jsx(n.code,{children:`secure: true`}),`, `,c.jsx(n.code,{children:`sameSite: 'lax'`}),`, `,c.jsx(n.code,{children:`path: '/'`}),`) and protecting against `,c.jsx(n.code,{children:`undefined`}),` option overwrites or prototype pollution.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Secure-by-Default Cookie Attributes`}),` — enforces `,c.jsx(n.code,{children:`httpOnly: true`}),`, `,c.jsx(n.code,{children:`secure: true`}),`, `,c.jsx(n.code,{children:`sameSite: 'lax'`}),`, and `,c.jsx(n.code,{children:`path: '/'`}),` unless explicitly overridden with defined values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Non-Destructive Configuration & Isolation`}),` — strips `,c.jsx(n.code,{children:`undefined`}),` properties, `,c.jsx(n.code,{children:`age`}),` overrides, and prototype-pollution keys (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) in the constructor and returns a fresh `,c.jsx(n.code,{children:`CookieOptions`}),` copy on every `,c.jsx(n.code,{children:`getOptions()`}),` call.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Explicit Token Override & Trimmed Lookup`}),` — `,c.jsx(n.code,{children:`getToken()`}),` prefers an explicit non-empty token override before falling back to `,c.jsx(n.code,{children:`CookieStorage.get()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR & Multi-Framework Ready`}),` — delegates all cookie serialization and parsing to `,c.jsx(n.code,{children:`CookieStorage`}),`, working identically across Nitro/H3, Express, Fastify, Hono, and browser runtimes.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new CmsAuthCookie(
  cookieName?: string | null,
  cookieOptions?: Omit<CookieOptions, 'age'> | null
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cookieName?: string | null`}),` — Optional session cookie name (trimmed; defaults to `,c.jsx(n.code,{children:`CMS_AUTH_DEFAULT_COOKIE_NAME`}),`, which is `,c.jsx(n.code,{children:`'cms_session'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cookieOptions?: Omit<CookieOptions, 'age'> | null`}),` — Optional base `,c.jsx(n.code,{children:`CookieStorage`}),` attributes merged non-destructively over secure defaults.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constants`,children:`Constants`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CMS_AUTH_DEFAULT_COOKIE_NAME = 'cms_session'`}),` — Default HTTP session cookie name used when `,c.jsx(n.code,{children:`cookieName`}),` is omitted, nullish, or blank.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`configuration--inspection`,children:`Configuration & Inspection`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(): string`}),` — Returns the resolved session cookie name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOptions(ageSeconds?: number): CookieOptions`}),` — Returns a fresh normalized `,c.jsx(n.code,{children:`CookieOptions`}),` object with secure defaults, configured base attributes, and optional finite `,c.jsx(n.code,{children:`age`}),` (`,c.jsx(n.code,{children:`Max-Age`}),` in seconds).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`token-transport`,children:`Token Transport`}),`
`,c.jsx(n.h4,{id:`gettoken`,children:c.jsx(n.code,{children:`getToken`})}),`
`,c.jsxs(n.p,{children:[`Reads and trims the opaque session token from an explicit override or falls back to `,c.jsx(n.code,{children:`CookieStorage.get()`}),`. Returns `,c.jsx(n.code,{children:`undefined`}),` if neither provides a non-empty string.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`explicitToken?: unknown`}),` — Optional explicit token override (for example, from an API request or header).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Trimmed non-empty token string, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthCookie } from '@dxtmisha/cms-api'

const cookie = new CmsAuthCookie('cms_session')
const token = cookie.getToken()
`})}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsxs(n.p,{children:[`Computes a safe non-negative `,c.jsx(n.code,{children:`Max-Age`}),` in seconds from `,c.jsx(n.code,{children:`expiresAt`}),` relative to `,c.jsx(n.code,{children:`now`}),` (clamping past or invalid dates to `,c.jsx(n.code,{children:`0`}),`) and writes the session cookie via `,c.jsx(n.code,{children:`CookieStorage.set()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rawToken: string`}),` — Raw opaque session token to store in the cookie.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`expiresAt: Date`}),` — Session expiration timestamp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: Date = new Date()`}),` — Reference current timestamp.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthCookie } from '@dxtmisha/cms-api'

const cookie = new CmsAuthCookie('dxt_cms_sid', { sameSite: 'strict' })
const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

cookie.set('raw-opaque-token', expiresAt)
`})}),`
`,c.jsx(n.h4,{id:`clear`,children:c.jsx(n.code,{children:`clear`})}),`
`,c.jsxs(n.p,{children:[`Clears the configured session cookie through `,c.jsx(n.code,{children:`CookieStorage.remove()`}),`, preserving `,c.jsx(n.code,{children:`path`}),`, `,c.jsx(n.code,{children:`domain`}),`, `,c.jsx(n.code,{children:`sameSite`}),`, `,c.jsx(n.code,{children:`secure`}),`, and `,c.jsx(n.code,{children:`httpOnly`}),` attributes alongside `,c.jsx(n.code,{children:`Max-Age=-1`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthCookie } from '@dxtmisha/cms-api'

const cookie = new CmsAuthCookie()
cookie.clear()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};