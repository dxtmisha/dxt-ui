import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/executeCmsApiGet - Entity Lookup API Flow`}),`
`,c.jsx(t.h1,{id:`executecmsapiget`,children:c.jsx(t.code,{children:`executeCmsApiGet`})}),`
`,c.jsxs(t.p,{children:[`Executes a standard CMS entity lookup API flow inside `,c.jsx(t.code,{children:`executeCmsApi()`}),`. It instantiates the entity item via `,c.jsx(t.code,{children:`callback(databaseInstance)`}),`, runs `,c.jsx(t.code,{children:`load(item, options)`}),` (which defaults to loading by `,c.jsx(t.code,{children:`options.id`}),` when defined), serializes the item via `,c.jsx(t.code,{children:`toJSON()`}),`, and throws `,c.jsx(t.code,{children:`errorGroup:notFound`}),` with `,c.jsx(t.code,{children:`details: options`}),` if no record exists.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — Factory function returning a new entity item instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: TOptions`}),` — Lookup parameters (`,c.jsx(t.code,{children:`id?: number`}),` and optional entity-specific fields).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup: string`}),` — `,c.jsx(t.code,{children:`ErrorCenter`}),` group name used for `,c.jsx(t.code,{children:`notFound`}),` errors.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`load?: (item: TItem, options: TOptions) => Promise<void> | void`}),` — Optional custom loader overriding the default `,c.jsx(t.code,{children:`id`}),`-only lookup (`,c.jsx(t.code,{children:`if (data?.id !== undefined) await item.load(data.id)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` inside the entity constructor when omitted).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TItem extends CmsDbItemAbstract`}),` — Entity item class extending `,c.jsx(t.code,{children:`CmsDbItemAbstract`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TOptions extends ExecuteCmsApiGetOptions = ExecuteCmsApiGetOptions`}),` — Lookup options interface extending `,c.jsx(t.code,{children:`{ id?: number }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TResult = CmsDbItemJson<TItem>`}),` — Serialized response record type returned by `,c.jsx(t.code,{children:`item.toJSON()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Discriminated union resolving to `,c.jsx(t.code,{children:`CmsApiSuccessResponse<TResult>`}),` with the found record or `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`notFound`}),`, `,c.jsx(t.code,{children:`invalidId`}),`, etc.).`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsUserItem, executeCmsApiGet } from '@dxtmisha/cms-api'

const result = await executeCmsApiGet(
  database => new CmsUserItem(undefined, database),
  { id: 7 },
  'cms-user'
)

if (result.status === 'success') {
  console.log(result.data.email)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};