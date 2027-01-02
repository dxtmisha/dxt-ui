import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/apiCmsRoleCreate - Create Role Record`}),`
`,c.jsx(t.h1,{id:`apicmsrolecreate`,children:c.jsx(t.code,{children:`apiCmsRoleCreate`})}),`
`,c.jsxs(t.p,{children:[`Validates input data and creates a new CMS role record via `,c.jsx(t.code,{children:`CmsRoleItem`}),`, wrapping the result in a standard `,c.jsx(t.code,{children:`CmsApiResponse`}),` via `,c.jsx(t.code,{children:`executeCmsApiCreate()`}),`. Validation errors, duplicate `,c.jsx(t.code,{children:`code`}),` conflicts, and database failures are automatically converted into `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiCmsRoleCreateOptions`}),` — Payload fields for creating the role record:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — Unique role code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Display name or translation key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description?: string | null`}),` — Optional description.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus?: CmsSystemStatus`}),` — Optional system status (defaults to `,c.jsx(t.code,{children:`'active'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin?: string | null`}),` — Optional created origin code (`,c.jsx(t.code,{children:`created_origin`}),`) linking the record to its origin.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` when omitted).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<CmsRoleJson>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<CmsRoleJson>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) with the newly created role record snapshot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) if validation or persistence fails.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsRoleCreate } from '@dxtmisha/cms-api'

const result = await apiCmsRoleCreate({
  code: 'editor',
  name: 'Content Editor',
  description: 'Role with content management access',
  createdOrigin: 'admin'
})

if (result.status === 'success') {
  console.log(result.data.id, result.data.code)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};