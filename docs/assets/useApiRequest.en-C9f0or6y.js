import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Composables/useApiRequest - API Request Execution`}),`
`,c.jsx(n.h1,{id:`useapirequest`,children:c.jsx(n.code,{children:`useApiRequest`})}),`
`,c.jsxs(n.p,{children:[`Returns an object with a loading state and a `,c.jsx(n.code,{children:`send`}),` method for executing API requests. Accepts settings as a single `,c.jsx(n.code,{children:`UseApiRequestSetup`}),` object.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setup: UseApiRequestSetup`}),` — Configuration setup object:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: RefOrNormal<string | undefined>`}),` — Path to the API endpoint (can be reactive).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method?: ApiMethodItem`}),` — HTTP method to use for the request. Defaults to `,c.jsx(n.code,{children:`ApiMethodItem.post`}),`.`]}),`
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
`,c.jsx(n.h2,{id:`apioptions-object`,children:`ApiOptions Object`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiOptions`}),` — can accept a string with the `,c.jsx(n.code,{children:`method`}),` name (e.g., `,c.jsx(n.code,{children:`'GET'`}),`) or an object of type `,c.jsx(n.code,{children:`ApiFetch`}),`. Fields of the `,c.jsx(n.code,{children:`ApiFetch`}),` object:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: string`}),` — path to the endpoint script relative to the base URL (e.g., `,c.jsx(n.code,{children:`'users/list'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pathFull?: string`}),` — full URL of the request. If specified, ignores `,c.jsx(n.code,{children:`api`}),` and `,c.jsx(n.code,{children:`path`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`api?: boolean`}),` — whether to add the base URL before `,c.jsx(n.code,{children:`path`}),`. Default: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method?: ApiMethod`}),` — HTTP method (`,c.jsx(n.code,{children:`'GET'`}),`, `,c.jsx(n.code,{children:`'POST'`}),`, `,c.jsx(n.code,{children:`'PUT'`}),`, `,c.jsx(n.code,{children:`'DELETE'`}),`). Default: `,c.jsx(n.code,{children:`'GET'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: FormData | Record<string, any> | string`}),` — request body (for POST/PUT) or query parameters (for GET). Passed as JSON or `,c.jsx(n.code,{children:`FormData`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string> | null`}),` — additional request headers. `,c.jsx(n.code,{children:`null`}),` — disable all headers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — `,c.jsx(n.code,{children:`Content-Type`}),` value. Default: `,c.jsx(n.code,{children:`'application/json;charset=UTF-8'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`auth?: boolean`}),` — whether to add authentication headers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toData?: boolean`}),` — if `,c.jsx(n.code,{children:`true`}),`, automatically unwraps `,c.jsx(n.code,{children:`data`}),` from the `,c.jsx(n.code,{children:`{ data: ... }`}),` wrapper. Default: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hideError?: boolean`}),` — suppresses error output to `,c.jsx(n.code,{children:`console.error`}),` on failure. Default: `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`globalPreparation?: boolean`}),` — whether to run the global `,c.jsx(n.code,{children:`setPreparation`}),` hook before this request. Default: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`globalEnd?: boolean`}),` — whether to run the global `,c.jsx(n.code,{children:`setEnd`}),` hook after the response. Default: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`queryReturn?: (query: Response) => Promise<any>`}),` — response handler instead of standard JSON reading.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init?: RequestInit`}),` — additional options for native `,c.jsx(n.code,{children:`fetch()`}),` (CORS, cache mode, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller?: AbortController`}),` — controller for canceling the request.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useApiRequest } from '@dxtmisha/functional'
import { ApiMethodItem } from '@dxtmisha/functional-basic'

const { loading, send } = useApiRequest({
  path: '/api/submit',
  method: ApiMethodItem.post,
  action: (data) => console.log('Action complete:', data),
  transformation: (raw) => ({ ...raw, processed: true }),
  validateRequestContract: (req) => ({ success: true, ...req }),
  validateResponseContract: (res) => ({ success: true, ...res }),
  toData: true,
  options: { cache: false }
})

const handleSubmit = async () => {
  const result = await send({ name: 'User' })
  console.log('Final Result:', result)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};