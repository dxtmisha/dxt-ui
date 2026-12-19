import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/SearchListOptions - Search List Options Management`}),`
`,c.jsx(n.h1,{id:`searchlistoptions-class`,children:`SearchListOptions Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`SearchListOptions`}),` class is responsible for managing and providing access to the configuration options used by the `,c.jsx(n.code,{children:`SearchList`}),` system. It ensures that default values are used when specific options are not provided.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Configuration`}),` — provides a single point of access for all search-related settings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Default Value Handling`}),` — automatically applies sensible defaults (e.g., limit, delay) if they are missing in the provided options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fluent Interface`}),` — supports method chaining for setting new options.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`SearchListOptions(options)`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: SearchOptions`}),` — an object containing search configuration.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { SearchListOptions } from '@dxtmisha/functional-basic'

const options = new SearchListOptions({
  limit: 3,
  delay: 300,
  findExactMatch: true
})

console.log(options.getLimit()) // 3
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOptions(): SearchOptions`}),` — Returns the current search options object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLimit(): number`}),` — Returns the minimum number of characters required to trigger a search (default is `,c.jsx(n.code,{children:`2`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getReturnEverything(): boolean`}),` — Returns whether to return all items even if they don't match the search query (default is `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDelay(): number`}),` — Returns the search delay in milliseconds (default is `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFindExactMatch(): boolean`}),` — Returns whether to perform an exact match search (default is `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getClassName(): string`}),` — Returns the CSS class name used for highlighting matches (default is `,c.jsx(n.code,{children:`'sys-search-selection'`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration-setters`,children:`Configuration (Setters)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOptions(options?: SearchOptions): this`}),` — Sets new search options and returns the current instance for chaining.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`searchoptions`,children:`SearchOptions`}),`
`,c.jsx(n.p,{children:`Main configuration object for the search system. All fields are optional:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — minimum character length to trigger search. Default: `,c.jsx(n.code,{children:`2`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`returnEverything?: boolean`}),` — if `,c.jsx(n.code,{children:`true`}),`, returns all items regardless of match. Default: `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delay?: number`}),` — search execution delay in milliseconds. Default: `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findExactMatch?: boolean`}),` — enables continuous phrase matching. Default: `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`classSearchName?: string`}),` — CSS class for highlighting matches. Default: `,c.jsx(n.code,{children:`'sys-search-selection'`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setOptions()`}),` replaces the whole object rather than merging it; calling it without an argument restores defaults. The supplied object is stored by reference and returned by `,c.jsx(n.code,{children:`getOptions()`}),`. Values `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, and an empty class name are preserved through `,c.jsx(n.code,{children:`??`}),`. This class starts no timers: `,c.jsx(n.code,{children:`useSearchValueRef`}),` reads `,c.jsx(n.code,{children:`delay`}),`. Use `,c.jsx(n.code,{children:`SearchList.setOptions()`}),` to update the matcher. `,c.jsx(n.code,{children:`findExactMatch`}),` means a case-insensitive continuous phrase within the string.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};