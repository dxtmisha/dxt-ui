import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/apiCmsAuthSessionList - List Active User Sessions`}),`
`,c.jsx(t.h1,{id:`apicmsauthsessionlist`,children:c.jsx(t.code,{children:`apiCmsAuthSessionList`})}),`
`,c.jsxs(t.p,{children:[`Authenticates the caller via `,c.jsx(t.code,{children:`CmsAuth.authenticate()`}),` and returns the list of active (non-revoked, non-expired) public sessions belonging to that user via `,c.jsx(t.code,{children:`CmsAuth.getActiveSessions()`}),`. Each item excludes `,c.jsx(t.code,{children:`tokenHash`}),` and marks the caller's own active session with `,c.jsx(t.code,{children:`isCurrent: true`}),`.`]}),`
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
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<CmsSessionPublicItem[]>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<CmsSessionPublicItem[]>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) containing active public sessions with `,c.jsx(t.code,{children:`isCurrent: boolean`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) with `,c.jsx(t.code,{children:`unauthorized`}),` if not authenticated.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsAuthSessionList } from '@dxtmisha/cms-api'

const result = await apiCmsAuthSessionList()

if (result.status === 'success') {
  console.log(result.data.map(item => ({ id: item.id, isCurrent: item.isCurrent })))
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};