import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/apiCmsAuthSessionRevoke - Revoke Specific Session`}),`
`,c.jsx(t.h1,{id:`apicmsauthsessionrevoke`,children:c.jsx(t.code,{children:`apiCmsAuthSessionRevoke`})}),`
`,c.jsxs(t.p,{children:[`Authenticates the caller (with `,c.jsx(t.code,{children:`skipTouch: true`}),`) and revokes a specific session belonging to that user via `,c.jsx(t.code,{children:`CmsAuth.revokeSession()`}),`, enforcing ownership checks against cross-user revocation (IDOR). If the caller revokes their own current session, the session cookie is automatically cleared via `,c.jsx(t.code,{children:`CookieStorage`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiCmsAuthSessionRevokeOptions`}),` — Target session identifier and optional session resolution settings:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sessionId: number`}),` — Positive integer identifier of the session to revoke.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`token?: string | null`}),` — Optional explicit opaque session token overriding `,c.jsx(t.code,{children:`CookieStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skipTouch?: boolean`}),` — Overridden internally to `,c.jsx(t.code,{children:`true`}),` before revocation.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<ApiCmsAuthSessionRevokeData>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<ApiCmsAuthSessionRevokeData>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) where `,c.jsx(t.code,{children:`data.revoked`}),` is `,c.jsx(t.code,{children:`true`}),` if newly revoked or `,c.jsx(t.code,{children:`false`}),` if already revoked.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) with `,c.jsx(t.code,{children:`unauthorized`}),`, `,c.jsx(t.code,{children:`invalidId`}),`, `,c.jsx(t.code,{children:`notFound`}),`, or `,c.jsx(t.code,{children:`forbidden`}),` (IDOR mismatch).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsAuthSessionRevoke } from '@dxtmisha/cms-api'

const result = await apiCmsAuthSessionRevoke({ sessionId: 56 })

if (result.status === 'success') {
  console.log(result.data.revoked)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};