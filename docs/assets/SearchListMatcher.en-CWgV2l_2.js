import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/SearchListMatcher - Search Matcher Logic`}),`
`,c.jsx(n.h1,{id:`searchlistmatcher-class`,children:`SearchListMatcher Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`SearchListMatcher`}),` class is responsible for the core matching logic. It converts the current search string into a regular expression and provides methods to check if various data values match that expression.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic RegExp Generation`}),` — builds the matcher in the constructor; call `,c.jsx(n.code,{children:`update()`}),` after changing the search term or options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Search Modes`}),` — supports both standard partial matching and exact match modes based on `,c.jsx(n.code,{children:`SearchListOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Efficient Testing`}),` — uses high-performance regular expression testing to identify matches in the data.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`SearchListMatcher(item, options)`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: SearchListItem`}),` — the search item state containing the value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: SearchListOptions`}),` — configuration options (e.g., `,c.jsx(n.code,{children:`findExactMatch`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { SearchListMatcher, SearchListItem, SearchListOptions } from '@dxtmisha/functional-basic'

const options = new SearchListOptions({ findExactMatch: false })
const item = new SearchListItem('admin', options)
const matcher = new SearchListMatcher(item, options)

console.log(matcher.isSelection('System Administrator')) // true
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Checks if the inner regular expression matcher is initialized.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSelection(value: string): boolean`}),` — Checks if the given value matches the current search expression.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): RegExp | undefined`}),` — Returns the current regular expression instance.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update(): void`}),` — Re-initializes the matcher based on the current state of the search item and options.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`search-modes`,children:`Search Modes`}),`
`,c.jsxs(n.p,{children:[`The class supports two main matching modes, controlled by the `,c.jsx(n.code,{children:`findExactMatch`}),` option in `,c.jsx(n.code,{children:`SearchListOptions`}),`:`]}),`
`,c.jsx(n.h3,{id:`1-contains-all-words-default`,children:`1. Contains All Words (Default)`}),`
`,c.jsxs(n.p,{children:[`When `,c.jsx(n.code,{children:`findExactMatch`}),` is `,c.jsx(n.code,{children:`false`}),`, the search string is split into individual words. A match is found only if `,c.jsx(n.strong,{children:`every word`}),` is present in the target string, regardless of their order.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Example`}),`: Search for `,c.jsx(n.code,{children:`"gaming mouse"`}),` will match `,c.jsx(n.code,{children:`"Mouse for Gaming"`}),` and `,c.jsx(n.code,{children:`"Gaming Pro Mouse"`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`2-exact-phrase`,children:`2. Exact Phrase`}),`
`,c.jsxs(n.p,{children:[`When `,c.jsx(n.code,{children:`findExactMatch`}),` is `,c.jsx(n.code,{children:`true`}),`, the search string is treated as a single continuous phrase. A match is found only if the `,c.jsx(n.strong,{children:`exact sequence`}),` of characters (case-insensitive) exists in the target string.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Example`}),`: Search for `,c.jsx(n.code,{children:`"gaming mouse"`}),` will match `,c.jsx(n.code,{children:`"Cool gaming mouse"`}),`, but will `,c.jsx(n.strong,{children:`not`}),` match `,c.jsx(n.code,{children:`"Mouse for gaming"`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`A nonempty query activates the matcher through `,c.jsx(n.code,{children:`SearchListItem.is()`}),`. The owner `,c.jsx(n.code,{children:`SearchList`}),` checks the minimum length `,c.jsx(n.code,{children:`limit`}),` through `,c.jsx(n.code,{children:`isSearch()`}),`. Without an active query, `,c.jsx(n.code,{children:`get()`}),` returns `,c.jsx(n.code,{children:`undefined`}),` and `,c.jsx(n.code,{children:`isSelection()`}),` returns `,c.jsx(n.code,{children:`false`}),`. `,c.jsx(n.code,{children:`get()`}),` exposes the current `,c.jsx(n.code,{children:`RegExp`}),`; normal matching uses no `,c.jsx(n.code,{children:`g`}),` flag and repeated tests have the same result. In all-words mode, queries longer than 128 characters use the `,c.jsx(n.code,{children:`/^/`}),` fallback from `,c.jsx(n.code,{children:`getSearchExp`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};