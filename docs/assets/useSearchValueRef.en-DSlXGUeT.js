import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useSearchValueRef - Search State and Logic`}),`
`,c.jsx(t.h1,{id:`usesearchvalueref`,children:c.jsx(t.code,{children:`useSearchValueRef`})}),`
`,c.jsxs(t.p,{children:[`A low-level composable for managing search query state, handling debounce delay, and creating regular expressions for matching. It is typically used inside `,c.jsx(t.code,{children:`useSearchRef`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: SearchList<T, K>`}),` — a configured instance of `,c.jsx(t.code,{children:`SearchList`}),` used for managing options and values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: Ref<string>`}),` — external search reference. If not provided, an internal one is created.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOptions?: () => SearchOptions | undefined`}),` — Returns search options applied before each new search.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Returns:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search: Ref<string>`}),` — current search value (updates immediately).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`searchDelay: Ref<string>`}),` — search value with applied delay (if delay is configured).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: Ref<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` during the debounce `,c.jsx(t.code,{children:`delay`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How It Works`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`useSearchValueRef`}),` isolates the `,c.jsx(t.code,{children:`debounce`}),` delay logic from the actual data filtering.
When a user types into `,c.jsx(t.code,{children:`search.value`}),`, the composable:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Immediately sets `,c.jsx(t.code,{children:`loading.value = true`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Waits for the specified `,c.jsx(t.code,{children:`delay`}),` in milliseconds.`]}),`
`,c.jsx(t.li,{children:`If the user types again within the delay, the timer resets.`}),`
`,c.jsxs(t.li,{children:[`Once the timer completes, it copies `,c.jsx(t.code,{children:`search.value`}),` into `,c.jsx(t.code,{children:`searchDelay.value`}),` and sets `,c.jsx(t.code,{children:`loading.value = false`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`By using `,c.jsx(t.code,{children:`searchDelay.value`}),` instead of `,c.jsx(t.code,{children:`search.value`}),` in your filtered lists, you ensure that complex data operations only happen after the user stops typing, significantly improving performance on large datasets.`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useSearchValueRef } from '@dxtmisha/functional'
import { SearchList } from '@dxtmisha/functional-basic'
import { ref } from 'vue'

const items = [{ id: 1, name: 'Apple' }]
const list = new SearchList(items, ['name'], undefined, { delay: 300 })
const { search, searchDelay, loading } = useSearchValueRef(list)

search.value = 'app'
// loading.value becomes true
// After 300ms searchDelay.value becomes 'app' and loading.value becomes false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};