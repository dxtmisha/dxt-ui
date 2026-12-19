import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";function i(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components},{Meta:r}=n;return r||function(e,t){throw Error("Expected component `Meta` to be defined: you likely forgot to import, pass, or provide it.")}(`Meta`,!0),o.jsxs(o.Fragment,{children:[o.jsx(r,{title:`@dxtmisha/en/functional/Composables/useApiRef - API Requests`}),`
`,o.jsx(n.h1,{id:`useapiref`,children:o.jsx(n.code,{children:`useApiRef`})}),`
`,o.jsx(n.p,{children:`A composable for working with API requests in Vue components. Returns reactive data, state flags, and load management methods.`}),`
`,o.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,o.jsxs(n.ul,{children:[`
`,o.jsxs(n.li,{children:[o.jsx(n.strong,{children:`Lazy Initialization`}),`: Requests and dependency watchers are only initialized upon the first access to data (`,o.jsx(n.code,{children:`data`}),` or `,o.jsx(n.code,{children:`item`}),`). This allows declaring `,o.jsx(n.code,{children:`useApiRef`}),` without immediate network or CPU overhead.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.strong,{children:`Global Scope (Eternal)`}),`: If the `,o.jsx(n.code,{children:`unmounted`}),` parameter is set to `,o.jsx(n.code,{children:`false`}),`, reactivity is moved to `,o.jsx(n.code,{children:`EffectScopeGlobal`}),`. This ensures requests continue to update even after the component that created them is unmounted.`]}),`
`]}),`
`,o.jsx(n.p,{children:o.jsx(n.strong,{children:`Parameters:`})}),`
`,o.jsxs(n.ul,{children:[`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`path?: RefOrNormal<string | undefined>`}),` — endpoint path (can be a reactive `,o.jsx(n.code,{children:`Ref`}),`).`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`options?: ApiOptions`}),` — request options (`,o.jsx(n.code,{children:`ApiFetch`}),` object or method name string).`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`reactivity?: boolean`}),` — automatically re-run the request when `,o.jsx(n.code,{children:`path`}),`, `,o.jsx(n.code,{children:`options`}),`, or locale change. Default: `,o.jsx(n.code,{children:`true`}),`.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`conditions?: RefType<boolean>`}),` — reactive execution condition. If `,o.jsx(n.code,{children:`false`}),` — the request is not made and data is cleared.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`transformation?: (data: T, isResponseContractValid?: ApiDataValidation) => ApiData<R>`}),` — response transformation function applied before saving to `,o.jsx(n.code,{children:`data`}),`. Receives the contract validation result as the second argument.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`validateResponseContract?: (data: T) => ApiDataValidation`}),` — function to validate the response data contract.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`errorContract?: ApiErrorStorageList`}),` — storage of response error contracts.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`unmounted?: boolean`}),` — if `,o.jsx(n.code,{children:`true`}),` (default), data is cleared and the watcher is stopped when the component unmounts. When `,o.jsx(n.code,{children:`false`}),`, `,o.jsx(n.code,{children:`EffectScopeGlobal`}),` is used for background persistence.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`apiInstance?: ApiInstance`}),` — API instance to use for the request. Defaults to `,o.jsx(n.code,{children:`Api.getItem()`}),`.`]}),`
`]}),`
`,o.jsx(n.p,{children:o.jsxs(n.strong,{children:[`Returns (`,o.jsx(n.code,{children:`UseApiRef<R>`}),`):`]})}),`
`,o.jsx(n.p,{children:`Reactive states:`}),`
`,o.jsxs(n.ul,{children:[`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`data: ComputedRef<ApiData<R> | undefined>`}),` — A reference to the loaded data (Computed). Initiates `,o.jsx(n.strong,{children:`lazy initialization`}),` (request and watcher) on the first access.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`item: Ref<ApiData<R> | undefined>`}),` — Direct reference to data (Ref). Also initiates lazy initialization upon access.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`isResponseContractValid: ComputedRef<boolean>`}),` — `,o.jsx(n.code,{children:`true`}),` if the response contract is valid (`,o.jsx(n.code,{children:`success`}),` status).`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`responseValidationResult: ComputedRef<ApiDataValidation | undefined>`}),` — the full contract validation result object.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`errorItem: ComputedRef<ApiErrorItem | undefined>`}),` — current error object if the request failed.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`starting: ComputedRef<boolean>`}),` — Returns `,o.jsx(n.code,{children:`true`}),` if data has never been requested yet or is in the process of fetching the first portion of data (`,o.jsx(n.code,{children:`data`}),` is still `,o.jsx(n.code,{children:`undefined`}),`).`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`loading: Ref<boolean>`}),` — Returns `,o.jsx(n.code,{children:`true`}),` if any network request (initial or subsequent `,o.jsx(n.code,{children:`reset`}),`) is currently in progress.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`reading: Ref<boolean>`}),` — A flag for an active data reading/processing process.`]}),`
`]}),`
`,o.jsx(n.p,{children:`Methods:`}),`
`,o.jsxs(n.ul,{children:[`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`isStarting(): boolean`}),` — A synchronous method that returns the current value of the `,o.jsx(n.code,{children:`starting`}),` flag.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`isLoading(): boolean`}),` — A synchronous method that returns the current value of the `,o.jsx(n.code,{children:`loading`}),` flag.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`isReading(): boolean`}),` — A synchronous method that returns the current value of the `,o.jsx(n.code,{children:`reading`}),` flag.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`getItem(): ApiData<R> | undefined`}),` — Method to get the current value of `,o.jsx(n.code,{children:`data`}),` without creating a reactive dependency.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`init(): void`}),` — Method for explicit request and watcher initialization. Triggered automatically on first access to `,o.jsx(n.code,{children:`data`}),` or `,o.jsx(n.code,{children:`item`}),`.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`initSsr(): void`}),` — Method for server-side initialization. Uses `,o.jsx(n.code,{children:`onServerPrefetch`}),` to fetch data during SSR.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`reset(): Promise<void>`}),` — An asynchronous method to force re-run the request. Cancels the current active request (if any) and initiates a new one.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`stop(): void`}),` — Stops watching reactive dependencies and resets `,o.jsx(n.code,{children:`data`}),` to `,o.jsx(n.code,{children:`undefined`}),`.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`abort(): void`}),` — Cancels the current HTTP request via the internal `,o.jsx(n.code,{children:`AbortController`}),`, while keeping already loaded data in `,o.jsx(n.code,{children:`data`}),`.`]}),`
`]}),`
`,o.jsx(n.h2,{id:`lazy-initialization`,children:`Lazy Initialization`}),`
`,o.jsxs(n.p,{children:[`Requests and watching mechanisms `,o.jsx(n.strong,{children:`are not started`}),` immediately when `,o.jsx(n.code,{children:`useApiRef`}),` is called. They are activated only when accessing `,o.jsx(n.code,{children:`data`}),`, `,o.jsx(n.code,{children:`item`}),`, or calling `,o.jsx(n.code,{children:`init()`}),`. This optimizes the performance of setup scripts.`]}),`
`,o.jsx(n.h2,{id:`shared-reload-source`,children:`Shared Reload Source`}),`
`,o.jsxs(n.p,{children:[o.jsx(n.code,{children:`setApiRefGlobalWatchSource(source)`}),` registers an additional ref or computed once, before request initialization. In the browser, source changes reload `,o.jsx(n.code,{children:`useApiRef`}),`, including with `,o.jsx(n.code,{children:`reactivity: false`}),`.`]}),`
`,o.jsxs(n.p,{children:[`The source value is not an execution condition: `,o.jsx(n.code,{children:`false`}),`, `,o.jsx(n.code,{children:`0`}),`, `,o.jsx(n.code,{children:`undefined`}),`, and other values do not block requests, cache recovery, or SSR. The request's local `,o.jsx(n.code,{children:`conditions`}),` and a non-empty `,o.jsx(n.code,{children:`path`}),` determine whether it can run.`]}),`
`,o.jsxs(n.p,{children:[`The old name `,o.jsx(n.code,{children:`setApiRefGlobalConditions`}),` remains available for compatibility and is marked `,o.jsx(n.code,{children:`@deprecated`}),`. Use `,o.jsx(n.code,{children:`setApiRefGlobalWatchSource`}),`.`]}),`
`,o.jsx(n.h2,{id:`ssr-server-side-rendering`,children:`SSR (Server-Side Rendering)`}),`
`,o.jsxs(n.p,{children:[`To ensure correct operation on the server side (SSR), the `,o.jsx(n.strong,{children:o.jsx(n.code,{children:`initSsr()`})}),` method must be used.`]}),`
`,o.jsxs(n.h3,{id:`the-initssr-method`,children:[`The `,o.jsx(n.code,{children:`initSsr()`}),` Method`]}),`
`,o.jsxs(n.p,{children:[`When called in a component's `,o.jsx(n.code,{children:`setup()`}),`, it ensures that data is loaded on the server before page rendering and applied instantly on the client.`]}),`
`,o.jsx(n.pre,{children:o.jsx(n.code,{className:`language-typescript`,children:`const { data, initSsr } = useApiRef('path/to/api')

// Call this for SSR support
initSsr()
`})}),`
`,o.jsxs(n.h3,{id:`automation-via-asyncref`,children:[`Automation via `,o.jsx(n.code,{children:`AsyncRef`})]}),`
`,o.jsxs(n.p,{children:[`To avoid calling `,o.jsx(n.code,{children:`initSsr()`}),` manually, you can use the asynchronous version — `,o.jsx(n.a,{href:`./useApiAsyncRef.en.mdx`,children:o.jsx(n.strong,{children:o.jsx(n.code,{children:`useApiAsyncRef`})})}),`. It automatically calls `,o.jsx(n.code,{children:`initSsr()`}),` upon creation.`]}),`
`,o.jsx(n.h2,{id:`apioptions-object`,children:`ApiOptions Object`}),`
`,o.jsxs(n.p,{children:[o.jsx(n.code,{children:`ApiOptions`}),` — can accept a string with the `,o.jsx(n.code,{children:`method`}),` name (e.g., `,o.jsx(n.code,{children:`'GET'`}),`) or an object of type `,o.jsx(n.code,{children:`ApiFetch`}),`. Fields of the `,o.jsx(n.code,{children:`ApiFetch`}),` object:`]}),`
`,o.jsxs(n.ul,{children:[`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`path?: string`}),` — path to the endpoint script relative to the base URL (e.g., `,o.jsx(n.code,{children:`'users/list'`}),`).`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`pathFull?: string`}),` — full URL of the request. If specified, ignores `,o.jsx(n.code,{children:`api`}),` and `,o.jsx(n.code,{children:`path`}),`.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`api?: boolean`}),` — whether to add the base URL before `,o.jsx(n.code,{children:`path`}),`. Default: `,o.jsx(n.code,{children:`true`}),`.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`method?: ApiMethod`}),` — HTTP method (`,o.jsx(n.code,{children:`'GET'`}),`, `,o.jsx(n.code,{children:`'POST'`}),`, `,o.jsx(n.code,{children:`'PUT'`}),`, `,o.jsx(n.code,{children:`'DELETE'`}),`). Default: `,o.jsx(n.code,{children:`'GET'`}),`.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`request?: FormData | Record<string, any> | string`}),` — request body (for POST/PUT) or query parameters (for GET). Passed as JSON or `,o.jsx(n.code,{children:`FormData`}),`.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`headers?: Record<string, string> | null`}),` — additional request headers. `,o.jsx(n.code,{children:`null`}),` — disable all headers.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`type?: string`}),` — `,o.jsx(n.code,{children:`Content-Type`}),` value. Default: `,o.jsx(n.code,{children:`'application/json;charset=UTF-8'`}),`.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`auth?: boolean`}),` — whether to add authentication headers.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`toData?: boolean`}),` — if `,o.jsx(n.code,{children:`true`}),`, automatically unwraps `,o.jsx(n.code,{children:`data`}),` from the `,o.jsx(n.code,{children:`{ data: ... }`}),` wrapper. Default: `,o.jsx(n.code,{children:`true`}),`.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`hideError?: boolean`}),` — suppresses error output to `,o.jsx(n.code,{children:`console.error`}),` on failure. Default: `,o.jsx(n.code,{children:`false`}),`.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`globalPreparation?: boolean`}),` — whether to run the global `,o.jsx(n.code,{children:`setPreparation`}),` hook before this request. Default: `,o.jsx(n.code,{children:`true`}),`.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`globalEnd?: boolean`}),` — whether to run the global `,o.jsx(n.code,{children:`setEnd`}),` hook after the response. Default: `,o.jsx(n.code,{children:`true`}),`.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`queryReturn?: (query: Response) => Promise<any>`}),` — response handler instead of standard JSON reading.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`init?: RequestInit`}),` — additional options for native `,o.jsx(n.code,{children:`fetch()`}),` (CORS, cache mode, etc.).`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`controller?: AbortController`}),` — controller for canceling the request.`]}),`
`,o.jsxs(n.li,{children:[o.jsx(n.code,{children:`retry?: number`}),` — number of retries on failure.`]}),`
`]}),`
`,o.jsx(n.h2,{id:`example`,children:`Example`}),`
`,o.jsx(n.pre,{children:o.jsx(n.code,{className:`language-typescript`,children:`import { computed, ref } from 'vue'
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
`})})]})}function a(e={}){let{wrapper:n}={...t(),...e.components};return n?o.jsx(n,{...e,children:o.jsx(i,{...e})}):i(e)}var o;function s(){return(s=e((()=>{o=r(),n()})))()}s();export{a as default};