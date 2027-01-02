import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/executeCmsApiCreate - Entity Creation API Flow`}),`
`,c.jsx(t.h1,{id:`executecmsapicreate`,children:c.jsx(t.code,{children:`executeCmsApiCreate`})}),`
`,c.jsxs(t.p,{children:[`Executes a standard CMS entity creation API flow inside `,c.jsx(t.code,{children:`executeCmsApi()`}),`. It instantiates the entity item via the provided factory `,c.jsx(t.code,{children:`callback(databaseInstance)`}),`, applies `,c.jsx(t.code,{children:`options`}),` through `,c.jsx(t.code,{children:`setData()`}),`, persists the record via `,c.jsx(t.code,{children:`create()`}),`, and returns the serialized JSON snapshot produced by `,c.jsx(t.code,{children:`toJSON()`}),`. Validation errors, missing required fields, and database errors are automatically wrapped into `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — Factory function returning a new entity item instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: TOptions`}),` — Payload fields passed to `,c.jsx(t.code,{children:`item.setData()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` inside the entity constructor when omitted).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TItem extends CmsDbItemAbstract`}),` — Entity item class extending `,c.jsx(t.code,{children:`CmsDbItemAbstract`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TOptions extends object = object`}),` — Input payload type forwarded to `,c.jsx(t.code,{children:`setData()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TResult = CmsDbItemJson<TItem>`}),` — Serialized response record type returned by `,c.jsx(t.code,{children:`item.toJSON()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<TResult>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) with the newly created record snapshot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) if validation or persistence fails.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPermissionItem, executeCmsApiCreate } from '@dxtmisha/cms-api'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};