import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/executeCmsApi - Unified API Handler Wrapper`}),`
`,c.jsx(n.h1,{id:`executecmsapi`,children:c.jsx(n.code,{children:`executeCmsApi`})}),`
`,c.jsxs(n.p,{children:[`Safely executes a synchronous function, async function, `,c.jsx(n.code,{children:`Promise`}),`, or direct value via `,c.jsx(n.code,{children:`executePromise()`}),` and wraps any resolved value in a standard success response `,c.jsx(n.code,{children:`{ status: 'success', data }`}),` (`,c.jsx(n.code,{children:`CmsApiSuccessResponse`}),`). When an error is thrown or rejected, adapts it through `,c.jsx(n.code,{children:`toApiErrorResponse()`}),` into `,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),` (`,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`) and logs non-`,c.jsx(n.code,{children:`ErrorCenterError`}),` exceptions once under the `,c.jsx(n.code,{children:`'api'`}),` error group via `,c.jsx(n.code,{children:`ErrorCenter.on()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (() => PromiseLike<T> | T) | PromiseLike<T> | T`}),` — Callback function, `,c.jsx(n.code,{children:`Promise`}),`, or direct value to resolve.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`T = unknown`}),` — Value or `,c.jsx(n.code,{children:`PromiseLike`}),` resolved type of the callback.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<Awaited<T>>>`}),` — Discriminated union resolving to:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<Awaited<T>>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) when execution succeeds.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) when an error is caught.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsRoleManager, executeCmsApi } from '@dxtmisha/cms-api'

const result = await executeCmsApi(async () => {
  const manager = new CmsRoleManager().setPage(1, 20)
  return await manager.toJSONList()
})

if (result.status === 'success') {
  console.log(result.data.items, result.data.meta)
} else {
  console.error(result.code, result.message)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};