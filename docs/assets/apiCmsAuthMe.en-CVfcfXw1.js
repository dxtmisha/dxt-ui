import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/apiCmsAuthMe - Current Authenticated User`}),`
`,c.jsx(t.h1,{id:`apicmsauthme`,children:c.jsx(t.code,{children:`apiCmsAuthMe`})}),`
`,c.jsxs(t.p,{children:[`Resolves and validates the currently authenticated Admin UI user and active session from `,c.jsx(t.code,{children:`CookieStorage`}),` (or an explicit `,c.jsx(t.code,{children:`token`}),` override) via `,c.jsx(t.code,{children:`CmsAuth.authenticate()`}),`, refreshes sliding expiration when enabled, and returns a standard `,c.jsx(t.code,{children:`CmsApiResponse`}),`. Missing, expired, or revoked sessions as well as inactive user accounts return `,c.jsx(t.code,{children:`{ status: 'error', code: 'unauthorized' }`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthResolveOptions = {}`}),` — Optional session resolution and touch settings:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`token?: string | null`}),` — Optional explicit opaque session token overriding `,c.jsx(t.code,{children:`CookieStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skipTouch?: boolean`}),` — Whether to skip extending sliding session expiration on this request (defaults to `,c.jsx(t.code,{children:`false`}),`).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<CmsAuthSessionData>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<CmsAuthSessionData>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) containing `,c.jsx(t.code,{children:`user`}),` (`,c.jsx(t.code,{children:`CmsUserJson`}),` with assigned roles and without `,c.jsx(t.code,{children:`passwordHash`}),`) and `,c.jsx(t.code,{children:`session`}),` (`,c.jsx(t.code,{children:`CmsSessionPublic`}),` without `,c.jsx(t.code,{children:`tokenHash`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) with `,c.jsx(t.code,{children:`unauthorized`}),` when not authenticated.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsAuthMe } from '@dxtmisha/cms-api'

const result = await apiCmsAuthMe()

if (result.status === 'success') {
  console.log(result.data.user.email, result.data.user.roles)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};