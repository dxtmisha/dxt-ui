import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/apiCmsAuthLogoutAll - Logout All Devices`}),`
`,c.jsx(n.h1,{id:`apicmsauthlogoutall`,children:c.jsx(n.code,{children:`apiCmsAuthLogoutAll`})}),`
`,c.jsxs(n.p,{children:[`Authenticates the caller (with `,c.jsx(n.code,{children:`skipTouch: true`}),`) and revokes all active sessions belonging to that user via `,c.jsx(n.code,{children:`CmsAuth.logoutAll()`}),`. When `,c.jsx(n.code,{children:`keepCurrent`}),` is `,c.jsx(n.code,{children:`true`}),`, the caller's current session and cookie remain active while all other device sessions are revoked; otherwise all sessions are revoked and the session cookie is cleared.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiCmsAuthLogoutAllOptions = {}`}),` — Session resolution inputs and behavior flag:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keepCurrent?: boolean`}),` — Whether to keep the caller's current session active (defaults to `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`token?: string | null`}),` — Optional explicit opaque session token overriding `,c.jsx(n.code,{children:`CookieStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skipTouch?: boolean`}),` — Overridden internally to `,c.jsx(n.code,{children:`true`}),` before revocation.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<ApiCmsAuthLogoutAllData>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<ApiCmsAuthLogoutAllData>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) containing `,c.jsx(n.code,{children:`revokedCount: number`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) with `,c.jsx(n.code,{children:`unauthorized`}),` if not authenticated or on database errors.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsAuthLogoutAll } from '@dxtmisha/cms-api'

// Sign out from all other devices while keeping the current browser signed in
const result = await apiCmsAuthLogoutAll({ keepCurrent: true })

if (result.status === 'success') {
  console.log(result.data.revokedCount)
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};