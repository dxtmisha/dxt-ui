import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/SearchListOptions - Search List Options Management`}),`
`,c.jsx(t.h1,{id:`searchlistoptions-class`,children:`SearchListOptions Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`SearchListOptions`}),` class is responsible for managing and providing access to the configuration options used by the `,c.jsx(t.code,{children:`SearchList`}),` system. It ensures that default values are used when specific options are not provided.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Configuration`}),` — provides a single point of access for all search-related settings.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Default Value Handling`}),` — automatically applies sensible defaults (e.g., limit, delay) if they are missing in the provided options.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fluent Interface`}),` — supports method chaining for setting new options.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the `,c.jsx(t.code,{children:`SearchListOptions(options)`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: SearchOptions`}),` — an object containing search configuration.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { SearchListOptions } from '@dxtmisha/functional-basic'

const options = new SearchListOptions({
  limit: 3,
  delay: 300,
  findExactMatch: true
})

console.log(options.getLimit()) // 3
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOptions(): SearchOptions`}),` — Returns the current search options object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLimit(): number`}),` — Returns the minimum number of characters required to trigger a search (default is `,c.jsx(t.code,{children:`2`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getReturnEverything(): boolean`}),` — Returns whether to return all items even if they don't match the search query (default is `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDelay(): number`}),` — Returns the search delay in milliseconds (default is `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFindExactMatch(): boolean`}),` — Returns whether to perform an exact match search (default is `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getClassName(): string`}),` — Returns the CSS class name used for highlighting matches (default is `,c.jsx(t.code,{children:`'sys-search-selection'`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration-setters`,children:`Configuration (Setters)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOptions(options?: SearchOptions): this`}),` — Sets new search options and returns the current instance for chaining.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`searchoptions`,children:`SearchOptions`}),`
`,c.jsx(t.p,{children:`Main configuration object for the search system. All fields are optional:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — minimum character length to trigger search. Default: `,c.jsx(t.code,{children:`2`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`returnEverything?: boolean`}),` — if `,c.jsx(t.code,{children:`true`}),`, returns all items regardless of match. Default: `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delay?: number`}),` — search execution delay in milliseconds. Default: `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findExactMatch?: boolean`}),` — enables continuous phrase matching. Default: `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`classSearchName?: string`}),` — CSS class for highlighting matches. Default: `,c.jsx(t.code,{children:`'sys-search-selection'`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setOptions()`}),` replaces the whole object rather than merging it; calling it without an argument restores defaults. The supplied object is stored by reference and returned by `,c.jsx(t.code,{children:`getOptions()`}),`. Values `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, and an empty class name are preserved through `,c.jsx(t.code,{children:`??`}),`. This class starts no timers: `,c.jsx(t.code,{children:`useSearchValueRef`}),` reads `,c.jsx(t.code,{children:`delay`}),`. Use `,c.jsx(t.code,{children:`SearchList.setOptions()`}),` to update the matcher. `,c.jsx(t.code,{children:`findExactMatch`}),` means a case-insensitive continuous phrase within the string.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};