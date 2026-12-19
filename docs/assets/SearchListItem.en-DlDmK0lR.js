import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/SearchListItem - Search Item Management`}),`
`,c.jsx(n.h1,{id:`searchlistitem-class`,children:`SearchListItem Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`SearchListItem`}),` class represents the current state of a single search input. It manages the value being searched and determines whether a search operation should be triggered based on configured options.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Value Management`}),` — provides easy methods to get and set the search string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Activation Logic`}),` — determines if a search should be triggered based on the length of the search string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type Safety`}),` — includes type guards to verify if the value is non-empty.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`SearchListItem(value, options)`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string | undefined`}),` — the initial search value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: SearchListOptions`}),` — an instance of `,c.jsx(n.code,{children:`SearchListOptions`}),` to provide the search limit.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { SearchListItem, SearchListOptions } from '@dxtmisha/functional-basic'

const options = new SearchListOptions({ limit: 3 })
const item = new SearchListItem('he', options)

console.log(item.isSearch()) // false (length < 3)
item.set('hello')
console.log(item.isSearch()) // true (length >= 3)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Checks if the current value is not empty or undefined.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSearch(): boolean`}),` — Checks if a search should be performed (value exists AND length >= limit).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): string`}),` — Returns the current search value as a string.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration-setters`,children:`Configuration (Setters)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(value?: string): this`}),` — Sets a new search value and returns the current instance.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`is()`}),` and `,c.jsx(n.code,{children:`isSearch()`}),` inspect the trimmed string; `,c.jsx(n.code,{children:`get()`}),` preserves the original outer whitespace. The `,c.jsx(n.code,{children:`limit`}),` uses UTF-16 units (`,c.jsx(n.code,{children:`String.length`}),`). Changes to the shared `,c.jsx(n.code,{children:`SearchListOptions`}),` are read on the next check. Calling `,c.jsx(n.code,{children:`set()`}),` without an argument resets the value to undefined.`]}),`
`,c.jsx(n.h2,{id:`search-activation`,children:`Search Activation`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`SearchListItem`}),` class acts as a filter that determines whether the search system should start processing data. This is handled by the `,c.jsx(n.code,{children:`isSearch()`}),` method, which uses the `,c.jsx(n.code,{children:`limit`}),` option from `,c.jsx(n.code,{children:`SearchListOptions`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Minimum Length (`,c.jsx(n.code,{children:`limit`}),`)`]}),`: A search is only considered active if the number of characters in the search string is greater than or equal to the defined limit.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Default Behavior`}),`: By default, the limit is set to `,c.jsx(n.code,{children:`2`}),`. This means searching for `,c.jsx(n.code,{children:`"a"`}),` will not trigger a match, but `,c.jsx(n.code,{children:`"ad"`}),` or `,c.jsx(n.code,{children:`"admin"`}),` will.`]}),`
`]}),`
`,c.jsx(n.p,{children:`This logic helps prevent unnecessary computations and "noisy" results when the user has only typed a single character.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};