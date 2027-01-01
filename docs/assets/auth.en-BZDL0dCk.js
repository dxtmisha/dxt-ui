import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/3. Authentication & Sessions`}),`
`,c.jsx(t.h1,{id:`authentication--sessions`,children:`Authentication & Sessions`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` provides a complete server-side session authentication system designed for Admin UIs and framework-agnostic runtimes.`]}),`
`,c.jsx(t.h2,{id:`architecture`,children:`Architecture`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`CmsAuth`})}),`: High-level orchestrator extending `,c.jsx(t.code,{children:`CmsAuthSession`}),` with credential verification and global configuration (`,c.jsx(t.code,{children:`CmsAuth.init()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`CmsAuthSession`})}),`: Manages session creation, sliding expiration, lookup, active session listing, and revocation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`CmsAuthCredentials`})}),`: Verifies email/username + password via `,c.jsx(t.code,{children:`CmsPassword`}),` and enforces brute-force protection.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`CmsAuthRateLimiter`})}),`: Tracks failed login attempts and temporary lockouts via `,c.jsx(t.code,{children:`CmsStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`CmsAuthToken`})}),`: Generates 256-bit opaque session tokens and stores only their SHA-256 hashes in PostgreSQL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`CmsAuthCookie`})}),`: Reads, writes, and clears `,c.jsx(t.code,{children:`HttpOnly; Secure; SameSite=Lax`}),` cookies through `,c.jsx(t.code,{children:`CookieStorage`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ready-to-use-api-functions`,children:`Ready-to-Use API Functions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiCmsAuthLogin`}),` — authenticates user credentials, creates a session, and sets the session cookie.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiCmsAuthMe`}),` — resolves the current user and session from cookie or explicit token.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiCmsAuthLogout`}),` — revokes the current session and clears the cookie.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiCmsAuthLogoutAll`}),` — revokes all active sessions for the user (with optional `,c.jsx(t.code,{children:`keepCurrent`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiCmsAuthSessionList`}),` — lists active sessions for the current user (`,c.jsx(t.code,{children:`isCurrent`}),` marker).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiCmsAuthSessionRevoke`}),` — revokes a specific session owned by the authenticated user.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { apiCmsAuthLogin, apiCmsAuthMe, apiCmsAuthLogout } from '@dxtmisha/cms-api'

const loginResponse = await apiCmsAuthLogin({
  identifier: 'admin@example.com',
  password: 'secret'
})

const meResponse = await apiCmsAuthMe()
await apiCmsAuthLogout()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};