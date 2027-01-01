import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/apiCmsAuthLogoutAll - Logout All Devices`}),`
`,c.jsx(t.h1,{id:`apicmsauthlogoutall`,children:c.jsx(t.code,{children:`apiCmsAuthLogoutAll`})}),`
`,c.jsxs(t.p,{children:[`Authenticates the caller (with `,c.jsx(t.code,{children:`skipTouch: true`}),`) and revokes all active sessions belonging to that user via `,c.jsx(t.code,{children:`CmsAuth.logoutAll()`}),`. When `,c.jsx(t.code,{children:`keepCurrent`}),` is `,c.jsx(t.code,{children:`true`}),`, the caller's current session and cookie remain active while all other device sessions are revoked; otherwise all sessions are revoked and the session cookie is cleared.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiCmsAuthLogoutAllOptions = {}`}),` — Session resolution inputs and behavior flag:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keepCurrent?: boolean`}),` — Whether to keep the caller's current session active (defaults to `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`token?: string | null`}),` — Optional explicit opaque session token overriding `,c.jsx(t.code,{children:`CookieStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skipTouch?: boolean`}),` — Overridden internally to `,c.jsx(t.code,{children:`true`}),` before revocation.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<ApiCmsAuthLogoutAllData>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<ApiCmsAuthLogoutAllData>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) containing `,c.jsx(t.code,{children:`revokedCount: number`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) with `,c.jsx(t.code,{children:`unauthorized`}),` if not authenticated or on database errors.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsAuthLogoutAll } from '@dxtmisha/cms-api'

// Sign out from all other devices while keeping the current browser signed in
const result = await apiCmsAuthLogoutAll({ keepCurrent: true })

if (result.status === 'success') {
  console.log(result.data.revokedCount)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};