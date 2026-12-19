import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/apiCmsRoleUpdate - Update Role Record`}),`
`,c.jsx(n.h1,{id:`apicmsroleupdate`,children:c.jsx(n.code,{children:`apiCmsRoleUpdate`})}),`
`,c.jsxs(n.p,{children:[`Updates an existing CMS role record by `,c.jsx(n.code,{children:`id`}),` via `,c.jsx(n.code,{children:`CmsRoleItem`}),` and `,c.jsx(n.code,{children:`executeCmsApiUpdate()`}),`, returning the updated snapshot in a standard `,c.jsx(n.code,{children:`CmsApiResponse`}),`. Enforces validation, duplicate `,c.jsx(n.code,{children:`code`}),` checks, and protection against modifying built-in system roles.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiCmsRoleUpdateOptions`}),` — Update payload containing the target identifier and modified fields:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — Unique identifier of the role record to update.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: string`}),` — Optional updated unique role code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string`}),` — Optional updated display name or translation key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description?: string | null`}),` — Optional updated description (`,c.jsx(n.code,{children:`null`}),` clears the description).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus?: CmsSystemStatus`}),` — Optional updated system status.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin?: string | null`}),` — Optional updated created origin code (`,c.jsx(n.code,{children:`null`}),` clears the origin).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` when omitted).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<CmsRoleJson>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<CmsRoleJson>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) with the updated role record snapshot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) on `,c.jsx(n.code,{children:`invalidId`}),`, `,c.jsx(n.code,{children:`notFound`}),`, system-record protection, or validation/database errors.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsRoleUpdate } from '@dxtmisha/cms-api'

const result = await apiCmsRoleUpdate({
  id: 8,
  name: 'Senior Editor',
  description: 'Updated role description'
})

if (result.status === 'success') {
  console.log(result.data.name)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};