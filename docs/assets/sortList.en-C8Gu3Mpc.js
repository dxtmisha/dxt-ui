import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Arrays & Collections/sortList - Multi-column array sorting`}),`
`,c.jsx(t.h1,{id:`sortlist`,children:c.jsx(t.code,{children:`sortList`})}),`
`,c.jsxs(t.p,{children:[`A utility that sorts an array of objects or items by one or more column property paths, directions (`,c.jsx(t.code,{children:`'asc'`}),` or `,c.jsx(t.code,{children:`'desc'`}),`), or a custom comparison function. It performs locale-aware string comparisons using a cached `,c.jsx(t.code,{children:`Intl.Collator`}),` with numeric and case-insensitive sensitivity options, properly handles numbers, booleans, dates, and places `,c.jsx(t.code,{children:`null`}),` or `,c.jsx(t.code,{children:`undefined`}),` values at the end of sorted lists.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list?: T[] | null`}),` — Input array of items to sort.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sortColumns?: SortColumnItem[] | null`}),` — Array of column sorting specifications `,c.jsx(t.code,{children:`{ column: string, dir: SortDir }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`customSort?: SortFunction<T> | null`}),` — Optional custom comparison function.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`T[]`}),` — A new sorted array of items (always returns a new shallow copy).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { sortList } from '@dxtmisha/functional-basic'

const users = [
  { id: 3, category: 'A', name: 'Charlie', age: 30, createdAt: new Date('2023-01-01') },
  { id: 1, category: 'B', name: 'Alice', age: 25, createdAt: new Date('2024-05-15') },
  { id: 4, category: 'A', name: 'Alice', age: 20, createdAt: new Date('2023-08-10') },
  { id: 2, category: 'B', name: 'Bob', age: 35, createdAt: new Date('2022-12-01') }
]

// Sort by category ascending, then age descending
const sorted = sortList(users, [
  { column: 'category', dir: 'asc' },
  { column: 'age', dir: 'desc' }
])

console.log(sorted.map(user => user.id)) // [3, 4, 2, 1]
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};