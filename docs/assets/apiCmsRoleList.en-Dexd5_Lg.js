import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/apiCmsRoleList - List Role Records`}),`
`,c.jsx(t.h1,{id:`apicmsrolelist`,children:c.jsx(t.code,{children:`apiCmsRoleList`})}),`
`,c.jsxs(t.p,{children:[`Fetches a filtered, sorted, and paginated list of CMS roles via `,c.jsx(t.code,{children:`CmsRoleManager`}),` and `,c.jsx(t.code,{children:`executeCmsApiListCreatedOrigin()`}),`, wrapping the response in a standard `,c.jsx(t.code,{children:`CmsApiResponse`}),`. Supports filtering by `,c.jsx(t.code,{children:`createdOrigin`}),`, text search, system status, custom SQL ordering, and page/offset pagination without mutating caller options.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiCmsRoleListOptions = {}`}),` — Optional filtering, search, sorting, and pagination parameters extending `,c.jsx(t.code,{children:`ExecuteCmsApiListOptions`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin?: string`}),` — Filter by created origin code (`,c.jsx(t.code,{children:`created_origin`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search?: string`}),` — Text search query across `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`name`}),`, and `,c.jsx(t.code,{children:`description`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus?: CmsSystemStatus`}),` — Filter by system status.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`page?: number`}),` — 1-based page number.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — Maximum number of records per page.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`offset?: number`}),` — Number of records to skip.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`orderBy?: SQL | readonly (SQL | undefined)[]`}),` — SQL `,c.jsx(t.code,{children:`ORDER BY`}),` expression or list of expressions.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` when omitted).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<CmsApiListResponse<CmsRoleJson>>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<CmsApiListResponse<CmsRoleJson>>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data: { items, meta } }`}),`) with matching role records and pagination metadata.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) if querying or validation fails.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsRoleList } from '@dxtmisha/cms-api'

const result = await apiCmsRoleList({
  createdOrigin: 'system',
  search: 'admin',
  page: 1,
  limit: 20
})

if (result.status === 'success') {
  console.log(result.data.items, result.data.meta.total)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};