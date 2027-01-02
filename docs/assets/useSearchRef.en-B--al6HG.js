import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useSearchRef - List Search`}),`
`,c.jsx(t.h1,{id:`usesearchref`,children:c.jsx(t.code,{children:`useSearchRef`})}),`
`,c.jsx(t.p,{children:`A composable for implementing search and filtering logic on a list of data with reactivity support and match highlighting.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: SearchListInput<T>`}),` — source data list (Array, Ref, or a function returning an array/Ref).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`columns?: SearchColumnsInput<T, K>`}),` — list of columns (object keys) to search in (Array, Ref, or a function returning an array/Ref).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: Ref<string>`}),` — external reactive search string ref. Created internally if not provided.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: SearchOptionsInput`}),` — search settings (Object, Ref, or a function returning options/Ref):`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — minimum character limit to activate search. Default: `,c.jsx(t.code,{children:`2`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delay?: number`}),` — delay (debounce) before searching in ms. Default: `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findExactMatch?: boolean`}),` — if `,c.jsx(t.code,{children:`true`}),`, performs literal phrase match. If `,c.jsx(t.code,{children:`false`}),` (default), finds items containing all words in any order.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`returnEverything?: boolean`}),` — if `,c.jsx(t.code,{children:`true`}),`, returns all items (non-matching items have `,c.jsx(t.code,{children:`searchActive: false`}),`). If `,c.jsx(t.code,{children:`false`}),`, returns only matches.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`classSearchName?: string`}),` — CSS class for match highlighting. Default: `,c.jsx(t.code,{children:`sys-search-selection`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Returns:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSearch: ComputedRef<boolean>`}),` — whether the search is currently active (checks minimum character limit).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search: Ref<string>`}),` — current search string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: Ref<boolean>`}),` — loading status (active during `,c.jsx(t.code,{children:`delay`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listSearch: ComputedRef<SearchFormatList<T, K>>`}),` — filtered and formatted results list. Each item gets `,c.jsx(t.code,{children:`{column}Search`}),` fields with HTML highlighting and a `,c.jsx(t.code,{children:`searchActive`}),` flag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`length: ComputedRef<number>`}),` — current number of items in the search results list (`,c.jsx(t.code,{children:`listSearch.value.length`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useSearchRef } from '@dxtmisha/functional'

const items = [
  { id: 1, name: 'Apple', category: 'Fruit' },
  { id: 2, name: 'Banana', category: 'Fruit' },
  { id: 3, name: 'Carrot', category: 'Vegetable' }
]

const { 
  search, 
  listSearch, 
  loading 
} = useSearchRef(items, ['name', 'category'], undefined, {
  delay: 300,
  limit: 2
})

// When "app" is entered into search.value:
// listSearch.value will contain { ..., nameSearch: '<span...>App</span>le', searchActive: true }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};