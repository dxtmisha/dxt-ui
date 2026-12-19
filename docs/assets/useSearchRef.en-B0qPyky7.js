import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Composables/useSearchRef - List Search`}),`
`,c.jsx(n.h1,{id:`usesearchref`,children:c.jsx(n.code,{children:`useSearchRef`})}),`
`,c.jsx(n.p,{children:`A composable for implementing search and filtering logic on a list of data with reactivity support and match highlighting.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: SearchListInput<T>`}),` — source data list (Array, Ref, or a function returning an array/Ref).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`columns?: SearchColumnsInput<T, K>`}),` — list of columns (object keys) to search in (Array, Ref, or a function returning an array/Ref).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: Ref<string>`}),` — external reactive search string ref. Created internally if not provided.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: SearchOptionsInput`}),` — search settings (Object, Ref, or a function returning options/Ref):`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — minimum character limit to activate search. Default: `,c.jsx(n.code,{children:`2`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delay?: number`}),` — delay (debounce) before searching in ms. Default: `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findExactMatch?: boolean`}),` — if `,c.jsx(n.code,{children:`true`}),`, performs literal phrase match. If `,c.jsx(n.code,{children:`false`}),` (default), finds items containing all words in any order.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`returnEverything?: boolean`}),` — if `,c.jsx(n.code,{children:`true`}),`, returns all items (non-matching items have `,c.jsx(n.code,{children:`searchActive: false`}),`). If `,c.jsx(n.code,{children:`false`}),`, returns only matches.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`classSearchName?: string`}),` — CSS class for match highlighting. Default: `,c.jsx(n.code,{children:`sys-search-selection`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSearch: ComputedRef<boolean>`}),` — whether the search is currently active (checks minimum character limit).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search: Ref<string>`}),` — current search string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: Ref<boolean>`}),` — loading status (active during `,c.jsx(n.code,{children:`delay`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listSearch: ComputedRef<SearchFormatList<T, K>>`}),` — filtered and formatted results list. Each item gets `,c.jsx(n.code,{children:`{column}Search`}),` fields with HTML highlighting and a `,c.jsx(n.code,{children:`searchActive`}),` flag.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`length: ComputedRef<number>`}),` — current number of items in the search results list (`,c.jsx(n.code,{children:`listSearch.value.length`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useSearchRef } from '@dxtmisha/functional'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};