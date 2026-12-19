import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/apiCmsRoleCreate - Create Role Record`}),`
`,c.jsx(n.h1,{id:`apicmsrolecreate`,children:c.jsx(n.code,{children:`apiCmsRoleCreate`})}),`
`,c.jsxs(n.p,{children:[`Validates input data and creates a new CMS role record via `,c.jsx(n.code,{children:`CmsRoleItem`}),`, wrapping the result in a standard `,c.jsx(n.code,{children:`CmsApiResponse`}),` via `,c.jsx(n.code,{children:`executeCmsApiCreate()`}),`. Validation errors, duplicate `,c.jsx(n.code,{children:`code`}),` conflicts, and database failures are automatically converted into `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiCmsRoleCreateOptions`}),` — Payload fields for creating the role record:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — Unique role code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Display name or translation key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description?: string | null`}),` — Optional description.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus?: CmsSystemStatus`}),` — Optional system status (defaults to `,c.jsx(n.code,{children:`'active'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin?: string | null`}),` — Optional created origin code (`,c.jsx(n.code,{children:`created_origin`}),`) linking the record to its origin.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` when omitted).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<CmsRoleJson>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<CmsRoleJson>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) with the newly created role record snapshot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) if validation or persistence fails.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsRoleCreate } from '@dxtmisha/cms-api'

const result = await apiCmsRoleCreate({
  code: 'editor',
  name: 'Content Editor',
  description: 'Role with content management access',
  createdOrigin: 'admin'
})

if (result.status === 'success') {
  console.log(result.data.id, result.data.code)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};