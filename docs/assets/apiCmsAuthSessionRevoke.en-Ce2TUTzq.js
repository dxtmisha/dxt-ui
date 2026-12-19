import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/apiCmsAuthSessionRevoke - Revoke Specific Session`}),`
`,c.jsx(n.h1,{id:`apicmsauthsessionrevoke`,children:c.jsx(n.code,{children:`apiCmsAuthSessionRevoke`})}),`
`,c.jsxs(n.p,{children:[`Authenticates the caller (with `,c.jsx(n.code,{children:`skipTouch: true`}),`) and revokes a specific session belonging to that user via `,c.jsx(n.code,{children:`CmsAuth.revokeSession()`}),`, enforcing ownership checks against cross-user revocation (IDOR). If the caller revokes their own current session, the session cookie is automatically cleared via `,c.jsx(n.code,{children:`CookieStorage`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiCmsAuthSessionRevokeOptions`}),` — Target session identifier and optional session resolution settings:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sessionId: number`}),` — Positive integer identifier of the session to revoke.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`token?: string | null`}),` — Optional explicit opaque session token overriding `,c.jsx(n.code,{children:`CookieStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skipTouch?: boolean`}),` — Overridden internally to `,c.jsx(n.code,{children:`true`}),` before revocation.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`authConfig?: CmsAuthConfig`}),` — Optional `,c.jsx(n.code,{children:`CmsAuth`}),` configuration overrides.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<ApiCmsAuthSessionRevokeData>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<ApiCmsAuthSessionRevokeData>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) where `,c.jsx(n.code,{children:`data.revoked`}),` is `,c.jsx(n.code,{children:`true`}),` if newly revoked or `,c.jsx(n.code,{children:`false`}),` if already revoked.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) with `,c.jsx(n.code,{children:`unauthorized`}),`, `,c.jsx(n.code,{children:`invalidId`}),`, `,c.jsx(n.code,{children:`notFound`}),`, or `,c.jsx(n.code,{children:`forbidden`}),` (IDOR mismatch).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsAuthSessionRevoke } from '@dxtmisha/cms-api'

const result = await apiCmsAuthSessionRevoke({ sessionId: 56 })

if (result.status === 'success') {
  console.log(result.data.revoked)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};