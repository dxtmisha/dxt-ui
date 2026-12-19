import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/apiCmsCreatedOriginDelete - Delete Created Origin Record`}),`
`,c.jsx(n.h1,{id:`apicmscreatedorigindelete`,children:c.jsx(n.code,{children:`apiCmsCreatedOriginDelete`})}),`
`,c.jsxs(n.p,{children:[`Validates the record `,c.jsx(n.code,{children:`id`}),`, loads and deletes the matching CMS created origin via `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),`, and wraps the result in a standard `,c.jsx(n.code,{children:`CmsApiResponse`}),` using `,c.jsx(n.code,{children:`executeCmsApiDelete()`}),`. Protects built-in system records from deletion and converts missing-record or validation errors into `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiCmsCreatedOriginDeleteOptions`}),` — Options specifying the target record to delete:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — Unique created origin record identifier.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` when omitted).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<void>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<undefined>`}),` (`,c.jsx(n.code,{children:`{ status: 'success' }`}),`) when the record is deleted.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) if `,c.jsx(n.code,{children:`id`}),` is invalid, the record does not exist, deletion of a system record is forbidden, or a database error occurs.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsCreatedOriginDelete } from '@dxtmisha/cms-api'

const result = await apiCmsCreatedOriginDelete({
  id: 12
})

if (result.status === 'success') {
  console.log('Created origin deleted')
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};