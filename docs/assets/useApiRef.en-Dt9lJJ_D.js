import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useApiRef - API Requests`}),`
`,c.jsx(t.h1,{id:`useapiref`,children:c.jsx(t.code,{children:`useApiRef`})}),`
`,c.jsx(t.p,{children:`A composable for working with API requests in Vue components. Returns reactive data, state flags, and load management methods.`}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy Initialization`}),`: Requests and dependency watchers are only initialized upon the first access to data (`,c.jsx(t.code,{children:`data`}),` or `,c.jsx(t.code,{children:`item`}),`). This allows declaring `,c.jsx(t.code,{children:`useApiRef`}),` without immediate network or CPU overhead.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Global Scope (Eternal)`}),`: If the `,c.jsx(t.code,{children:`unmounted`}),` parameter is set to `,c.jsx(t.code,{children:`false`}),`, reactivity is moved to `,c.jsx(t.code,{children:`EffectScopeGlobal`}),`. This ensures requests continue to update even after the component that created them is unmounted.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: RefOrNormal<string | undefined>`}),` — endpoint path (can be a reactive `,c.jsx(t.code,{children:`Ref`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ApiOptions`}),` — request options (`,c.jsx(t.code,{children:`ApiFetch`}),` object or method name string).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reactivity?: boolean`}),` — automatically re-run the request when `,c.jsx(t.code,{children:`path`}),`, `,c.jsx(t.code,{children:`options`}),`, or locale change. Default: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`conditions?: RefType<boolean>`}),` — reactive execution condition. If `,c.jsx(t.code,{children:`false`}),` — the request is not made and data is cleared.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformation?: (data: T, isResponseContractValid?: ApiDataValidation) => ApiData<R>`}),` — response transformation function applied before saving to `,c.jsx(t.code,{children:`data`}),`. Receives the contract validation result as the second argument.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validateResponseContract?: (data: T) => ApiDataValidation`}),` — function to validate the response data contract.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorContract?: ApiErrorStorageList`}),` — storage of response error contracts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unmounted?: boolean`}),` — if `,c.jsx(t.code,{children:`true`}),` (default), data is cleared and the watcher is stopped when the component unmounts. When `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`EffectScopeGlobal`}),` is used for background persistence.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiInstance?: ApiInstance`}),` — API instance to use for the request. Defaults to `,c.jsx(t.code,{children:`Api.getItem()`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Returns (`,c.jsx(t.code,{children:`UseApiRef<R>`}),`):`]})}),`
`,c.jsx(t.p,{children:`Reactive states:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: ComputedRef<ApiData<R> | undefined>`}),` — A reference to the loaded data (Computed). Initiates `,c.jsx(t.strong,{children:`lazy initialization`}),` (request and watcher) on the first access.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: Ref<ApiData<R> | undefined>`}),` — Direct reference to data (Ref). Also initiates lazy initialization upon access.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isResponseContractValid: ComputedRef<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if the response contract is valid (`,c.jsx(t.code,{children:`success`}),` status).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`responseValidationResult: ComputedRef<ApiDataValidation | undefined>`}),` — the full contract validation result object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorItem: ComputedRef<ApiErrorItem | undefined>`}),` — current error object if the request failed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`starting: ComputedRef<boolean>`}),` — Returns `,c.jsx(t.code,{children:`true`}),` if data has never been requested yet or is in the process of fetching the first portion of data (`,c.jsx(t.code,{children:`data`}),` is still `,c.jsx(t.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: Ref<boolean>`}),` — Returns `,c.jsx(t.code,{children:`true`}),` if any network request (initial or subsequent `,c.jsx(t.code,{children:`reset`}),`) is currently in progress.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reading: Ref<boolean>`}),` — A flag for an active data reading/processing process.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Methods:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isStarting(): boolean`}),` — A synchronous method that returns the current value of the `,c.jsx(t.code,{children:`starting`}),` flag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isLoading(): boolean`}),` — A synchronous method that returns the current value of the `,c.jsx(t.code,{children:`loading`}),` flag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isReading(): boolean`}),` — A synchronous method that returns the current value of the `,c.jsx(t.code,{children:`reading`}),` flag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): ApiData<R> | undefined`}),` — Method to get the current value of `,c.jsx(t.code,{children:`data`}),` without creating a reactive dependency.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Method for explicit request and watcher initialization. Triggered automatically on first access to `,c.jsx(t.code,{children:`data`}),` or `,c.jsx(t.code,{children:`item`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initSsr(): void`}),` — Method for server-side initialization. Uses `,c.jsx(t.code,{children:`onServerPrefetch`}),` to fetch data during SSR.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): Promise<void>`}),` — An asynchronous method to force re-run the request. Cancels the current active request (if any) and initiates a new one.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stop(): void`}),` — Stops watching reactive dependencies and resets `,c.jsx(t.code,{children:`data`}),` to `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abort(): void`}),` — Cancels the current HTTP request via the internal `,c.jsx(t.code,{children:`AbortController`}),`, while keeping already loaded data in `,c.jsx(t.code,{children:`data`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`lazy-initialization`,children:`Lazy Initialization`}),`
`,c.jsxs(t.p,{children:[`Requests and watching mechanisms `,c.jsx(t.strong,{children:`are not started`}),` immediately when `,c.jsx(t.code,{children:`useApiRef`}),` is called. They are activated only when accessing `,c.jsx(t.code,{children:`data`}),`, `,c.jsx(t.code,{children:`item`}),`, or calling `,c.jsx(t.code,{children:`init()`}),`. This optimizes the performance of setup scripts.`]}),`
`,c.jsx(t.h2,{id:`shared-reload-source`,children:`Shared Reload Source`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setApiRefGlobalWatchSource(source)`}),` registers an additional ref or computed once, before request initialization. In the browser, source changes reload `,c.jsx(t.code,{children:`useApiRef`}),`, including with `,c.jsx(t.code,{children:`reactivity: false`}),`.`]}),`
`,c.jsxs(t.p,{children:[`The source value is not an execution condition: `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`undefined`}),`, and other values do not block requests, cache recovery, or SSR. The request's local `,c.jsx(t.code,{children:`conditions`}),` and a non-empty `,c.jsx(t.code,{children:`path`}),` determine whether it can run.`]}),`
`,c.jsxs(t.p,{children:[`The old name `,c.jsx(t.code,{children:`setApiRefGlobalConditions`}),` remains available for compatibility and is marked `,c.jsx(t.code,{children:`@deprecated`}),`. Use `,c.jsx(t.code,{children:`setApiRefGlobalWatchSource`}),`.`]}),`
`,c.jsx(t.h2,{id:`ssr-server-side-rendering`,children:`SSR (Server-Side Rendering)`}),`
`,c.jsxs(t.p,{children:[`To ensure correct operation on the server side (SSR), the `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`initSsr()`})}),` method must be used.`]}),`
`,c.jsxs(t.h3,{id:`the-initssr-method`,children:[`The `,c.jsx(t.code,{children:`initSsr()`}),` Method`]}),`
`,c.jsxs(t.p,{children:[`When called in a component's `,c.jsx(t.code,{children:`setup()`}),`, it ensures that data is loaded on the server before page rendering and applied instantly on the client.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const { data, initSsr } = useApiRef('path/to/api')

// Call this for SSR support
initSsr()
`})}),`
`,c.jsxs(t.h3,{id:`automation-via-asyncref`,children:[`Automation via `,c.jsx(t.code,{children:`AsyncRef`})]}),`
`,c.jsxs(t.p,{children:[`To avoid calling `,c.jsx(t.code,{children:`initSsr()`}),` manually, you can use the asynchronous version — `,c.jsx(t.a,{href:`./useApiAsyncRef.en.mdx`,children:c.jsx(t.strong,{children:c.jsx(t.code,{children:`useApiAsyncRef`})})}),`. It automatically calls `,c.jsx(t.code,{children:`initSsr()`}),` upon creation.`]}),`
`,c.jsx(t.h2,{id:`apioptions-object`,children:`ApiOptions Object`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiOptions`}),` — can accept a string with the `,c.jsx(t.code,{children:`method`}),` name (e.g., `,c.jsx(t.code,{children:`'GET'`}),`) or an object of type `,c.jsx(t.code,{children:`ApiFetch`}),`. Fields of the `,c.jsx(t.code,{children:`ApiFetch`}),` object:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: string`}),` — path to the endpoint script relative to the base URL (e.g., `,c.jsx(t.code,{children:`'users/list'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pathFull?: string`}),` — full URL of the request. If specified, ignores `,c.jsx(t.code,{children:`api`}),` and `,c.jsx(t.code,{children:`path`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`api?: boolean`}),` — whether to add the base URL before `,c.jsx(t.code,{children:`path`}),`. Default: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method?: ApiMethod`}),` — HTTP method (`,c.jsx(t.code,{children:`'GET'`}),`, `,c.jsx(t.code,{children:`'POST'`}),`, `,c.jsx(t.code,{children:`'PUT'`}),`, `,c.jsx(t.code,{children:`'DELETE'`}),`). Default: `,c.jsx(t.code,{children:`'GET'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request?: FormData | Record<string, any> | string`}),` — request body (for POST/PUT) or query parameters (for GET). Passed as JSON or `,c.jsx(t.code,{children:`FormData`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string> | null`}),` — additional request headers. `,c.jsx(t.code,{children:`null`}),` — disable all headers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — `,c.jsx(t.code,{children:`Content-Type`}),` value. Default: `,c.jsx(t.code,{children:`'application/json;charset=UTF-8'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`auth?: boolean`}),` — whether to add authentication headers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toData?: boolean`}),` — if `,c.jsx(t.code,{children:`true`}),`, automatically unwraps `,c.jsx(t.code,{children:`data`}),` from the `,c.jsx(t.code,{children:`{ data: ... }`}),` wrapper. Default: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hideError?: boolean`}),` — suppresses error output to `,c.jsx(t.code,{children:`console.error`}),` on failure. Default: `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`globalPreparation?: boolean`}),` — whether to run the global `,c.jsx(t.code,{children:`setPreparation`}),` hook before this request. Default: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`globalEnd?: boolean`}),` — whether to run the global `,c.jsx(t.code,{children:`setEnd`}),` hook after the response. Default: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`queryReturn?: (query: Response) => Promise<any>`}),` — response handler instead of standard JSON reading.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init?: RequestInit`}),` — additional options for native `,c.jsx(t.code,{children:`fetch()`}),` (CORS, cache mode, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller?: AbortController`}),` — controller for canceling the request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`retry?: number`}),` — number of retries on failure.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computed, ref } from 'vue'
import { useApiRef, setApiRefGlobalWatchSource } from '@dxtmisha/functional'

const userId = ref('123')
const refreshVersion = ref(0)

// Changing the counter reloads all initialized requests
setApiRefGlobalWatchSource(refreshVersion)

const {
  data: user,
  starting,
  loading,
  reading,
  getItem,
  reset,
  stop,
  abort
} = useApiRef(
  computed(() => \`users/\${userId.value}\`),
  { method: 'GET' },
  true // Reactively re-run on userId change
)

// Check state without reactivity
console.log(getItem()) // undefined before first access to data

// Force reload
await reset()

// Cancel request (without clearing data)
abort()

// Stop watching (clears data)
stop()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};