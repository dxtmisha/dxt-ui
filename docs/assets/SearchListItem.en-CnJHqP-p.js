import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/SearchListItem - Search Item Management`}),`
`,c.jsx(t.h1,{id:`searchlistitem-class`,children:`SearchListItem Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`SearchListItem`}),` class represents the current state of a single search input. It manages the value being searched and determines whether a search operation should be triggered based on configured options.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Value Management`}),` — provides easy methods to get and set the search string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Activation Logic`}),` — determines if a search should be triggered based on the length of the search string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type Safety`}),` — includes type guards to verify if the value is non-empty.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the `,c.jsx(t.code,{children:`SearchListItem(value, options)`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string | undefined`}),` — the initial search value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: SearchListOptions`}),` — an instance of `,c.jsx(t.code,{children:`SearchListOptions`}),` to provide the search limit.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { SearchListItem, SearchListOptions } from '@dxtmisha/functional-basic'

const options = new SearchListOptions({ limit: 3 })
const item = new SearchListItem('he', options)

console.log(item.isSearch()) // false (length < 3)
item.set('hello')
console.log(item.isSearch()) // true (length >= 3)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Checks if the current value is not empty or undefined.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSearch(): boolean`}),` — Checks if a search should be performed (value exists AND length >= limit).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): string`}),` — Returns the current search value as a string.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration-setters`,children:`Configuration (Setters)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(value?: string): this`}),` — Sets a new search value and returns the current instance.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`is()`}),` and `,c.jsx(t.code,{children:`isSearch()`}),` inspect the trimmed string; `,c.jsx(t.code,{children:`get()`}),` preserves the original outer whitespace. The `,c.jsx(t.code,{children:`limit`}),` uses UTF-16 units (`,c.jsx(t.code,{children:`String.length`}),`). Changes to the shared `,c.jsx(t.code,{children:`SearchListOptions`}),` are read on the next check. Calling `,c.jsx(t.code,{children:`set()`}),` without an argument resets the value to undefined.`]}),`
`,c.jsx(t.h2,{id:`search-activation`,children:`Search Activation`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`SearchListItem`}),` class acts as a filter that determines whether the search system should start processing data. This is handled by the `,c.jsx(t.code,{children:`isSearch()`}),` method, which uses the `,c.jsx(t.code,{children:`limit`}),` option from `,c.jsx(t.code,{children:`SearchListOptions`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Minimum Length (`,c.jsx(t.code,{children:`limit`}),`)`]}),`: A search is only considered active if the number of characters in the search string is greater than or equal to the defined limit.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Default Behavior`}),`: By default, the limit is set to `,c.jsx(t.code,{children:`2`}),`. This means searching for `,c.jsx(t.code,{children:`"a"`}),` will not trigger a match, but `,c.jsx(t.code,{children:`"ad"`}),` or `,c.jsx(t.code,{children:`"admin"`}),` will.`]}),`
`]}),`
`,c.jsx(t.p,{children:`This logic helps prevent unnecessary computations and "noisy" results when the user has only typed a single character.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};