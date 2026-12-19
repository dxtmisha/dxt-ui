import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/apiCmsAuthMe - Current Authenticated User`}),`
`,c.jsx(n.h1,{id:`apicmsauthme`,children:c.jsx(n.code,{children:`apiCmsAuthMe`})}),`
`,c.jsxs(n.p,{children:[`Resolves and validates the currently authenticated Admin UI user and active session from `,c.jsx(n.code,{children:`CookieStorage`}),` (or an explicit `,c.jsx(n.code,{children:`token`}),` override) via `,c.jsx(n.code,{children:`CmsAuth.authenticate()`}),`, refreshes sliding expiration when enabled, and returns a standard `,c.jsx(n.code,{children:`CmsApiResponse`}),`. Missing, expired, or revoked sessions as well as inactive user accounts return `,c.jsx(n.code,{children:`{ status: 'error', code: 'unauthorized' }`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthResolveOptions = {}`}),` — Optional session resolution and touch settings:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`token?: string | null`}),` — Optional explicit opaque session token overriding `,c.jsx(n.code,{children:`CookieStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skipTouch?: boolean`}),` — Whether to skip extending sliding session expiration on this request (defaults to `,c.jsx(n.code,{children:`false`}),`).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`authConfig?: CmsAuthConfig`}),` — Optional `,c.jsx(n.code,{children:`CmsAuth`}),` configuration overrides.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<CmsAuthSessionData>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<CmsAuthSessionData>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) containing `,c.jsx(n.code,{children:`user`}),` (`,c.jsx(n.code,{children:`CmsUserJson`}),` with assigned roles and without `,c.jsx(n.code,{children:`passwordHash`}),`) and `,c.jsx(n.code,{children:`session`}),` (`,c.jsx(n.code,{children:`CmsSessionPublic`}),` without `,c.jsx(n.code,{children:`tokenHash`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) with `,c.jsx(n.code,{children:`unauthorized`}),` when not authenticated.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsAuthMe } from '@dxtmisha/cms-api'

const result = await apiCmsAuthMe()

if (result.status === 'success') {
  console.log(result.data.user.email, result.data.user.roles)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};