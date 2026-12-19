import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/apiCmsAuthSessionList - List Active User Sessions`}),`
`,c.jsx(n.h1,{id:`apicmsauthsessionlist`,children:c.jsx(n.code,{children:`apiCmsAuthSessionList`})}),`
`,c.jsxs(n.p,{children:[`Authenticates the caller via `,c.jsx(n.code,{children:`CmsAuth.authenticate()`}),` and returns the list of active (non-revoked, non-expired) public sessions belonging to that user via `,c.jsx(n.code,{children:`CmsAuth.getActiveSessions()`}),`. Each item excludes `,c.jsx(n.code,{children:`tokenHash`}),` and marks the caller's own active session with `,c.jsx(n.code,{children:`isCurrent: true`}),`.`]}),`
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
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<CmsSessionPublicItem[]>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<CmsSessionPublicItem[]>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) containing active public sessions with `,c.jsx(n.code,{children:`isCurrent: boolean`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) with `,c.jsx(n.code,{children:`unauthorized`}),` if not authenticated.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsAuthSessionList } from '@dxtmisha/cms-api'

const result = await apiCmsAuthSessionList()

if (result.status === 'success') {
  console.log(result.data.map(item => ({ id: item.id, isCurrent: item.isCurrent })))
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};