import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Composables/useApiPut - PUT Request Execution`}),`
`,c.jsx(n.h1,{id:`useapiput`,children:c.jsx(n.code,{children:`useApiPut`})}),`
`,c.jsxs(n.p,{children:[`Returns an object with a loading state and a `,c.jsx(n.code,{children:`send`}),` method for executing API `,c.jsx(n.code,{children:`PUT`}),` requests. It is a convenient wrapper over `,c.jsx(n.code,{children:`useApiRequest`}),` that pre-fills the `,c.jsx(n.code,{children:`PUT`}),` method. Accepts settings as a single `,c.jsx(n.code,{children:`UseApiPutSetup`}),` object.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setup: UseApiPutSetup`}),` — Configuration setup object:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: RefOrNormal<string | undefined>`}),` — Path to the API endpoint (can be reactive).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`action?: (data: Return | undefined) => Promise<void> | void`}),` — Callback after receiving and processing response data, regardless of success.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actionSuccess?: (data: Return) => Promise<void> | void`}),` — Callback for a successful response, checked with `,c.jsx(n.code,{children:`isApiSuccess`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actionError?: (data: Return | undefined, error?: unknown) => Promise<void> | void`}),` — Callback for an error response or validation failure. Transport errors pass `,c.jsx(n.code,{children:`(undefined, error)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformation?: (data: T) => Return`}),` — Function to transform the response data before it is returned or passed to the `,c.jsx(n.code,{children:`action`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validateRequestContract?: (data: Request) => ApiDataValidation & Return`}),` — Request contract validation function.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validateResponseContract?: (data: T) => ApiDataValidation & Return`}),` — Response contract validation function.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorContract?: ApiErrorStorageList`}),` — storage of response error contracts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toData?: boolean`}),` — Whether to extract the `,c.jsx(n.code,{children:`data`}),` field from the response. Defaults to `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ApiOptions`}),` — Additional request options (`,c.jsx(n.code,{children:`ApiFetch`}),` object parameter).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiInstance?: ApiInstance`}),` — API instance to use for the request. Defaults to `,c.jsx(n.code,{children:`Api.getItem()`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
An object with the following properties:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: Ref<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` while at least one `,c.jsx(n.code,{children:`send`}),` call is active, including validation and awaited callbacks. Parallel calls are supported; it becomes `,c.jsx(n.code,{children:`false`}),` after all calls finish.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`send(request?: Request): Promise<Return | undefined>`}),` — Validates the request and response, applies transformation, and awaits `,c.jsx(n.code,{children:`action`}),` followed by the matching status callback when response data is returned. Request validation failures call only `,c.jsx(n.code,{children:`actionError`}),`; transport errors call `,c.jsx(n.code,{children:`actionError(undefined, error)`}),` and return `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useApiPut } from '@dxtmisha/functional'

const { loading, send } = useApiPut({
  path: '/api/update',
  action: (data) => console.log('Action complete:', data),
  transformation: (raw) => ({ ...raw, processed: true }),
  validateRequestContract: (req) => ({ success: true, ...req }),
  toData: true,
  options: { cache: false }
})

const handleSubmit = async () => {
  const result = await send({ id: 1, name: 'Updated User' })
  console.log('Final Result:', result)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};