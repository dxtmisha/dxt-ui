import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/executeCmsApiDelete - Entity Soft-Deletion API Flow`}),`
`,c.jsx(t.h1,{id:`executecmsapidelete`,children:c.jsx(t.code,{children:`executeCmsApiDelete`})}),`
`,c.jsxs(t.p,{children:[`Executes a standard CMS entity soft-deletion API flow inside `,c.jsx(t.code,{children:`executeCmsApi()`}),`. It instantiates the entity item via `,c.jsx(t.code,{children:`callback(databaseInstance)`}),`, loads the target record via `,c.jsx(t.code,{children:`item.load(options?.id)`}),`, marks it as deleted via `,c.jsx(t.code,{children:`.softDelete()`}),`, and persists the update via `,c.jsx(t.code,{children:`.update()`}),`. Missing records (`,c.jsx(t.code,{children:`notFound`}),`), invalid identifiers (`,c.jsx(t.code,{children:`invalidId`}),`), and persisted system-record protection (`,c.jsx(t.code,{children:`isSystem()`}),`) are enforced automatically by the domain item methods.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — Factory function returning a new entity item instance supporting soft deletion.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ExecuteCmsApiDeleteOptions`}),` — Record identifier options:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — Positive integer entity record identifier.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` inside the entity constructor when omitted).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TItem extends CmsDbSystemStatusAbstract`}),` — Entity item class supporting `,c.jsx(t.code,{children:`load()`}),`, `,c.jsx(t.code,{children:`softDelete()`}),`, and `,c.jsx(t.code,{children:`update()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<void>>`}),` — Discriminated union resolving to `,c.jsx(t.code,{children:`{ status: 'success', data: undefined }`}),` on success or `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),` on failure.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPermissionItem, executeCmsApiDelete } from '@dxtmisha/cms-api'

const result = await executeCmsApiDelete(
  database => new CmsPermissionItem(undefined, database),
  { id: 8 }
)

if (result.status === 'error') {
  console.error(result.code, result.message)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};