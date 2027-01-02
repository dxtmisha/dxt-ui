import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsAuthCookie - Session Cookie Transport`}),`
`,c.jsx(t.h1,{id:`cmsauthcookie-class`,children:`CmsAuthCookie Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsAuthCookie`}),` class is a `,c.jsx(t.strong,{children:`Framework-Agnostic Session Cookie Transport`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` built on top of `,c.jsx(t.code,{children:`CookieStorage`}),` from `,c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),`. It encapsulates reading, writing, and clearing opaque CMS session tokens while enforcing secure defaults (`,c.jsx(t.code,{children:`httpOnly: true`}),`, `,c.jsx(t.code,{children:`secure: true`}),`, `,c.jsx(t.code,{children:`sameSite: 'lax'`}),`, `,c.jsx(t.code,{children:`path: '/'`}),`) and protecting against `,c.jsx(t.code,{children:`undefined`}),` option overwrites or prototype pollution.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Secure-by-Default Cookie Attributes`}),` — enforces `,c.jsx(t.code,{children:`httpOnly: true`}),`, `,c.jsx(t.code,{children:`secure: true`}),`, `,c.jsx(t.code,{children:`sameSite: 'lax'`}),`, and `,c.jsx(t.code,{children:`path: '/'`}),` unless explicitly overridden with defined values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Non-Destructive Configuration & Isolation`}),` — strips `,c.jsx(t.code,{children:`undefined`}),` properties, `,c.jsx(t.code,{children:`age`}),` overrides, and prototype-pollution keys (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`) in the constructor and returns a fresh `,c.jsx(t.code,{children:`CookieOptions`}),` copy on every `,c.jsx(t.code,{children:`getOptions()`}),` call.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Explicit Token Override & Trimmed Lookup`}),` — `,c.jsx(t.code,{children:`getToken()`}),` prefers an explicit non-empty token override before falling back to `,c.jsx(t.code,{children:`CookieStorage.get()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR & Multi-Framework Ready`}),` — delegates all cookie serialization and parsing to `,c.jsx(t.code,{children:`CookieStorage`}),`, working identically across Nitro/H3, Express, Fastify, Hono, and browser runtimes.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new CmsAuthCookie(
  cookieName?: string | null,
  cookieOptions?: Omit<CookieOptions, 'age'> | null
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cookieName?: string | null`}),` — Optional session cookie name (trimmed; defaults to `,c.jsx(t.code,{children:`CMS_AUTH_DEFAULT_COOKIE_NAME`}),`, which is `,c.jsx(t.code,{children:`'cms_session'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cookieOptions?: Omit<CookieOptions, 'age'> | null`}),` — Optional base `,c.jsx(t.code,{children:`CookieStorage`}),` attributes merged non-destructively over secure defaults.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constants`,children:`Constants`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CMS_AUTH_DEFAULT_COOKIE_NAME = 'cms_session'`}),` — Default HTTP session cookie name used when `,c.jsx(t.code,{children:`cookieName`}),` is omitted, nullish, or blank.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`configuration--inspection`,children:`Configuration & Inspection`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(): string`}),` — Returns the resolved session cookie name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOptions(ageSeconds?: number): CookieOptions`}),` — Returns a fresh normalized `,c.jsx(t.code,{children:`CookieOptions`}),` object with secure defaults, configured base attributes, and optional finite `,c.jsx(t.code,{children:`age`}),` (`,c.jsx(t.code,{children:`Max-Age`}),` in seconds).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`token-transport`,children:`Token Transport`}),`
`,c.jsx(t.h4,{id:`gettoken`,children:c.jsx(t.code,{children:`getToken`})}),`
`,c.jsxs(t.p,{children:[`Reads and trims the opaque session token from an explicit override or falls back to `,c.jsx(t.code,{children:`CookieStorage.get()`}),`. Returns `,c.jsx(t.code,{children:`undefined`}),` if neither provides a non-empty string.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`explicitToken?: unknown`}),` — Optional explicit token override (for example, from an API request or header).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — Trimmed non-empty token string, or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthCookie } from '@dxtmisha/cms-api'

const cookie = new CmsAuthCookie('cms_session')
const token = cookie.getToken()
`})}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsxs(t.p,{children:[`Computes a safe non-negative `,c.jsx(t.code,{children:`Max-Age`}),` in seconds from `,c.jsx(t.code,{children:`expiresAt`}),` relative to `,c.jsx(t.code,{children:`now`}),` (clamping past or invalid dates to `,c.jsx(t.code,{children:`0`}),`) and writes the session cookie via `,c.jsx(t.code,{children:`CookieStorage.set()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rawToken: string`}),` — Raw opaque session token to store in the cookie.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`expiresAt: Date`}),` — Session expiration timestamp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: Date = new Date()`}),` — Reference current timestamp.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthCookie } from '@dxtmisha/cms-api'

const cookie = new CmsAuthCookie('dxt_cms_sid', { sameSite: 'strict' })
const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

cookie.set('raw-opaque-token', expiresAt)
`})}),`
`,c.jsx(t.h4,{id:`clear`,children:c.jsx(t.code,{children:`clear`})}),`
`,c.jsxs(t.p,{children:[`Clears the configured session cookie through `,c.jsx(t.code,{children:`CookieStorage.remove()`}),`, preserving `,c.jsx(t.code,{children:`path`}),`, `,c.jsx(t.code,{children:`domain`}),`, `,c.jsx(t.code,{children:`sameSite`}),`, `,c.jsx(t.code,{children:`secure`}),`, and `,c.jsx(t.code,{children:`httpOnly`}),` attributes alongside `,c.jsx(t.code,{children:`Max-Age=-1`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthCookie } from '@dxtmisha/cms-api'

const cookie = new CmsAuthCookie()
cookie.clear()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};