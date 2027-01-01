import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/executeCmsApi - Unified API Handler Wrapper`}),`
`,c.jsx(t.h1,{id:`executecmsapi`,children:c.jsx(t.code,{children:`executeCmsApi`})}),`
`,c.jsxs(t.p,{children:[`Safely executes a synchronous function, async function, `,c.jsx(t.code,{children:`Promise`}),`, or direct value via `,c.jsx(t.code,{children:`executePromise()`}),` and wraps any resolved value in a standard success response `,c.jsx(t.code,{children:`{ status: 'success', data }`}),` (`,c.jsx(t.code,{children:`CmsApiSuccessResponse`}),`). When an error is thrown or rejected, adapts it through `,c.jsx(t.code,{children:`toApiErrorResponse()`}),` into `,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),` (`,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`) and logs non-`,c.jsx(t.code,{children:`ErrorCenterError`}),` exceptions once under the `,c.jsx(t.code,{children:`'api'`}),` error group via `,c.jsx(t.code,{children:`ErrorCenter.on()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (() => PromiseLike<T> | T) | PromiseLike<T> | T`}),` — Callback function, `,c.jsx(t.code,{children:`Promise`}),`, or direct value to resolve.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`T = unknown`}),` — Value or `,c.jsx(t.code,{children:`PromiseLike`}),` resolved type of the callback.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<Awaited<T>>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<Awaited<T>>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) when execution succeeds.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) when an error is caught.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsRoleManager, executeCmsApi } from '@dxtmisha/cms-api'

const result = await executeCmsApi(async () => {
  const manager = new CmsRoleManager().setPage(1, 20)
  return await manager.toJSONList()
})

if (result.status === 'success') {
  console.log(result.data.items, result.data.meta)
} else {
  console.error(result.code, result.message)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};