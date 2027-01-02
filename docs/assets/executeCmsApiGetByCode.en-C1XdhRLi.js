import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/executeCmsApiGetByCode - Entity Lookup by ID or Code`}),`
`,c.jsx(t.h1,{id:`executecmsapigetbycode`,children:c.jsx(t.code,{children:`executeCmsApiGetByCode`})}),`
`,c.jsxs(t.p,{children:[`Specialized wrapper over `,c.jsx(t.code,{children:`executeCmsApiGet()`}),` for CMS entities supporting unique `,c.jsx(t.code,{children:`code`}),` lookup (`,c.jsx(t.code,{children:`loadByCode()`}),`). When `,c.jsx(t.code,{children:`options.id !== undefined`}),`, it loads the record by `,c.jsx(t.code,{children:`id`}),`; otherwise, when `,c.jsx(t.code,{children:`options.code !== undefined`}),`, it loads the record strictly by `,c.jsx(t.code,{children:`code`}),` via `,c.jsx(t.code,{children:`item.loadByCode(options.code, true)`}),` (throwing `,c.jsx(t.code,{children:`invalidCode`}),` if the code is blank or contains whitespace).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — Factory function returning a new entity item supporting `,c.jsx(t.code,{children:`loadByCode()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: TOptions`}),` — Lookup parameters:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: number`}),` — Entity record identifier (takes priority when provided).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string`}),` — Unique entity code.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup: string`}),` — `,c.jsx(t.code,{children:`ErrorCenter`}),` group name used for `,c.jsx(t.code,{children:`notFound`}),` errors.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` inside the entity constructor when omitted).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TItem extends CmsDbItemAbstract & { loadByCode(code: string, isError?: boolean): Promise<unknown> }`}),` — Entity item class supporting `,c.jsx(t.code,{children:`loadByCode`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TOptions extends ExecuteCmsApiGetByCodeOptions = ExecuteCmsApiGetByCodeOptions`}),` — Lookup options interface extending `,c.jsx(t.code,{children:`{ id?: number; code?: string }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TResult = CmsDbItemJson<TItem>`}),` — Serialized response record type returned by `,c.jsx(t.code,{children:`item.toJSON()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Discriminated union resolving to the matched record snapshot or `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsRoleItem, executeCmsApiGetByCode } from '@dxtmisha/cms-api'

const byCode = await executeCmsApiGetByCode(
  database => new CmsRoleItem(undefined, database),
  { code: 'admin' },
  'cms-role'
)

if (byCode.status === 'success') {
  console.log(byCode.data.name, byCode.data.permissions)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};