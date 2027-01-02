import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useApiManagementAsyncRef - Async API Management Initialization`}),`
`,c.jsx(t.h1,{id:`useapimanagementasyncref`,children:c.jsx(t.code,{children:`useApiManagementAsyncRef`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`useApiManagementAsyncRef`}),` is an asynchronous wrapper for `,c.jsx(t.a,{href:`./useApiManagementRef.en.mdx`,children:c.jsx(t.code,{children:`useApiManagementRef`})}),` that performs immediate request initialization.`]}),`
`,c.jsxs(t.p,{children:[`Unlike the standard `,c.jsx(t.code,{children:`useApiManagementRef`}),`, which initializes "lazily" (upon the first access to the list or data), this method calls `,c.jsx(t.code,{children:`initSsr()`}),` immediately upon creation. This makes it the ideal choice for use in SSR environments.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Immediate Initialization`}),` — starts the GET request initialization process as soon as the hook is called.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Support`}),` — ensures data is loaded on the server before the page is sent to the client.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Full Management Functionality`}),` — retains all features of `,c.jsx(t.code,{children:`useApiManagementRef`}),`, including formatters, search, and mutations.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`parameters`,children:`Parameters`}),`
`,c.jsxs(t.p,{children:[`Parameters are identical to `,c.jsx(t.a,{href:`./useApiManagementRef.en.mdx`,children:c.jsx(t.code,{children:`useApiManagementRef`})}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`propsGet: ApiManagementGet<Return, Type>`}),` — main GET request settings.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`formattersOptions?: FormattersOptions`}),` — formatting rules.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`searchOptions?: ApiManagementSearch<Item, Columns>`}),` — search settings.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`postRequest / putRequest / deleteRequest`}),` — mutation settings.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`action?: () => Promise<void> | void`}),` — Common callback after receiving any mutation response, regardless of success.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actionSuccess?: () => Promise<void> | void`}),` — Common callback after receiving a successful mutation response.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actionError?: () => Promise<void> | void`}),` — Common callback after receiving an error mutation response.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiInstance?: ApiInstance`}),` — API instance.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Configure `,c.jsx(t.code,{children:`action`}),`, `,c.jsx(t.code,{children:`actionSuccess`}),`, and `,c.jsx(t.code,{children:`actionError`}),` separately in `,c.jsx(t.code,{children:`postRequest`}),`, `,c.jsx(t.code,{children:`putRequest`}),`, and `,c.jsx(t.code,{children:`deleteRequest`}),`.`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`sendPost`}),`, `,c.jsx(t.code,{children:`sendPut`}),`, and `,c.jsx(t.code,{children:`sendDelete`}),` methods await the mutation-specific `,c.jsx(t.code,{children:`action`}),`, then the common `,c.jsx(t.code,{children:`action`}),`. Mutation loading stays active while these callbacks run. After the common callback, a successful response starts a background GET refresh; mutation sends do not wait for that GET to finish. If the common callback throws or rejects, `,c.jsx(t.code,{children:`send`}),` returns `,c.jsx(t.code,{children:`undefined`}),` and releases that call. Loading stays active while other parallel calls are pending.`]}),`
`,c.jsx(t.h2,{id:`returns`,children:`Returns`}),`
`,c.jsxs(t.p,{children:[`Returns an API management object. The return object structure is identical to `,c.jsx(t.a,{href:`./useApiManagementRef.en.mdx`,children:c.jsx(t.code,{children:`useApiManagementRef`})}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isValid: ComputedRef<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if data matches `,c.jsx(t.code,{children:`typeData`}),` check.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isResponseContractValid: ComputedRef<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if the response data matches the defined contract.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`responseValidationResult: ComputedRef<ApiDataValidation | undefined>`}),` — detailed result of the contract validation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: ComputedRef`}),` — processed data array with support for Skeleton, formatters, and search.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: ComputedRef<ApiData<Return> | undefined>`}),` — raw reactive data from `,c.jsx(t.code,{children:`useApiRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorItem: ComputedRef<ApiErrorItem | undefined>`}),` — current error object if the request failed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`length: ComputedRef<number>`}),` — current length of the `,c.jsx(t.code,{children:`list`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`starting / loading / reading`}),` — request status flags.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loadingSearch / loadingPost / loadingPut / loadingDelete`}),` — loading states for search and mutations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSearch / search`}),` — search status and reactive search string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sendPost / sendPut / sendDelete`}),` — mutation execution methods.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset / abort`}),` — control methods.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useApiManagementAsyncRef } from '@dxtmisha/functional'

// Initialization (and SSR pre-fetching) starts immediately
const { list, loading } = useApiManagementAsyncRef(
  { 
    path: 'api/products',
    skeleton: () => Array(3).fill({ id: 0, title: 'Loading...' })
  }
)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};