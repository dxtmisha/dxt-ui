import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useApiManagementRef - API Management`}),`
`,c.jsx(t.h1,{id:`useapimanagementref`,children:c.jsx(t.code,{children:`useApiManagementRef`})}),`
`,c.jsx(t.p,{children:`A powerful composable for comprehensive API request orchestration. It manages data fetching (GET), list formatting, client-side searching, and mutations (POST, PUT, DELETE) all within a single reactive interface.`}),`
`,c.jsx(t.h2,{id:`parameters`,children:`Parameters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`propsGet: ApiManagementGet<Return, Type>`}),` — configuration for the main GET request (path, reactivity, skeleton, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`formattersOptions?: FormattersOptions`}),` — optional reactive formatting rules (`,c.jsx(t.code,{children:`useFormattersRef`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`searchOptions?: ApiManagementSearch<Item, Columns>`}),` — optional client-side search configuration (`,c.jsx(t.code,{children:`useSearchRef`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`postRequest?: ApiManagementRequest<Post>`}),` — optional config for a POST creation request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`putRequest?: ApiManagementRequest<Put>`}),` — optional config for a PUT update request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`deleteRequest?: ApiManagementRequest<Delete>`}),` — optional config for a DELETE removal request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`action?: () => Promise<void> | void`}),` — Common callback after receiving any mutation response, regardless of success.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actionSuccess?: () => Promise<void> | void`}),` — Common callback after receiving a successful mutation response.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actionError?: () => Promise<void> | void`}),` — Common callback after receiving an error mutation response.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiInstance?: ApiInstance`}),` — API instance to use for the request. Defaults to `,c.jsx(t.code,{children:`Api.getItem()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Configure `,c.jsx(t.code,{children:`action`}),`, `,c.jsx(t.code,{children:`actionSuccess`}),`, and `,c.jsx(t.code,{children:`actionError`}),` separately in `,c.jsx(t.code,{children:`postRequest`}),`, `,c.jsx(t.code,{children:`putRequest`}),`, and `,c.jsx(t.code,{children:`deleteRequest`}),`.`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`sendPost`}),`, `,c.jsx(t.code,{children:`sendPut`}),`, and `,c.jsx(t.code,{children:`sendDelete`}),` methods await the mutation-specific `,c.jsx(t.code,{children:`action`}),`, then the common `,c.jsx(t.code,{children:`action`}),`. Mutation loading stays active while these callbacks run. After the common callback, a successful response starts a background GET refresh; mutation sends do not wait for that GET to finish. If the common callback throws or rejects, `,c.jsx(t.code,{children:`send`}),` returns `,c.jsx(t.code,{children:`undefined`}),` and releases that call. Loading stays active while other parallel calls are pending.`]}),`
`,c.jsx(t.h2,{id:`returns`,children:`Returns`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isValid: ComputedRef<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if data matches `,c.jsx(t.code,{children:`typeData`}),` check.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isResponseContractValid: ComputedRef<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if the response data matches the defined contract.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`responseValidationResult: ComputedRef<ApiDataValidation | undefined>`}),` — detailed result of the contract validation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: ComputedRef`}),` — the processed data array. `,c.jsx(t.strong,{children:`Supports Skeleton`}),`: if data is not yet loaded and a `,c.jsx(t.code,{children:`skeleton()`}),` is provided, it returns placeholders. Accounts for search filters and formatters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: ComputedRef<ApiData<Return> | undefined>`}),` — the raw reactive data from `,c.jsx(t.code,{children:`useApiRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorItem: ComputedRef<ApiErrorItem | undefined>`}),` — current error object if the request failed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`length: ComputedRef<number>`}),` — current length of the `,c.jsx(t.code,{children:`list`}),` (dynamically updates when searching).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lengthData: ComputedRef<number>`}),` — original length of the data in `,c.jsx(t.code,{children:`data.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`starting: ComputedRef<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if the request is still in its initial loading phase.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reading: Ref<boolean>`}),` — flag indicating the data is currently being fetched/read from the server.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: Ref<boolean>`}),` — loading state of the main GET request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loadingSearch: Ref<boolean>`}),` — loading state of the search operation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loadingPost / loadingPut / loadingDelete`}),` — individual loading sub-states for each mutation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSearch: ComputedRef<boolean>`}),` — whether a search query is currently active.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search: Ref<string>`}),` — reactive search string (Proxy to the provided `,c.jsx(t.code,{children:`searchOptions.value`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sendPost / sendPut / sendDelete: (request?: ApiFetch['request']) => Promise<any>`}),` — methods to execute mutations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init: () => void`}),` — method for explicit manual initialization of request and observation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initSsr: () => void`}),` — method for server-side initialization (SSR).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset: () => Promise<void>`}),` — forces a manual restart/refresh of the main GET request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abort: () => void`}),` — aborts the ongoing network request.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`async-version`,children:`Async Version`}),`
`,c.jsxs(t.p,{children:[`For cases where immediate (non-lazy) initialization is required (e.g., for SSR), use `,c.jsx(t.a,{href:`./useApiManagementAsyncRef.en.mdx`,children:c.jsx(t.strong,{children:c.jsx(t.code,{children:`useApiManagementAsyncRef`})})}),`. It automatically calls `,c.jsx(t.code,{children:`initSsr()`}),` upon creation.`]}),`
`,c.jsx(t.h2,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Return extends ApiManagementValue`}),` — logic model for data returned by the API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`FormattersOptions extends FormattersOptionsList`}),` — optional formatting rules.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Post / Put / Delete extends Record<string, any>`}),` — data types for the respective mutation requests.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Type extends ApiManagementValue = Return`}),` — the original raw data type (before transformation).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Item extends ArrayToItem<Return>`}),` — the type of a single item in the data list.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ItemFormatters extends FormattersListColumns<Item, FormattersOptions>[number]`}),` — the item type after formatters are applied.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Columns extends SearchColumns<ItemFormatters>`}),` — columns used for searching.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-to-work-with-it`,children:`How to work with it`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`useApiManagementRef`}),` is the central hub for data management in CRUD interfaces. It combines network requests, local search, and formatting into a single automated cycle:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Initialization and Lazy Loading`}),`: The hook does not send the network request immediately. The GET request is queued only when your component first accesses the `,c.jsx(t.code,{children:`list`}),` or `,c.jsx(t.code,{children:`data`}),` property. This saves resources if the data is not always needed on the screen.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Instant Response (Skeleton)`}),`: If you provide a `,c.jsx(t.code,{children:`skeleton`}),` function, the `,c.jsx(t.code,{children:`list`}),` property will immediately return an array of "placeholders" when loading starts. This allows you to render the table or list structure before the first byte of data arrives, eliminating UI "jumps".`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Smart List (`,c.jsx(t.code,{children:`list`}),`)`]}),`: This is the primary point of interaction. The `,c.jsx(t.code,{children:`list`}),` property automatically switches between:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Skeleton data (during loading).`}),`
`,c.jsx(t.li,{children:`Search results (if a search query is entered).`}),`
`,c.jsxs(t.li,{children:[`Formatted data (if `,c.jsx(t.code,{children:`formattersOptions`}),` are configured).`]}),`
`,c.jsx(t.li,{children:`Raw data (if none of the above applies).`}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Search and Format Synchronization`}),`: Searching is performed on data that is already loaded and, if necessary, formatted. This ensures that a user can find "John Doe" even if the raw JSON data stores these in separate fields. Searching happens on the client side (Client-side), providing instant results.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mutation Cycle and Auto-Refresh`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`When calling `,c.jsx(t.code,{children:`sendPost`}),`, `,c.jsx(t.code,{children:`sendPut`}),`, or `,c.jsx(t.code,{children:`sendDelete`}),` methods, the hook tracks the response status.`]}),`
`,c.jsxs(t.li,{children:[`If the server returns success (verified via `,c.jsx(t.code,{children:`isApiSuccess`}),`), the hook `,c.jsx(t.strong,{children:`automatically`}),` calls `,c.jsx(t.code,{children:`reset()`}),` for the main GET request.`]}),`
`,c.jsx(t.li,{children:`This triggers a data reload and updates the entire list. Thus, after deleting a row or adding a new one, your list always remains up to date without writing extra code.`}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Parameter Reactivity`}),`: If the `,c.jsx(t.code,{children:`path`}),` or `,c.jsx(t.code,{children:`options`}),` (in `,c.jsx(t.code,{children:`propsGet`}),`) are reactive (Vue Ref) and you set `,c.jsx(t.code,{children:`reactivity: true`}),`, the hook will watch for changes and automatically reload data when the URL or filtering parameters change.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ssr-and-initialization`,children:`SSR and Initialization`}),`
`,c.jsxs(t.p,{children:[`To ensure correct operation of `,c.jsx(t.strong,{children:`Server Side Rendering (SSR)`}),`, it is recommended to use the asynchronous version `,c.jsx(t.a,{href:`./useApiManagementAsyncRef.en.mdx`,children:c.jsx(t.strong,{children:c.jsx(t.code,{children:`useApiManagementAsyncRef`})})}),`. It automatically initializes the GET request for pre-fetching on the server.`]}),`
`,c.jsxs(t.p,{children:[`If you are using the standard `,c.jsx(t.code,{children:`useApiManagementRef`}),`, you can manually include it in the SSR cycle by calling `,c.jsx(t.code,{children:`initSsr()`}),` in the component's `,c.jsx(t.code,{children:`setup()`}),`. This ensures that the data will be loaded on the server side.`]}),`
`,c.jsx(t.h2,{id:`core-architecture`,children:`Core Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`useApiManagementRef`}),` is an orchestrator hook designed to manage standard CRUD views (like data tables). By passing configurations, you get an all-in-one return object that manages loading spinners, searches, formats data for display, handles CRUD actions, and automatically refetches lists.`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`apimanagementgetreturn-type`,children:c.jsx(t.code,{children:`ApiManagementGet<Return, Type>`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: string | Ref<string>`}),` — API path.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ApiOptions`}),` — request options (method, headers, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reactivity?: boolean`}),` — whether to automatically refetch when `,c.jsx(t.code,{children:`path`}),` or `,c.jsx(t.code,{children:`options`}),` change.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`conditions?: Ref<boolean>`}),` — condition under which the request is executed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformation?: (data: Type, isResponseContractValid?: ApiDataValidation) => ApiData<Return>`}),` — function to transform data after fetching.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validateResponseContract?: (data: Type) => ApiDataValidation`}),` — function to validate the response data contract.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorContract?: ApiErrorStorageList`}),` — storage of response error contracts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`typeData?: (data: Return) => boolean`}),` — data validation function returning a boolean.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unmounted?: boolean`}),` — whether to clear data after component unmount.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skeleton?: () => Return`}),` — function returning placeholder data during loading.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`apimanagementsearcht-k`,children:c.jsx(t.code,{children:`ApiManagementSearch<T, K>`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`columns: K`}),` — list of columns for searching.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: Ref<string>`}),` — reactive search string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: SearchOptions`}),` — additional search settings.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`apimanagementrequestt-return`,children:c.jsx(t.code,{children:`ApiManagementRequest<T, Return>`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: string | Ref<string>`}),` — path for the mutation request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`action?: (data: Return | undefined) => Promise<void> | void`}),` — Callback after receiving and processing response data, regardless of success.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actionSuccess?: (data: Return) => Promise<void> | void`}),` — Callback for a successful response, checked with `,c.jsx(t.code,{children:`isApiSuccess`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actionError?: (data: Return | undefined, error?: unknown) => Promise<void> | void`}),` — Callback for an error response or validation failure. Transport errors pass `,c.jsx(t.code,{children:`(undefined, error)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformation?: (data: T) => Return`}),` — data transformation before sending.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validateRequestContract?: (data: Request) => ApiDataValidation & Return`}),` — request contract validation function.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validateResponseContract?: (data: T) => ApiDataValidation & Return`}),` — response contract validation function.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorContract?: ApiErrorStorageList`}),` — storage of response error contracts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toData?: boolean`}),` — whether to wrap the payload in a 'data' property.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ApiOptions`}),` — additional request options.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useApiManagementRef } from '@dxtmisha/functional'
import { FormattersType } from '@dxtmisha/functional-basic'

const searchVal = ref('')

const { 
  list, 
  loading, 
  sendPost, 
  sendDelete 
} = useApiManagementRef(
  // 1. GET Request
  { path: 'api/users', skeleton: () => [{ id: 0, name: 'Loading...' }] },
  // 2. Formatters
  {  price: { type: FormattersType.currency } },
  // 3. Search
  { columns: ['name'], value: searchVal },
  // 4. POST
  { path: 'api/users/create' },
  // 5. PUT (not used)
  undefined,
  // 6. DELETE
  { path: 'api/users/delete' }
)

// To create a user:
// await sendPost({ data: { name: 'New User' } })
// This will automatically run request.reset() and fetch latest users!
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};