import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/executeCmsApiUpdate - Entity Update API Flow`}),`
`,c.jsx(n.h1,{id:`executecmsapiupdate`,children:c.jsx(n.code,{children:`executeCmsApiUpdate`})}),`
`,c.jsxs(n.p,{children:[`Executes a standard CMS entity update API flow inside `,c.jsx(n.code,{children:`executeCmsApi()`}),`. It instantiates the entity item via `,c.jsx(n.code,{children:`callback(databaseInstance)`}),`, loads the target record by `,c.jsx(n.code,{children:`options.id`}),` via `,c.jsx(n.code,{children:`item.load()`}),`, applies validated partial updates via `,c.jsx(n.code,{children:`.setData(options).update()`}),`, and returns the updated JSON snapshot from `,c.jsx(n.code,{children:`toJSON()`}),`. Invalid IDs (`,c.jsx(n.code,{children:`invalidId`}),`), missing records (`,c.jsx(n.code,{children:`notFound`}),`), persisted system-record locks (`,c.jsx(n.code,{children:`isSystem()`}),`), and column validation errors are automatically converted into `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — Factory function returning a new entity item instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: TOptions`}),` — Update payload including the target record identifier:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — Positive integer entity record identifier.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` inside the entity constructor when omitted).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TItem extends CmsDbItemAbstract`}),` — Entity item class extending `,c.jsx(n.code,{children:`CmsDbItemAbstract`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TOptions extends ExecuteCmsApiUpdateOptions = ExecuteCmsApiUpdateOptions`}),` — Update options interface requiring `,c.jsx(n.code,{children:`{ id: number }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TResult = CmsDbItemJson<TItem>`}),` — Serialized response record type returned by `,c.jsx(n.code,{children:`item.toJSON()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Discriminated union resolving to `,c.jsx(n.code,{children:`CmsApiSuccessResponse<TResult>`}),` with the updated record or `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),` on failure.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPermissionItem, executeCmsApiUpdate } from '@dxtmisha/cms-api'

const result = await executeCmsApiUpdate(
  database => new CmsPermissionItem(undefined, database),
  {
    id: 5,
    name: 'Updated Name'
  }
)

if (result.status === 'success') {
  console.log(result.data.name)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};