import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/executeCmsApiList - Paginated List API Flow`}),`
`,c.jsx(n.h1,{id:`executecmsapilist`,children:c.jsx(n.code,{children:`executeCmsApiList`})}),`
`,c.jsxs(n.p,{children:[`Executes a standard CMS entity list API flow inside `,c.jsx(n.code,{children:`executeCmsApi()`}),`. It instantiates the list manager via `,c.jsx(n.code,{children:`callback(databaseInstance)`}),`, applies `,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`, `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, and `,c.jsx(n.code,{children:`orderBy`}),`, recalculates `,c.jsx(n.code,{children:`offset`}),` via `,c.jsx(n.code,{children:`setPage()`}),` only when `,c.jsx(n.code,{children:`options.page !== undefined`}),` (preserving explicit `,c.jsx(n.code,{children:`offset`}),` otherwise), awaits an optional `,c.jsx(n.code,{children:`prepare(manager, options)`}),` hook, and returns `,c.jsx(n.code,{children:`manager.toJSONList()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TManager`}),` — Factory function returning a new entity list manager instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: TOptions = {} as TOptions`}),` — Optional filtering, search, sorting, and pagination parameters:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: string`}),` — Case-insensitive text search query.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus?: CmsSystemStatus`}),` — System status filter (`,c.jsx(n.code,{children:`'active'`}),`, `,c.jsx(n.code,{children:`'blocked'`}),`, or `,c.jsx(n.code,{children:`'deleted'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`page?: number`}),` — 1-based page number (overrides `,c.jsx(n.code,{children:`offset`}),` when defined).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — Maximum records per page.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`offset?: number`}),` — Number of records to skip.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`orderBy?: SQL | readonly (SQL | undefined)[]`}),` — Drizzle SQL `,c.jsx(n.code,{children:`ORDER BY`}),` expression(s).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prepare?: (manager: TManager, options: TOptions) => Promise<void> | void`}),` — Optional sync or async hook to apply entity-specific filters before serialization.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` inside the manager constructor when omitted).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TManager extends CmsDbListSystemStatusAbstract`}),` — List manager class supporting `,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`, `,c.jsx(n.code,{children:`page`}),`, `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, and `,c.jsx(n.code,{children:`orderBy`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TOptions extends ExecuteCmsApiListOptions = ExecuteCmsApiListOptions`}),` — Options interface extending `,c.jsx(n.code,{children:`ExecuteCmsApiListOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TResult = Awaited<ReturnType<TManager['toJSONList']>>`}),` — Paginated response payload `,c.jsx(n.code,{children:`{ items, meta }`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Discriminated union resolving to `,c.jsx(n.code,{children:`CmsApiSuccessResponse<TResult>`}),` (`,c.jsx(n.code,{children:`{ items, meta }`}),`) or `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsCreatedOriginManager, CmsSystemStatus, executeCmsApiList } from '@dxtmisha/cms-api'

const result = await executeCmsApiList(
  database => new CmsCreatedOriginManager(database),
  {
    search: 'admin',
    systemStatus: CmsSystemStatus.active,
    page: 1,
    limit: 20
  }
)

if (result.status === 'success') {
  console.log(result.data.items, result.data.meta.total)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};