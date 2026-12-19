import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/3. Authentication & Sessions`}),`
`,c.jsx(n.h1,{id:`authentication--sessions`,children:`Authentication & Sessions`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` provides a complete server-side session authentication system designed for Admin UIs and framework-agnostic runtimes.`]}),`
`,c.jsx(n.h2,{id:`architecture`,children:`Architecture`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`CmsAuth`})}),`: High-level orchestrator extending `,c.jsx(n.code,{children:`CmsAuthSession`}),` with credential verification and global configuration (`,c.jsx(n.code,{children:`CmsAuth.init()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`CmsAuthSession`})}),`: Manages session creation, sliding expiration, lookup, active session listing, and revocation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`CmsAuthCredentials`})}),`: Verifies email/username + password via `,c.jsx(n.code,{children:`CmsPassword`}),` and enforces brute-force protection.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`CmsAuthRateLimiter`})}),`: Tracks failed login attempts and temporary lockouts via `,c.jsx(n.code,{children:`CmsStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`CmsAuthToken`})}),`: Generates 256-bit opaque session tokens and stores only their SHA-256 hashes in PostgreSQL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`CmsAuthCookie`})}),`: Reads, writes, and clears `,c.jsx(n.code,{children:`HttpOnly; Secure; SameSite=Lax`}),` cookies through `,c.jsx(n.code,{children:`CookieStorage`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ready-to-use-api-functions`,children:`Ready-to-Use API Functions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiCmsAuthLogin`}),` — authenticates user credentials, creates a session, and sets the session cookie.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiCmsAuthMe`}),` — resolves the current user and session from cookie or explicit token.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiCmsAuthLogout`}),` — revokes the current session and clears the cookie.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiCmsAuthLogoutAll`}),` — revokes all active sessions for the user (with optional `,c.jsx(n.code,{children:`keepCurrent`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiCmsAuthSessionList`}),` — lists active sessions for the current user (`,c.jsx(n.code,{children:`isCurrent`}),` marker).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiCmsAuthSessionRevoke`}),` — revokes a specific session owned by the authenticated user.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { apiCmsAuthLogin, apiCmsAuthMe, apiCmsAuthLogout } from '@dxtmisha/cms-api'

const loginResponse = await apiCmsAuthLogin({
  identifier: 'admin@example.com',
  password: 'secret'
})

const meResponse = await apiCmsAuthMe()
await apiCmsAuthLogout()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};