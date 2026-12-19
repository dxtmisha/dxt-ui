import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Composables/useApiManagementRef - API Management`}),`
`,c.jsx(n.h1,{id:`useapimanagementref`,children:c.jsx(n.code,{children:`useApiManagementRef`})}),`
`,c.jsx(n.p,{children:`A powerful composable for comprehensive API request orchestration. It manages data fetching (GET), list formatting, client-side searching, and mutations (POST, PUT, DELETE) all within a single reactive interface.`}),`
`,c.jsx(n.h2,{id:`parameters`,children:`Parameters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`propsGet: ApiManagementGet<Return, Type>`}),` — configuration for the main GET request (path, reactivity, skeleton, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`formattersOptions?: FormattersOptions`}),` — optional reactive formatting rules (`,c.jsx(n.code,{children:`useFormattersRef`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`searchOptions?: ApiManagementSearch<Item, Columns>`}),` — optional client-side search configuration (`,c.jsx(n.code,{children:`useSearchRef`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`postRequest?: ApiManagementRequest<Post>`}),` — optional config for a POST creation request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`putRequest?: ApiManagementRequest<Put>`}),` — optional config for a PUT update request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`deleteRequest?: ApiManagementRequest<Delete>`}),` — optional config for a DELETE removal request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`action?: () => Promise<void> | void`}),` — Common callback after receiving any mutation response, regardless of success.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actionSuccess?: () => Promise<void> | void`}),` — Common callback after receiving a successful mutation response.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actionError?: () => Promise<void> | void`}),` — Common callback after receiving an error mutation response.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiInstance?: ApiInstance`}),` — API instance to use for the request. Defaults to `,c.jsx(n.code,{children:`Api.getItem()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Configure `,c.jsx(n.code,{children:`action`}),`, `,c.jsx(n.code,{children:`actionSuccess`}),`, and `,c.jsx(n.code,{children:`actionError`}),` separately in `,c.jsx(n.code,{children:`postRequest`}),`, `,c.jsx(n.code,{children:`putRequest`}),`, and `,c.jsx(n.code,{children:`deleteRequest`}),`.`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`sendPost`}),`, `,c.jsx(n.code,{children:`sendPut`}),`, and `,c.jsx(n.code,{children:`sendDelete`}),` methods await the mutation-specific `,c.jsx(n.code,{children:`action`}),`, then the common `,c.jsx(n.code,{children:`action`}),`. Mutation loading stays active while these callbacks run. After the common callback, a successful response starts a background GET refresh; mutation sends do not wait for that GET to finish. If the common callback throws or rejects, `,c.jsx(n.code,{children:`send`}),` returns `,c.jsx(n.code,{children:`undefined`}),` and releases that call. Loading stays active while other parallel calls are pending.`]}),`
`,c.jsx(n.h2,{id:`returns`,children:`Returns`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isValid: ComputedRef<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if data matches `,c.jsx(n.code,{children:`typeData`}),` check.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isResponseContractValid: ComputedRef<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if the response data matches the defined contract.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`responseValidationResult: ComputedRef<ApiDataValidation | undefined>`}),` — detailed result of the contract validation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: ComputedRef`}),` — the processed data array. `,c.jsx(n.strong,{children:`Supports Skeleton`}),`: if data is not yet loaded and a `,c.jsx(n.code,{children:`skeleton()`}),` is provided, it returns placeholders. Accounts for search filters and formatters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: ComputedRef<ApiData<Return> | undefined>`}),` — the raw reactive data from `,c.jsx(n.code,{children:`useApiRef`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorItem: ComputedRef<ApiErrorItem | undefined>`}),` — current error object if the request failed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`length: ComputedRef<number>`}),` — current length of the `,c.jsx(n.code,{children:`list`}),` (dynamically updates when searching).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lengthData: ComputedRef<number>`}),` — original length of the data in `,c.jsx(n.code,{children:`data.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`starting: ComputedRef<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if the request is still in its initial loading phase.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reading: Ref<boolean>`}),` — flag indicating the data is currently being fetched/read from the server.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: Ref<boolean>`}),` — loading state of the main GET request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loadingSearch: Ref<boolean>`}),` — loading state of the search operation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loadingPost / loadingPut / loadingDelete`}),` — individual loading sub-states for each mutation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSearch: ComputedRef<boolean>`}),` — whether a search query is currently active.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search: Ref<string>`}),` — reactive search string (Proxy to the provided `,c.jsx(n.code,{children:`searchOptions.value`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sendPost / sendPut / sendDelete: (request?: ApiFetch['request']) => Promise<any>`}),` — methods to execute mutations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init: () => void`}),` — method for explicit manual initialization of request and observation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initSsr: () => void`}),` — method for server-side initialization (SSR).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset: () => Promise<void>`}),` — forces a manual restart/refresh of the main GET request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abort: () => void`}),` — aborts the ongoing network request.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`async-version`,children:`Async Version`}),`
`,c.jsxs(n.p,{children:[`For cases where immediate (non-lazy) initialization is required (e.g., for SSR), use `,c.jsx(n.a,{href:`./useApiManagementAsyncRef.en.mdx`,children:c.jsx(n.strong,{children:c.jsx(n.code,{children:`useApiManagementAsyncRef`})})}),`. It automatically calls `,c.jsx(n.code,{children:`initSsr()`}),` upon creation.`]}),`
`,c.jsx(n.h2,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Return extends ApiManagementValue`}),` — logic model for data returned by the API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`FormattersOptions extends FormattersOptionsList`}),` — optional formatting rules.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Post / Put / Delete extends Record<string, any>`}),` — data types for the respective mutation requests.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Type extends ApiManagementValue = Return`}),` — the original raw data type (before transformation).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Item extends ArrayToItem<Return>`}),` — the type of a single item in the data list.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ItemFormatters extends FormattersListColumns<Item, FormattersOptions>[number]`}),` — the item type after formatters are applied.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Columns extends SearchColumns<ItemFormatters>`}),` — columns used for searching.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`how-to-work-with-it`,children:`How to work with it`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`useApiManagementRef`}),` is the central hub for data management in CRUD interfaces. It combines network requests, local search, and formatting into a single automated cycle:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Initialization and Lazy Loading`}),`: The hook does not send the network request immediately. The GET request is queued only when your component first accesses the `,c.jsx(n.code,{children:`list`}),` or `,c.jsx(n.code,{children:`data`}),` property. This saves resources if the data is not always needed on the screen.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Instant Response (Skeleton)`}),`: If you provide a `,c.jsx(n.code,{children:`skeleton`}),` function, the `,c.jsx(n.code,{children:`list`}),` property will immediately return an array of "placeholders" when loading starts. This allows you to render the table or list structure before the first byte of data arrives, eliminating UI "jumps".`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Smart List (`,c.jsx(n.code,{children:`list`}),`)`]}),`: This is the primary point of interaction. The `,c.jsx(n.code,{children:`list`}),` property automatically switches between:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Skeleton data (during loading).`}),`
`,c.jsx(n.li,{children:`Search results (if a search query is entered).`}),`
`,c.jsxs(n.li,{children:[`Formatted data (if `,c.jsx(n.code,{children:`formattersOptions`}),` are configured).`]}),`
`,c.jsx(n.li,{children:`Raw data (if none of the above applies).`}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Search and Format Synchronization`}),`: Searching is performed on data that is already loaded and, if necessary, formatted. This ensures that a user can find "John Doe" even if the raw JSON data stores these in separate fields. Searching happens on the client side (Client-side), providing instant results.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mutation Cycle and Auto-Refresh`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`When calling `,c.jsx(n.code,{children:`sendPost`}),`, `,c.jsx(n.code,{children:`sendPut`}),`, or `,c.jsx(n.code,{children:`sendDelete`}),` methods, the hook tracks the response status.`]}),`
`,c.jsxs(n.li,{children:[`If the server returns success (verified via `,c.jsx(n.code,{children:`isApiSuccess`}),`), the hook `,c.jsx(n.strong,{children:`automatically`}),` calls `,c.jsx(n.code,{children:`reset()`}),` for the main GET request.`]}),`
`,c.jsx(n.li,{children:`This triggers a data reload and updates the entire list. Thus, after deleting a row or adding a new one, your list always remains up to date without writing extra code.`}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Parameter Reactivity`}),`: If the `,c.jsx(n.code,{children:`path`}),` or `,c.jsx(n.code,{children:`options`}),` (in `,c.jsx(n.code,{children:`propsGet`}),`) are reactive (Vue Ref) and you set `,c.jsx(n.code,{children:`reactivity: true`}),`, the hook will watch for changes and automatically reload data when the URL or filtering parameters change.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ssr-and-initialization`,children:`SSR and Initialization`}),`
`,c.jsxs(n.p,{children:[`To ensure correct operation of `,c.jsx(n.strong,{children:`Server Side Rendering (SSR)`}),`, it is recommended to use the asynchronous version `,c.jsx(n.a,{href:`./useApiManagementAsyncRef.en.mdx`,children:c.jsx(n.strong,{children:c.jsx(n.code,{children:`useApiManagementAsyncRef`})})}),`. It automatically initializes the GET request for pre-fetching on the server.`]}),`
`,c.jsxs(n.p,{children:[`If you are using the standard `,c.jsx(n.code,{children:`useApiManagementRef`}),`, you can manually include it in the SSR cycle by calling `,c.jsx(n.code,{children:`initSsr()`}),` in the component's `,c.jsx(n.code,{children:`setup()`}),`. This ensures that the data will be loaded on the server side.`]}),`
`,c.jsx(n.h2,{id:`core-architecture`,children:`Core Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`useApiManagementRef`}),` is an orchestrator hook designed to manage standard CRUD views (like data tables). By passing configurations, you get an all-in-one return object that manages loading spinners, searches, formats data for display, handles CRUD actions, and automatically refetches lists.`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`apimanagementgetreturn-type`,children:c.jsx(n.code,{children:`ApiManagementGet<Return, Type>`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: string | Ref<string>`}),` — API path.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ApiOptions`}),` — request options (method, headers, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reactivity?: boolean`}),` — whether to automatically refetch when `,c.jsx(n.code,{children:`path`}),` or `,c.jsx(n.code,{children:`options`}),` change.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`conditions?: Ref<boolean>`}),` — condition under which the request is executed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformation?: (data: Type, isResponseContractValid?: ApiDataValidation) => ApiData<Return>`}),` — function to transform data after fetching.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validateResponseContract?: (data: Type) => ApiDataValidation`}),` — function to validate the response data contract.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorContract?: ApiErrorStorageList`}),` — storage of response error contracts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`typeData?: (data: Return) => boolean`}),` — data validation function returning a boolean.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unmounted?: boolean`}),` — whether to clear data after component unmount.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skeleton?: () => Return`}),` — function returning placeholder data during loading.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`apimanagementsearcht-k`,children:c.jsx(n.code,{children:`ApiManagementSearch<T, K>`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`columns: K`}),` — list of columns for searching.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: Ref<string>`}),` — reactive search string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: SearchOptions`}),` — additional search settings.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`apimanagementrequestt-return`,children:c.jsx(n.code,{children:`ApiManagementRequest<T, Return>`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: string | Ref<string>`}),` — path for the mutation request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`action?: (data: Return | undefined) => Promise<void> | void`}),` — Callback after receiving and processing response data, regardless of success.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actionSuccess?: (data: Return) => Promise<void> | void`}),` — Callback for a successful response, checked with `,c.jsx(n.code,{children:`isApiSuccess`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actionError?: (data: Return | undefined, error?: unknown) => Promise<void> | void`}),` — Callback for an error response or validation failure. Transport errors pass `,c.jsx(n.code,{children:`(undefined, error)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformation?: (data: T) => Return`}),` — data transformation before sending.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validateRequestContract?: (data: Request) => ApiDataValidation & Return`}),` — request contract validation function.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validateResponseContract?: (data: T) => ApiDataValidation & Return`}),` — response contract validation function.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorContract?: ApiErrorStorageList`}),` — storage of response error contracts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toData?: boolean`}),` — whether to wrap the payload in a 'data' property.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ApiOptions`}),` — additional request options.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};