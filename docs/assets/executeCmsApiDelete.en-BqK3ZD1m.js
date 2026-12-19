import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/executeCmsApiDelete - Entity Soft-Deletion API Flow`}),`
`,c.jsx(n.h1,{id:`executecmsapidelete`,children:c.jsx(n.code,{children:`executeCmsApiDelete`})}),`
`,c.jsxs(n.p,{children:[`Executes a standard CMS entity soft-deletion API flow inside `,c.jsx(n.code,{children:`executeCmsApi()`}),`. It instantiates the entity item via `,c.jsx(n.code,{children:`callback(databaseInstance)`}),`, loads the target record via `,c.jsx(n.code,{children:`item.load(options?.id)`}),`, marks it as deleted via `,c.jsx(n.code,{children:`.softDelete()`}),`, and persists the update via `,c.jsx(n.code,{children:`.update()`}),`. Missing records (`,c.jsx(n.code,{children:`notFound`}),`), invalid identifiers (`,c.jsx(n.code,{children:`invalidId`}),`), and persisted system-record protection (`,c.jsx(n.code,{children:`isSystem()`}),`) are enforced automatically by the domain item methods.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — Factory function returning a new entity item instance supporting soft deletion.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ExecuteCmsApiDeleteOptions`}),` — Record identifier options:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — Positive integer entity record identifier.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` inside the entity constructor when omitted).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TItem extends CmsDbSystemStatusAbstract`}),` — Entity item class supporting `,c.jsx(n.code,{children:`load()`}),`, `,c.jsx(n.code,{children:`softDelete()`}),`, and `,c.jsx(n.code,{children:`update()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<void>>`}),` — Discriminated union resolving to `,c.jsx(n.code,{children:`{ status: 'success', data: undefined }`}),` on success or `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),` on failure.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPermissionItem, executeCmsApiDelete } from '@dxtmisha/cms-api'

const result = await executeCmsApiDelete(
  database => new CmsPermissionItem(undefined, database),
  { id: 8 }
)

if (result.status === 'error') {
  console.error(result.code, result.message)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};