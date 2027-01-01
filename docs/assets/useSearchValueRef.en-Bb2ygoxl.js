import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useSearchValueRef - Search State and Logic`}),`
`,c.jsx(n.h1,{id:`usesearchvalueref`,children:c.jsx(n.code,{children:`useSearchValueRef`})}),`
`,c.jsxs(n.p,{children:[`A low-level composable for managing search query state, handling debounce delay, and creating regular expressions for matching. It is typically used inside `,c.jsx(n.code,{children:`useSearchRef`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: SearchList<T, K>`}),` — a configured instance of `,c.jsx(n.code,{children:`SearchList`}),` used for managing options and values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: Ref<string>`}),` — external search reference. If not provided, an internal one is created.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOptions?: () => SearchOptions | undefined`}),` — Returns search options applied before each new search.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search: Ref<string>`}),` — current search value (updates immediately).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`searchDelay: Ref<string>`}),` — search value with applied delay (if delay is configured).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: Ref<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` during the debounce `,c.jsx(n.code,{children:`delay`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How It Works`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`useSearchValueRef`}),` isolates the `,c.jsx(n.code,{children:`debounce`}),` delay logic from the actual data filtering.
When a user types into `,c.jsx(n.code,{children:`search.value`}),`, the composable:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Immediately sets `,c.jsx(n.code,{children:`loading.value = true`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Waits for the specified `,c.jsx(n.code,{children:`delay`}),` in milliseconds.`]}),`
`,c.jsx(n.li,{children:`If the user types again within the delay, the timer resets.`}),`
`,c.jsxs(n.li,{children:[`Once the timer completes, it copies `,c.jsx(n.code,{children:`search.value`}),` into `,c.jsx(n.code,{children:`searchDelay.value`}),` and sets `,c.jsx(n.code,{children:`loading.value = false`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`By using `,c.jsx(n.code,{children:`searchDelay.value`}),` instead of `,c.jsx(n.code,{children:`search.value`}),` in your filtered lists, you ensure that complex data operations only happen after the user stops typing, significantly improving performance on large datasets.`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useSearchValueRef } from '@dxtmisha/functional'
import { SearchList } from '@dxtmisha/functional-basic'
import { ref } from 'vue'

const items = [{ id: 1, name: 'Apple' }]
const list = new SearchList(items, ['name'], undefined, { delay: 300 })
const { search, searchDelay, loading } = useSearchValueRef(list)

search.value = 'app'
// loading.value becomes true
// After 300ms searchDelay.value becomes 'app' and loading.value becomes false
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};