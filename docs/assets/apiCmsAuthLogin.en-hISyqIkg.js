import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/apiCmsAuthLogin - Admin UI Login`}),`
`,c.jsx(n.h1,{id:`apicmsauthlogin`,children:c.jsx(n.code,{children:`apiCmsAuthLogin`})}),`
`,c.jsxs(n.p,{children:[`Authenticates an Admin UI user by email or username and password via `,c.jsx(n.code,{children:`CmsAuth.login()`}),`, creates an opaque server-side session stored as a SHA-256 hash in PostgreSQL, writes the `,c.jsx(n.code,{children:`HttpOnly`}),` session cookie through `,c.jsx(n.code,{children:`CookieStorage`}),`, and wraps the public user and session payload in a standard `,c.jsx(n.code,{children:`CmsApiResponse`}),`. Brute-force lockouts (`,c.jsx(n.code,{children:`rateLimited`}),`), invalid credentials (`,c.jsx(n.code,{children:`invalidCredentials`}),`), and inactive accounts (`,c.jsx(n.code,{children:`accountInactive`}),`) are automatically converted into `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthLoginOptions`}),` — Login credentials and optional client metadata:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`identifier: string`}),` — User email address or username.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`password: string`}),` — Plain-text password candidate.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ipAddress?: string | null`}),` — Optional client IP address for rate limiting and session audit.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`userAgent?: string | null`}),` — Optional client User-Agent header for active session tracking.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metadata?: Record<string, unknown>`}),` — Optional custom metadata stored on the session record.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`authConfig?: CmsAuthConfig`}),` — Optional `,c.jsx(n.code,{children:`CmsAuth`}),` configuration overrides merged with global `,c.jsx(n.code,{children:`CmsAuth.init()`}),` defaults.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<CmsAuthSessionData>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<CmsAuthSessionData>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) containing `,c.jsx(n.code,{children:`user`}),` (`,c.jsx(n.code,{children:`CmsUserJson`}),` without `,c.jsx(n.code,{children:`passwordHash`}),`) and `,c.jsx(n.code,{children:`session`}),` (`,c.jsx(n.code,{children:`CmsSessionPublic`}),` without `,c.jsx(n.code,{children:`tokenHash`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) if credentials, rate limits, account status, or persistence fail.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsAuthLogin } from '@dxtmisha/cms-api'

const result = await apiCmsAuthLogin({
  identifier: 'admin@example.com',
  password: 'StrongPassword123!',
  ipAddress: '203.0.113.10',
  userAgent: 'Mozilla/5.0'
})

if (result.status === 'success') {
  console.log(result.data.user.email, result.data.session.expiresAt)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};