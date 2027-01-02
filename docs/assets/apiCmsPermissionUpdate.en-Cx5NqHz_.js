import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/apiCmsPermissionUpdate - Update Permission Record`}),`
`,c.jsx(t.h1,{id:`apicmspermissionupdate`,children:c.jsx(t.code,{children:`apiCmsPermissionUpdate`})}),`
`,c.jsxs(t.p,{children:[`Updates an existing CMS permission record by `,c.jsx(t.code,{children:`id`}),` via `,c.jsx(t.code,{children:`CmsPermissionItem`}),` and `,c.jsx(t.code,{children:`executeCmsApiUpdate()`}),`, returning the updated snapshot in a standard `,c.jsx(t.code,{children:`CmsApiResponse`}),`. Enforces validation, duplicate `,c.jsx(t.code,{children:`code`}),` checks, and protection against modifying built-in system permissions.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiCmsPermissionUpdateOptions`}),` — Update payload containing the target identifier and modified fields:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — Unique identifier of the permission record to update.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string`}),` — Optional updated unique permission code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string`}),` — Optional updated display name or translation key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description?: string | null`}),` — Optional updated description (`,c.jsx(t.code,{children:`null`}),` clears the description).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus?: CmsSystemStatus`}),` — Optional updated system status.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin?: string | null`}),` — Optional updated created origin code (`,c.jsx(t.code,{children:`null`}),` clears the origin).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` when omitted).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<CmsDbCreatedOriginJson<CmsPermission>>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) with the updated permission record snapshot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) on `,c.jsx(t.code,{children:`invalidId`}),`, `,c.jsx(t.code,{children:`notFound`}),`, system-record protection, or validation/database errors.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsPermissionUpdate } from '@dxtmisha/cms-api'

const result = await apiCmsPermissionUpdate({
  id: 24,
  name: 'Manage Articles',
  description: 'Updated permission description'
})

if (result.status === 'success') {
  console.log(result.data.name)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};