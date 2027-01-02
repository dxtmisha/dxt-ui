import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/apiCmsPermissionGet - Fetch Permission by ID or Code`}),`
`,c.jsx(t.h1,{id:`apicmspermissionget`,children:c.jsx(t.code,{children:`apiCmsPermissionGet`})}),`
`,c.jsxs(t.p,{children:[`Fetches a single CMS permission record by `,c.jsx(t.code,{children:`id`}),` or `,c.jsx(t.code,{children:`code`}),` via `,c.jsx(t.code,{children:`CmsPermissionItem`}),` and `,c.jsx(t.code,{children:`executeCmsApiGetByCode()`}),`, wrapping the result in a standard `,c.jsx(t.code,{children:`CmsApiResponse`}),`. If neither `,c.jsx(t.code,{children:`id`}),` nor `,c.jsx(t.code,{children:`code`}),` is valid, or if no record matches, it returns a typed `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),` using `,c.jsx(t.code,{children:`CMS_PERMISSION_ERROR_GROUP`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiCmsPermissionGetOptions`}),` — Lookup criteria (provide `,c.jsx(t.code,{children:`id`}),` or `,c.jsx(t.code,{children:`code`}),`):`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: number`}),` — Unique permission record identifier (evaluated first when provided).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string`}),` — Unique permission code (used when `,c.jsx(t.code,{children:`id`}),` is not supplied).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` when omitted).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<CmsDbCreatedOriginJson<CmsPermission>>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) with the matched permission snapshot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) on `,c.jsx(t.code,{children:`invalidId`}),`, `,c.jsx(t.code,{children:`invalidCode`}),`, or `,c.jsx(t.code,{children:`notFound`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsPermissionGet } from '@dxtmisha/cms-api'

const permission = await apiCmsPermissionGet({
  code: 'posts:publish'
})

if (permission.status === 'success') {
  console.log(permission.data.id, permission.data.name)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};