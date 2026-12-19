import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/executeCmsApiGet - Entity Lookup API Flow`}),`
`,c.jsx(n.h1,{id:`executecmsapiget`,children:c.jsx(n.code,{children:`executeCmsApiGet`})}),`
`,c.jsxs(n.p,{children:[`Executes a standard CMS entity lookup API flow inside `,c.jsx(n.code,{children:`executeCmsApi()`}),`. It instantiates the entity item via `,c.jsx(n.code,{children:`callback(databaseInstance)`}),`, runs `,c.jsx(n.code,{children:`load(item, options)`}),` (which defaults to loading by `,c.jsx(n.code,{children:`options.id`}),` when defined), serializes the item via `,c.jsx(n.code,{children:`toJSON()`}),`, and throws `,c.jsx(n.code,{children:`errorGroup:notFound`}),` with `,c.jsx(n.code,{children:`details: options`}),` if no record exists.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — Factory function returning a new entity item instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: TOptions`}),` — Lookup parameters (`,c.jsx(n.code,{children:`id?: number`}),` and optional entity-specific fields).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup: string`}),` — `,c.jsx(n.code,{children:`ErrorCenter`}),` group name used for `,c.jsx(n.code,{children:`notFound`}),` errors.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`load?: (item: TItem, options: TOptions) => Promise<void> | void`}),` — Optional custom loader overriding the default `,c.jsx(n.code,{children:`id`}),`-only lookup (`,c.jsx(n.code,{children:`if (data?.id !== undefined) await item.load(data.id)`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to global `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` inside the entity constructor when omitted).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TItem extends CmsDbItemAbstract`}),` — Entity item class extending `,c.jsx(n.code,{children:`CmsDbItemAbstract`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TOptions extends ExecuteCmsApiGetOptions = ExecuteCmsApiGetOptions`}),` — Lookup options interface extending `,c.jsx(n.code,{children:`{ id?: number }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TResult = CmsDbItemJson<TItem>`}),` — Serialized response record type returned by `,c.jsx(n.code,{children:`item.toJSON()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Discriminated union resolving to `,c.jsx(n.code,{children:`CmsApiSuccessResponse<TResult>`}),` with the found record or `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`notFound`}),`, `,c.jsx(n.code,{children:`invalidId`}),`, etc.).`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsUserItem, executeCmsApiGet } from '@dxtmisha/cms-api'

const result = await executeCmsApiGet(
  database => new CmsUserItem(undefined, database),
  { id: 7 },
  'cms-user'
)

if (result.status === 'success') {
  console.log(result.data.email)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};