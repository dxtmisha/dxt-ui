import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Arrays & Collections/sortList - Multi-column array sorting`}),`
`,c.jsx(n.h1,{id:`sortlist`,children:c.jsx(n.code,{children:`sortList`})}),`
`,c.jsxs(n.p,{children:[`A utility that sorts an array of objects or items by one or more column property paths, directions (`,c.jsx(n.code,{children:`'asc'`}),` or `,c.jsx(n.code,{children:`'desc'`}),`), or a custom comparison function. It performs locale-aware string comparisons using a cached `,c.jsx(n.code,{children:`Intl.Collator`}),` with numeric and case-insensitive sensitivity options, properly handles numbers, booleans, dates, and places `,c.jsx(n.code,{children:`null`}),` or `,c.jsx(n.code,{children:`undefined`}),` values at the end of sorted lists.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: T[] | null`}),` — Input array of items to sort.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sortColumns?: SortColumnItem[] | null`}),` — Array of column sorting specifications `,c.jsx(n.code,{children:`{ column: string, dir: SortDir }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`customSort?: SortFunction<T> | null`}),` — Optional custom comparison function.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`T[]`}),` — A new sorted array of items (always returns a new shallow copy).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { sortList } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};