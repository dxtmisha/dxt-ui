import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Composables/useApiManagementAsyncRef - Async API Management Initialization`}),`
`,c.jsx(n.h1,{id:`useapimanagementasyncref`,children:c.jsx(n.code,{children:`useApiManagementAsyncRef`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`useApiManagementAsyncRef`}),` is an asynchronous wrapper for `,c.jsx(n.a,{href:`./useApiManagementRef.en.mdx`,children:c.jsx(n.code,{children:`useApiManagementRef`})}),` that performs immediate request initialization.`]}),`
`,c.jsxs(n.p,{children:[`Unlike the standard `,c.jsx(n.code,{children:`useApiManagementRef`}),`, which initializes "lazily" (upon the first access to the list or data), this method calls `,c.jsx(n.code,{children:`initSsr()`}),` immediately upon creation. This makes it the ideal choice for use in SSR environments.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Immediate Initialization`}),` — starts the GET request initialization process as soon as the hook is called.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Support`}),` — ensures data is loaded on the server before the page is sent to the client.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Full Management Functionality`}),` — retains all features of `,c.jsx(n.code,{children:`useApiManagementRef`}),`, including formatters, search, and mutations.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`parameters`,children:`Parameters`}),`
`,c.jsxs(n.p,{children:[`Parameters are identical to `,c.jsx(n.a,{href:`./useApiManagementRef.en.mdx`,children:c.jsx(n.code,{children:`useApiManagementRef`})}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`propsGet: ApiManagementGet<Return, Type>`}),` — main GET request settings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`formattersOptions?: FormattersOptions`}),` — formatting rules.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`searchOptions?: ApiManagementSearch<Item, Columns>`}),` — search settings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`postRequest / putRequest / deleteRequest`}),` — mutation settings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`action?: () => Promise<void> | void`}),` — Common callback after receiving any mutation response, regardless of success.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actionSuccess?: () => Promise<void> | void`}),` — Common callback after receiving a successful mutation response.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actionError?: () => Promise<void> | void`}),` — Common callback after receiving an error mutation response.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiInstance?: ApiInstance`}),` — API instance.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Configure `,c.jsx(n.code,{children:`action`}),`, `,c.jsx(n.code,{children:`actionSuccess`}),`, and `,c.jsx(n.code,{children:`actionError`}),` separately in `,c.jsx(n.code,{children:`postRequest`}),`, `,c.jsx(n.code,{children:`putRequest`}),`, and `,c.jsx(n.code,{children:`deleteRequest`}),`.`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`sendPost`}),`, `,c.jsx(n.code,{children:`sendPut`}),`, and `,c.jsx(n.code,{children:`sendDelete`}),` methods await the mutation-specific `,c.jsx(n.code,{children:`action`}),`, then the common `,c.jsx(n.code,{children:`action`}),`. Mutation loading stays active while these callbacks run. After the common callback, a successful response starts a background GET refresh; mutation sends do not wait for that GET to finish. If the common callback throws or rejects, `,c.jsx(n.code,{children:`send`}),` returns `,c.jsx(n.code,{children:`undefined`}),` and releases that call. Loading stays active while other parallel calls are pending.`]}),`
`,c.jsx(n.h2,{id:`returns`,children:`Returns`}),`
`,c.jsxs(n.p,{children:[`Returns an API management object. The return object structure is identical to `,c.jsx(n.a,{href:`./useApiManagementRef.en.mdx`,children:c.jsx(n.code,{children:`useApiManagementRef`})}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isValid: ComputedRef<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if data matches `,c.jsx(n.code,{children:`typeData`}),` check.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isResponseContractValid: ComputedRef<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if the response data matches the defined contract.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`responseValidationResult: ComputedRef<ApiDataValidation | undefined>`}),` — detailed result of the contract validation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: ComputedRef`}),` — processed data array with support for Skeleton, formatters, and search.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: ComputedRef<ApiData<Return> | undefined>`}),` — raw reactive data from `,c.jsx(n.code,{children:`useApiRef`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorItem: ComputedRef<ApiErrorItem | undefined>`}),` — current error object if the request failed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`length: ComputedRef<number>`}),` — current length of the `,c.jsx(n.code,{children:`list`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`starting / loading / reading`}),` — request status flags.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loadingSearch / loadingPost / loadingPut / loadingDelete`}),` — loading states for search and mutations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSearch / search`}),` — search status and reactive search string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sendPost / sendPut / sendDelete`}),` — mutation execution methods.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset / abort`}),` — control methods.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useApiManagementAsyncRef } from '@dxtmisha/functional'

// Initialization (and SSR pre-fetching) starts immediately
const { list, loading } = useApiManagementAsyncRef(
  { 
    path: 'api/products',
    skeleton: () => Array(3).fill({ id: 0, title: 'Loading...' })
  }
)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};