import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/executeCmsApiList - Paginated List API Flow`}),`
`,c.jsx(t.h1,{id:`executecmsapilist`,children:c.jsx(t.code,{children:`executeCmsApiList`})}),`
`,c.jsxs(t.p,{children:[`Executes a standard CMS entity list API flow inside `,c.jsx(t.code,{children:`executeCmsApi()`}),`. It instantiates the list manager via `,c.jsx(t.code,{children:`callback(databaseInstance)`}),`, applies `,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`, `,c.jsx(t.code,{children:`search`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, and `,c.jsx(t.code,{children:`orderBy`}),`, recalculates `,c.jsx(t.code,{children:`offset`}),` via `,c.jsx(t.code,{children:`setPage()`}),` only when `,c.jsx(t.code,{children:`options.page !== undefined`}),` (preserving explicit `,c.jsx(t.code,{children:`offset`}),` otherwise), awaits an optional `,c.jsx(t.code,{children:`prepare(manager, options)`}),` hook, and returns `,c.jsx(t.code,{children:`manager.toJSONList()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TManager`}),` — Factory function returning a new entity list manager instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: TOptions = {} as TOptions`}),` — Optional filtering, search, sorting, and pagination parameters:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search?: string`}),` — Case-insensitive text search query.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus?: CmsSystemStatus`}),` — System status filter (`,c.jsx(t.code,{children:`'active'`}),`, `,c.jsx(t.code,{children:`'blocked'`}),`, or `,c.jsx(t.code,{children:`'deleted'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`page?: number`}),` — 1-based page number (overrides `,c.jsx(t.code,{children:`offset`}),` when defined).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — Maximum records per page.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`offset?: number`}),` — Number of records to skip.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`orderBy?: SQL | readonly (SQL | undefined)[]`}),` — Drizzle SQL `,c.jsx(t.code,{children:`ORDER BY`}),` expression(s).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prepare?: (manager: TManager, options: TOptions) => Promise<void> | void`}),` — Optional sync or async hook to apply entity-specific filters before serialization.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` inside the manager constructor when omitted).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TManager extends CmsDbListSystemStatusAbstract`}),` — List manager class supporting `,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`, `,c.jsx(t.code,{children:`page`}),`, `,c.jsx(t.code,{children:`search`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, and `,c.jsx(t.code,{children:`orderBy`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TOptions extends ExecuteCmsApiListOptions = ExecuteCmsApiListOptions`}),` — Options interface extending `,c.jsx(t.code,{children:`ExecuteCmsApiListOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TResult = Awaited<ReturnType<TManager['toJSONList']>>`}),` — Paginated response payload `,c.jsx(t.code,{children:`{ items, meta }`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Discriminated union resolving to `,c.jsx(t.code,{children:`CmsApiSuccessResponse<TResult>`}),` (`,c.jsx(t.code,{children:`{ items, meta }`}),`) or `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsCreatedOriginManager, CmsSystemStatus, executeCmsApiList } from '@dxtmisha/cms-api'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};