import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/apiCmsCreatedOriginDelete - Delete Created Origin Record`}),`
`,c.jsx(t.h1,{id:`apicmscreatedorigindelete`,children:c.jsx(t.code,{children:`apiCmsCreatedOriginDelete`})}),`
`,c.jsxs(t.p,{children:[`Validates the record `,c.jsx(t.code,{children:`id`}),`, loads and deletes the matching CMS created origin via `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),`, and wraps the result in a standard `,c.jsx(t.code,{children:`CmsApiResponse`}),` using `,c.jsx(t.code,{children:`executeCmsApiDelete()`}),`. Protects built-in system records from deletion and converts missing-record or validation errors into `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiCmsCreatedOriginDeleteOptions`}),` — Options specifying the target record to delete:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — Unique created origin record identifier.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` when omitted).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<void>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<undefined>`}),` (`,c.jsx(t.code,{children:`{ status: 'success' }`}),`) when the record is deleted.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) if `,c.jsx(t.code,{children:`id`}),` is invalid, the record does not exist, deletion of a system record is forbidden, or a database error occurs.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsCreatedOriginDelete } from '@dxtmisha/cms-api'

const result = await apiCmsCreatedOriginDelete({
  id: 12
})

if (result.status === 'success') {
  console.log('Created origin deleted')
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};