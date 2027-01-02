import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useApiGet - GET Request Execution`}),`
`,c.jsx(t.h1,{id:`useapiget`,children:c.jsx(t.code,{children:`useApiGet`})}),`
`,c.jsxs(t.p,{children:[`Returns an object with a loading state and a `,c.jsx(t.code,{children:`send`}),` method for executing API `,c.jsx(t.code,{children:`GET`}),` requests. It is a convenient wrapper over `,c.jsx(t.code,{children:`useApiRequest`}),` that pre-fills the `,c.jsx(t.code,{children:`GET`}),` method. Accepts settings as a single `,c.jsx(t.code,{children:`UseApiGetSetup`}),` object.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setup: UseApiGetSetup`}),` — Configuration setup object:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: RefOrNormal<string | undefined>`}),` — Path to the API endpoint (can be reactive).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`action?: (data: Return | undefined) => Promise<void> | void`}),` — Callback after receiving and processing response data, regardless of success.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actionSuccess?: (data: Return) => Promise<void> | void`}),` — Callback for a successful response, checked with `,c.jsx(t.code,{children:`isApiSuccess`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actionError?: (data: Return | undefined, error?: unknown) => Promise<void> | void`}),` — Callback for an error response or validation failure. Transport errors pass `,c.jsx(t.code,{children:`(undefined, error)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformation?: (data: T) => Return`}),` — Function to transform the response data before it is returned or passed to the `,c.jsx(t.code,{children:`action`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validateRequestContract?: (data: Request) => ApiDataValidation & Return`}),` — Request contract validation function.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validateResponseContract?: (data: T) => ApiDataValidation & Return`}),` — Response contract validation function.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorContract?: ApiErrorStorageList`}),` — storage of response error contracts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toData?: boolean`}),` — Whether to extract the `,c.jsx(t.code,{children:`data`}),` field from the response. Defaults to `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ApiOptions`}),` — Additional request options (`,c.jsx(t.code,{children:`ApiFetch`}),` object parameter).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiInstance?: ApiInstance`}),` — API instance to use for the request. Defaults to `,c.jsx(t.code,{children:`Api.getItem()`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
An object with the following properties:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: Ref<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` while at least one `,c.jsx(t.code,{children:`send`}),` call is active, including validation and awaited callbacks. Parallel calls are supported; it becomes `,c.jsx(t.code,{children:`false`}),` after all calls finish.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`send(request?: Request): Promise<Return | undefined>`}),` — Validates the request and response, applies transformation, and awaits `,c.jsx(t.code,{children:`action`}),` followed by the matching status callback when response data is returned. Request validation failures call only `,c.jsx(t.code,{children:`actionError`}),`; transport errors call `,c.jsx(t.code,{children:`actionError(undefined, error)`}),` and return `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useApiGet } from '@dxtmisha/functional'

const { loading, send } = useApiGet({
  path: '/api/data',
  action: (data) => console.log('Action complete:', data),
  transformation: (raw) => ({ ...raw, processed: true }),
  validateResponseContract: (res) => ({ success: true, ...res }),
  toData: true,
  options: { cache: 60 } // seconds
})

const fetchData = async () => {
  const result = await send({ id: 1 })
  console.log('Final Result:', result)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};