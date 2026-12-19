import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/apiCmsPermissionList - List Permission Records`}),`
`,c.jsx(n.h1,{id:`apicmspermissionlist`,children:c.jsx(n.code,{children:`apiCmsPermissionList`})}),`
`,c.jsxs(n.p,{children:[`Fetches a filtered, sorted, and paginated list of CMS permissions via `,c.jsx(n.code,{children:`CmsPermissionManager`}),` and `,c.jsx(n.code,{children:`executeCmsApiListCreatedOrigin()`}),`, wrapping the response in a standard `,c.jsx(n.code,{children:`CmsApiResponse`}),`. Supports filtering by `,c.jsx(n.code,{children:`createdOrigin`}),`, text search, system status, custom SQL ordering, and page/offset pagination without mutating caller options.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiCmsPermissionListOptions = {}`}),` — Optional filtering, search, sorting, and pagination parameters extending `,c.jsx(n.code,{children:`ExecuteCmsApiListOptions`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin?: string`}),` — Filter by created origin code (`,c.jsx(n.code,{children:`created_origin`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: string`}),` — Text search query across `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`name`}),`, and `,c.jsx(n.code,{children:`description`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus?: CmsSystemStatus`}),` — Filter by system status.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`page?: number`}),` — 1-based page number.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — Maximum number of records per page.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`offset?: number`}),` — Number of records to skip.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`orderBy?: SQL | readonly (SQL | undefined)[]`}),` — SQL `,c.jsx(n.code,{children:`ORDER BY`}),` expression or list of expressions.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` when omitted).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<CmsApiListResponse<CmsDbCreatedOriginJson<CmsPermission>>>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<CmsApiListResponse<CmsDbCreatedOriginJson<CmsPermission>>>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data: { items, meta } }`}),`) with matching permission records and pagination metadata.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) if querying or validation fails.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsPermissionList } from '@dxtmisha/cms-api'

const result = await apiCmsPermissionList({
  createdOrigin: 'system',
  search: 'posts',
  page: 1,
  limit: 20
})

if (result.status === 'success') {
  console.log(result.data.items, result.data.meta.total)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};