import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Composables/useApiAsyncRef - Async Initialization`}),`
`,c.jsx(n.h1,{id:`useapiasyncref`,children:c.jsx(n.code,{children:`useApiAsyncRef`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`useApiAsyncRef`}),` is an asynchronous wrapper over `,c.jsx(n.a,{href:`./useApiRef.en.mdx`,children:c.jsx(n.code,{children:`useApiRef`})}),` that performs immediate request initialization.`]}),`
`,c.jsxs(n.p,{children:[`Unlike the standard `,c.jsx(n.code,{children:`useApiRef`}),`, which is initialized "lazily" (on the first data access), this method calls `,c.jsx(n.code,{children:`initSsr()`}),` immediately.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Immediate Initialization`}),` — triggers the request as soon as the composable is called.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Support`}),` — ensures data availability before rendering on the server.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`parameters`,children:`Parameters`}),`
`,c.jsxs(n.p,{children:[`The parameters are identical to `,c.jsx(n.code,{children:`useApiRef`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: RefOrNormal<string | undefined>`}),` — the endpoint path.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ApiOptions`}),` — request options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reactivity?: boolean`}),` — whether to enable reactivity.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`conditions?: RefType<boolean>`}),` — request conditions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformation?: (data: T, isResponseContractValid?: ApiDataValidation) => ApiData<R>`}),` — data transformation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validateResponseContract?: (data: T) => ApiDataValidation`}),` — contract validation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorContract?: ApiErrorStorageList`}),` — storage of response error contracts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unmounted?: boolean`}),` — removal from cache on unmount.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiInstance?: ApiInstance`}),` — API instance.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`return-value`,children:`Return Value`}),`
`,c.jsxs(n.p,{children:[`Returns the `,c.jsx(n.code,{children:`UseApiRef<R>`}),` object:`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Reactive states:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: ComputedRef<ApiData<R> | undefined>`}),` — reactive data.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: Ref<ApiData<R> | undefined>`}),` — reactive item.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorItem: ComputedRef<ApiErrorItem | undefined>`}),` — current error object if the request failed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isResponseContractValid: ComputedRef<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if the response contract is valid.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`responseValidationResult: ComputedRef<ApiDataValidation | undefined>`}),` — detailed contract validation result.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`length: ComputedRef<number>`}),` — count of elements in the list.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`starting: ComputedRef<boolean>`}),` — flag for initial loading phase.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: Ref<boolean>`}),` — current loading status.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reading: Ref<boolean>`}),` — flag for active data processing.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Methods:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isStarting(): boolean`}),`, `,c.jsx(n.code,{children:`isLoading(): boolean`}),`, `,c.jsx(n.code,{children:`isReading(): boolean`}),` — status check methods.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): ApiData<R> | undefined`}),` — get current data value without reactivity.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — manual initialization.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initSsr(): void`}),` — SSR initialization.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): Promise<void>`}),` — force re-run the request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stop(): void`}),` — stop observation and clear data.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abort(): void`}),` — cancel the current HTTP request.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useApiAsyncRef } from '@dxtmisha/functional'

// initialization triggers immediately
const { data, loading } = useApiAsyncRef(
  'users/list',
  { method: 'GET' }
)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};