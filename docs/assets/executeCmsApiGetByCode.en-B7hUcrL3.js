import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/executeCmsApiGetByCode - Entity Lookup by ID or Code`}),`
`,c.jsx(n.h1,{id:`executecmsapigetbycode`,children:c.jsx(n.code,{children:`executeCmsApiGetByCode`})}),`
`,c.jsxs(n.p,{children:[`Specialized wrapper over `,c.jsx(n.code,{children:`executeCmsApiGet()`}),` for CMS entities supporting unique `,c.jsx(n.code,{children:`code`}),` lookup (`,c.jsx(n.code,{children:`loadByCode()`}),`). When `,c.jsx(n.code,{children:`options.id !== undefined`}),`, it loads the record by `,c.jsx(n.code,{children:`id`}),`; otherwise, when `,c.jsx(n.code,{children:`options.code !== undefined`}),`, it loads the record strictly by `,c.jsx(n.code,{children:`code`}),` via `,c.jsx(n.code,{children:`item.loadByCode(options.code, true)`}),` (throwing `,c.jsx(n.code,{children:`invalidCode`}),` if the code is blank or contains whitespace).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — Factory function returning a new entity item supporting `,c.jsx(n.code,{children:`loadByCode()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: TOptions`}),` — Lookup parameters:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: number`}),` — Entity record identifier (takes priority when provided).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: string`}),` — Unique entity code.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup: string`}),` — `,c.jsx(n.code,{children:`ErrorCenter`}),` group name used for `,c.jsx(n.code,{children:`notFound`}),` errors.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` inside the entity constructor when omitted).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TItem extends CmsDbItemAbstract & { loadByCode(code: string, isError?: boolean): Promise<unknown> }`}),` — Entity item class supporting `,c.jsx(n.code,{children:`loadByCode`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TOptions extends ExecuteCmsApiGetByCodeOptions = ExecuteCmsApiGetByCodeOptions`}),` — Lookup options interface extending `,c.jsx(n.code,{children:`{ id?: number; code?: string }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TResult = CmsDbItemJson<TItem>`}),` — Serialized response record type returned by `,c.jsx(n.code,{children:`item.toJSON()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Discriminated union resolving to the matched record snapshot or `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsRoleItem, executeCmsApiGetByCode } from '@dxtmisha/cms-api'

const byCode = await executeCmsApiGetByCode(
  database => new CmsRoleItem(undefined, database),
  { code: 'admin' },
  'cms-role'
)

if (byCode.status === 'success') {
  console.log(byCode.data.name, byCode.data.permissions)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};