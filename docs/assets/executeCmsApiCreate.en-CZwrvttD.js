import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/executeCmsApiCreate - Entity Creation API Flow`}),`
`,c.jsx(n.h1,{id:`executecmsapicreate`,children:c.jsx(n.code,{children:`executeCmsApiCreate`})}),`
`,c.jsxs(n.p,{children:[`Executes a standard CMS entity creation API flow inside `,c.jsx(n.code,{children:`executeCmsApi()`}),`. It instantiates the entity item via the provided factory `,c.jsx(n.code,{children:`callback(databaseInstance)`}),`, applies `,c.jsx(n.code,{children:`options`}),` through `,c.jsx(n.code,{children:`setData()`}),`, persists the record via `,c.jsx(n.code,{children:`create()`}),`, and returns the serialized JSON snapshot produced by `,c.jsx(n.code,{children:`toJSON()`}),`. Validation errors, missing required fields, and database errors are automatically wrapped into `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — Factory function returning a new entity item instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: TOptions`}),` — Payload fields passed to `,c.jsx(n.code,{children:`item.setData()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` inside the entity constructor when omitted).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TItem extends CmsDbItemAbstract`}),` — Entity item class extending `,c.jsx(n.code,{children:`CmsDbItemAbstract`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TOptions extends object = object`}),` — Input payload type forwarded to `,c.jsx(n.code,{children:`setData()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TResult = CmsDbItemJson<TItem>`}),` — Serialized response record type returned by `,c.jsx(n.code,{children:`item.toJSON()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<TResult>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) with the newly created record snapshot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) if validation or persistence fails.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPermissionItem, executeCmsApiCreate } from '@dxtmisha/cms-api'

const result = await executeCmsApiCreate(
  database => new CmsPermissionItem(undefined, database),
  {
    code: 'posts:publish',
    name: 'Publish Posts',
    description: 'Allows publishing articles'
  }
)

if (result.status === 'success') {
  console.log(result.data.id, result.data.code)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};