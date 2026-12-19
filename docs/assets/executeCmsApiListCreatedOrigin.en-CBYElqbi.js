import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/executeCmsApiListCreatedOrigin - Paginated List with Origin Filter`}),`
`,c.jsx(n.h1,{id:`executecmsapilistcreatedorigin`,children:c.jsx(n.code,{children:`executeCmsApiListCreatedOrigin`})}),`
`,c.jsxs(n.p,{children:[`Specialized wrapper over `,c.jsx(n.code,{children:`executeCmsApiList()`}),` for CMS list managers supporting `,c.jsx(n.code,{children:`setCreatedOrigin()`}),` (such as `,c.jsx(n.code,{children:`CmsPermissionManager`}),`, `,c.jsx(n.code,{children:`CmsRoleManager`}),`, and `,c.jsx(n.code,{children:`CmsUserManager`}),`). It automatically passes `,c.jsx(n.code,{children:`options.createdOrigin`}),` to `,c.jsx(n.code,{children:`manager.setCreatedOrigin()`}),` before invoking any additional `,c.jsx(n.code,{children:`prepare(manager, options)`}),` hook.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TManager`}),` — Factory function returning a new entity list manager supporting `,c.jsx(n.code,{children:`setCreatedOrigin()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: TOptions = {} as TOptions`}),` — Optional list query parameters extending `,c.jsx(n.code,{children:`ExecuteCmsApiListOptions`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin?: string`}),` — Creation origin code filter (trimmed; blank or invalid values clear the filter).`]}),`
`,c.jsxs(n.li,{children:[`Plus standard `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, `,c.jsx(n.code,{children:`page`}),`, `,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`, and `,c.jsx(n.code,{children:`orderBy`}),` fields.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prepare?: (manager: TManager, options: TOptions) => Promise<void> | void`}),` — Optional sync or async hook executed after `,c.jsx(n.code,{children:`setCreatedOrigin()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` inside the manager constructor when omitted).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TManager extends CmsDbListSystemStatusAbstract & { setCreatedOrigin(createdOrigin?: string): TManager }`}),` — List manager supporting `,c.jsx(n.code,{children:`setCreatedOrigin()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TOptions extends ExecuteCmsApiListCreatedOriginOptions = ExecuteCmsApiListCreatedOriginOptions`}),` — List options interface extending `,c.jsx(n.code,{children:`ExecuteCmsApiListOptions`}),` with `,c.jsx(n.code,{children:`createdOrigin?: string`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TResult = Awaited<ReturnType<TManager['toJSONList']>>`}),` — Paginated response payload `,c.jsx(n.code,{children:`{ items, meta }`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Discriminated union resolving to `,c.jsx(n.code,{children:`CmsApiSuccessResponse<TResult>`}),` or `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPermissionManager, executeCmsApiListCreatedOrigin } from '@dxtmisha/cms-api'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};