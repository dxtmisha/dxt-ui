import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/SearchListMatcher - Search Matcher Logic`}),`
`,c.jsx(t.h1,{id:`searchlistmatcher-class`,children:`SearchListMatcher Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`SearchListMatcher`}),` class is responsible for the core matching logic. It converts the current search string into a regular expression and provides methods to check if various data values match that expression.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic RegExp Generation`}),` — builds the matcher in the constructor; call `,c.jsx(t.code,{children:`update()`}),` after changing the search term or options.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Search Modes`}),` — supports both standard partial matching and exact match modes based on `,c.jsx(t.code,{children:`SearchListOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Efficient Testing`}),` — uses high-performance regular expression testing to identify matches in the data.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the `,c.jsx(t.code,{children:`SearchListMatcher(item, options)`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: SearchListItem`}),` — the search item state containing the value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: SearchListOptions`}),` — configuration options (e.g., `,c.jsx(t.code,{children:`findExactMatch`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { SearchListMatcher, SearchListItem, SearchListOptions } from '@dxtmisha/functional-basic'

const options = new SearchListOptions({ findExactMatch: false })
const item = new SearchListItem('admin', options)
const matcher = new SearchListMatcher(item, options)

console.log(matcher.isSelection('System Administrator')) // true
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Checks if the inner regular expression matcher is initialized.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSelection(value: string): boolean`}),` — Checks if the given value matches the current search expression.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): RegExp | undefined`}),` — Returns the current regular expression instance.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update(): void`}),` — Re-initializes the matcher based on the current state of the search item and options.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`search-modes`,children:`Search Modes`}),`
`,c.jsxs(t.p,{children:[`The class supports two main matching modes, controlled by the `,c.jsx(t.code,{children:`findExactMatch`}),` option in `,c.jsx(t.code,{children:`SearchListOptions`}),`:`]}),`
`,c.jsx(t.h3,{id:`1-contains-all-words-default`,children:`1. Contains All Words (Default)`}),`
`,c.jsxs(t.p,{children:[`When `,c.jsx(t.code,{children:`findExactMatch`}),` is `,c.jsx(t.code,{children:`false`}),`, the search string is split into individual words. A match is found only if `,c.jsx(t.strong,{children:`every word`}),` is present in the target string, regardless of their order.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Example`}),`: Search for `,c.jsx(t.code,{children:`"gaming mouse"`}),` will match `,c.jsx(t.code,{children:`"Mouse for Gaming"`}),` and `,c.jsx(t.code,{children:`"Gaming Pro Mouse"`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`2-exact-phrase`,children:`2. Exact Phrase`}),`
`,c.jsxs(t.p,{children:[`When `,c.jsx(t.code,{children:`findExactMatch`}),` is `,c.jsx(t.code,{children:`true`}),`, the search string is treated as a single continuous phrase. A match is found only if the `,c.jsx(t.strong,{children:`exact sequence`}),` of characters (case-insensitive) exists in the target string.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Example`}),`: Search for `,c.jsx(t.code,{children:`"gaming mouse"`}),` will match `,c.jsx(t.code,{children:`"Cool gaming mouse"`}),`, but will `,c.jsx(t.strong,{children:`not`}),` match `,c.jsx(t.code,{children:`"Mouse for gaming"`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`A nonempty query activates the matcher through `,c.jsx(t.code,{children:`SearchListItem.is()`}),`. The owner `,c.jsx(t.code,{children:`SearchList`}),` checks the minimum length `,c.jsx(t.code,{children:`limit`}),` through `,c.jsx(t.code,{children:`isSearch()`}),`. Without an active query, `,c.jsx(t.code,{children:`get()`}),` returns `,c.jsx(t.code,{children:`undefined`}),` and `,c.jsx(t.code,{children:`isSelection()`}),` returns `,c.jsx(t.code,{children:`false`}),`. `,c.jsx(t.code,{children:`get()`}),` exposes the current `,c.jsx(t.code,{children:`RegExp`}),`; normal matching uses no `,c.jsx(t.code,{children:`g`}),` flag and repeated tests have the same result. In all-words mode, queries longer than 128 characters use the `,c.jsx(t.code,{children:`/^/`}),` fallback from `,c.jsx(t.code,{children:`getSearchExp`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};