import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/apiCmsAuthLogout - Logout Current Session`}),`
`,c.jsx(t.h1,{id:`apicmsauthlogout`,children:c.jsx(t.code,{children:`apiCmsAuthLogout`})}),`
`,c.jsxs(t.p,{children:[`Revokes the caller's current server-side session resolved from `,c.jsx(t.code,{children:`CookieStorage`}),` (or an explicit `,c.jsx(t.code,{children:`token`}),` override), clears the session cookie (`,c.jsx(t.code,{children:`Max-Age=-1`}),`), and returns a standard `,c.jsx(t.code,{children:`CmsApiResponse`}),`. If no active session exists or the session was already revoked, the cookie is still cleared and `,c.jsx(t.code,{children:`{ revoked: false }`}),` is returned.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthResolveOptions = {}`}),` — Optional session resolution settings:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`token?: string | null`}),` — Optional explicit opaque session token overriding `,c.jsx(t.code,{children:`CookieStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skipTouch?: boolean`}),` — Optional flag (unused during logout).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<ApiCmsAuthLogoutData>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<ApiCmsAuthLogoutData>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) where `,c.jsx(t.code,{children:`data.revoked`}),` is `,c.jsx(t.code,{children:`true`}),` if an active session was revoked, or `,c.jsx(t.code,{children:`false`}),` otherwise.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) if an unexpected database failure occurs.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsAuthLogout } from '@dxtmisha/cms-api'

const result = await apiCmsAuthLogout()

if (result.status === 'success') {
  console.log(result.data.revoked)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};