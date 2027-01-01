import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/executeCmsApiListCreatedOrigin - Paginated List with Origin Filter`}),`
`,c.jsx(t.h1,{id:`executecmsapilistcreatedorigin`,children:c.jsx(t.code,{children:`executeCmsApiListCreatedOrigin`})}),`
`,c.jsxs(t.p,{children:[`Specialized wrapper over `,c.jsx(t.code,{children:`executeCmsApiList()`}),` for CMS list managers supporting `,c.jsx(t.code,{children:`setCreatedOrigin()`}),` (such as `,c.jsx(t.code,{children:`CmsPermissionManager`}),`, `,c.jsx(t.code,{children:`CmsRoleManager`}),`, and `,c.jsx(t.code,{children:`CmsUserManager`}),`). It automatically passes `,c.jsx(t.code,{children:`options.createdOrigin`}),` to `,c.jsx(t.code,{children:`manager.setCreatedOrigin()`}),` before invoking any additional `,c.jsx(t.code,{children:`prepare(manager, options)`}),` hook.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TManager`}),` — Factory function returning a new entity list manager supporting `,c.jsx(t.code,{children:`setCreatedOrigin()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: TOptions = {} as TOptions`}),` — Optional list query parameters extending `,c.jsx(t.code,{children:`ExecuteCmsApiListOptions`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin?: string`}),` — Creation origin code filter (trimmed; blank or invalid values clear the filter).`]}),`
`,c.jsxs(t.li,{children:[`Plus standard `,c.jsx(t.code,{children:`search`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, `,c.jsx(t.code,{children:`page`}),`, `,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`, and `,c.jsx(t.code,{children:`orderBy`}),` fields.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prepare?: (manager: TManager, options: TOptions) => Promise<void> | void`}),` — Optional sync or async hook executed after `,c.jsx(t.code,{children:`setCreatedOrigin()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` inside the manager constructor when omitted).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TManager extends CmsDbListSystemStatusAbstract & { setCreatedOrigin(createdOrigin?: string): TManager }`}),` — List manager supporting `,c.jsx(t.code,{children:`setCreatedOrigin()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TOptions extends ExecuteCmsApiListCreatedOriginOptions = ExecuteCmsApiListCreatedOriginOptions`}),` — List options interface extending `,c.jsx(t.code,{children:`ExecuteCmsApiListOptions`}),` with `,c.jsx(t.code,{children:`createdOrigin?: string`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TResult = Awaited<ReturnType<TManager['toJSONList']>>`}),` — Paginated response payload `,c.jsx(t.code,{children:`{ items, meta }`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Discriminated union resolving to `,c.jsx(t.code,{children:`CmsApiSuccessResponse<TResult>`}),` or `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPermissionManager, executeCmsApiListCreatedOrigin } from '@dxtmisha/cms-api'

const result = await executeCmsApiListCreatedOrigin(
  database => new CmsPermissionManager(database),
  {
    createdOrigin: 'system',
    page: 1,
    limit: 20
  }
)

if (result.status === 'success') {
  console.log(result.data.items)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};