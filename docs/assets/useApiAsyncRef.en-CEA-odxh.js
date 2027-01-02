import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useApiAsyncRef - Async Initialization`}),`
`,c.jsx(t.h1,{id:`useapiasyncref`,children:c.jsx(t.code,{children:`useApiAsyncRef`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`useApiAsyncRef`}),` is an asynchronous wrapper over `,c.jsx(t.a,{href:`./useApiRef.en.mdx`,children:c.jsx(t.code,{children:`useApiRef`})}),` that performs immediate request initialization.`]}),`
`,c.jsxs(t.p,{children:[`Unlike the standard `,c.jsx(t.code,{children:`useApiRef`}),`, which is initialized "lazily" (on the first data access), this method calls `,c.jsx(t.code,{children:`initSsr()`}),` immediately.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Immediate Initialization`}),` — triggers the request as soon as the composable is called.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Support`}),` — ensures data availability before rendering on the server.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`parameters`,children:`Parameters`}),`
`,c.jsxs(t.p,{children:[`The parameters are identical to `,c.jsx(t.code,{children:`useApiRef`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: RefOrNormal<string | undefined>`}),` — the endpoint path.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ApiOptions`}),` — request options.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reactivity?: boolean`}),` — whether to enable reactivity.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`conditions?: RefType<boolean>`}),` — request conditions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformation?: (data: T, isResponseContractValid?: ApiDataValidation) => ApiData<R>`}),` — data transformation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validateResponseContract?: (data: T) => ApiDataValidation`}),` — contract validation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorContract?: ApiErrorStorageList`}),` — storage of response error contracts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unmounted?: boolean`}),` — removal from cache on unmount.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiInstance?: ApiInstance`}),` — API instance.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`return-value`,children:`Return Value`}),`
`,c.jsxs(t.p,{children:[`Returns the `,c.jsx(t.code,{children:`UseApiRef<R>`}),` object:`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Reactive states:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: ComputedRef<ApiData<R> | undefined>`}),` — reactive data.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: Ref<ApiData<R> | undefined>`}),` — reactive item.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorItem: ComputedRef<ApiErrorItem | undefined>`}),` — current error object if the request failed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isResponseContractValid: ComputedRef<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if the response contract is valid.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`responseValidationResult: ComputedRef<ApiDataValidation | undefined>`}),` — detailed contract validation result.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`length: ComputedRef<number>`}),` — count of elements in the list.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`starting: ComputedRef<boolean>`}),` — flag for initial loading phase.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: Ref<boolean>`}),` — current loading status.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reading: Ref<boolean>`}),` — flag for active data processing.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Methods:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isStarting(): boolean`}),`, `,c.jsx(t.code,{children:`isLoading(): boolean`}),`, `,c.jsx(t.code,{children:`isReading(): boolean`}),` — status check methods.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): ApiData<R> | undefined`}),` — get current data value without reactivity.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — manual initialization.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initSsr(): void`}),` — SSR initialization.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): Promise<void>`}),` — force re-run the request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stop(): void`}),` — stop observation and clear data.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abort(): void`}),` — cancel the current HTTP request.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useApiAsyncRef } from '@dxtmisha/functional'

// initialization triggers immediately
const { data, loading } = useApiAsyncRef(
  'users/list',
  { method: 'GET' }
)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};