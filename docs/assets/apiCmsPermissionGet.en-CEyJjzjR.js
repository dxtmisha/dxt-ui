import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/apiCmsPermissionGet - Fetch Permission by ID or Code`}),`
`,c.jsx(n.h1,{id:`apicmspermissionget`,children:c.jsx(n.code,{children:`apiCmsPermissionGet`})}),`
`,c.jsxs(n.p,{children:[`Fetches a single CMS permission record by `,c.jsx(n.code,{children:`id`}),` or `,c.jsx(n.code,{children:`code`}),` via `,c.jsx(n.code,{children:`CmsPermissionItem`}),` and `,c.jsx(n.code,{children:`executeCmsApiGetByCode()`}),`, wrapping the result in a standard `,c.jsx(n.code,{children:`CmsApiResponse`}),`. If neither `,c.jsx(n.code,{children:`id`}),` nor `,c.jsx(n.code,{children:`code`}),` is valid, or if no record matches, it returns a typed `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),` using `,c.jsx(n.code,{children:`CMS_PERMISSION_ERROR_GROUP`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiCmsPermissionGetOptions`}),` — Lookup criteria (provide `,c.jsx(n.code,{children:`id`}),` or `,c.jsx(n.code,{children:`code`}),`):`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: number`}),` — Unique permission record identifier (evaluated first when provided).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: string`}),` — Unique permission code (used when `,c.jsx(n.code,{children:`id`}),` is not supplied).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` when omitted).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<CmsDbCreatedOriginJson<CmsPermission>>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) with the matched permission snapshot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) on `,c.jsx(n.code,{children:`invalidId`}),`, `,c.jsx(n.code,{children:`invalidCode`}),`, or `,c.jsx(n.code,{children:`notFound`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsPermissionGet } from '@dxtmisha/cms-api'

const permission = await apiCmsPermissionGet({
  code: 'posts:publish'
})

if (permission.status === 'success') {
  console.log(permission.data.id, permission.data.name)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};