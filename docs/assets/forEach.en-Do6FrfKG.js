import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Arrays & Collections/forEach - Iterate over a collection (Array, Object, Map, Set)`}),`
`,c.jsx(n.h1,{id:`foreach`,children:c.jsx(n.code,{children:`forEach`})}),`
`,c.jsxs(n.p,{children:[`The function performs the specified function once for each element in the collection (`,c.jsx(n.code,{children:`Array`}),`, `,c.jsx(n.code,{children:`Object`}),`, `,c.jsx(n.code,{children:`Map`}),`, `,c.jsx(n.code,{children:`Set`}),`) and returns an array with the results of executing the function (omitting `,c.jsx(n.code,{children:`undefined`}),` values unless `,c.jsx(n.code,{children:`saveUndefined`}),` is `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: D`}),` — Object or collection for iteration (`,c.jsx(n.code,{children:`D extends ForEachData<T> = readonly T[] | Record<string, T> | Map<unknown, T> | Set<T>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (item: T, key: K, collection: D) => R`}),` — A callback function executed for each element (`,c.jsx(n.code,{children:`key`}),` is of type `,c.jsx(n.code,{children:`number`}),` for arrays, `,c.jsx(n.code,{children:`string`}),` for objects, `,c.jsx(n.code,{children:`K`}),` for `,c.jsx(n.code,{children:`Map`}),`, and `,c.jsx(n.code,{children:`S`}),` for `,c.jsx(n.code,{children:`Set`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`saveUndefined?: S`}),` — If `,c.jsx(n.code,{children:`true`}),`, preserves `,c.jsx(n.code,{children:`undefined`}),` return values in the resulting array (filtered out by default).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`ForEachReturn<R, S>`}),` (`,c.jsx(n.code,{children:`(S extends true ? R : Exclude<R, undefined>)[]`}),`) — an array with the results of executing the function. When `,c.jsx(n.code,{children:`saveUndefined: false`}),` (or omitted), the type automatically excludes `,c.jsx(n.code,{children:`undefined`}),` (`,c.jsx(n.code,{children:`Exclude<R, undefined>[]`}),`). When `,c.jsx(n.code,{children:`saveUndefined: true`}),`, the return type preserves `,c.jsx(n.code,{children:`undefined`}),` (`,c.jsx(n.code,{children:`(R | undefined)[]`}),`).`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsx(n.p,{children:`The function is a universal utility for iterating, transforming, and filtering diverse data structures simultaneously in a single O(N) pass.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Features:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Collection Support`}),` — natively works with `,c.jsx(n.code,{children:`Array`}),`, `,c.jsx(n.code,{children:`Map`}),`, `,c.jsx(n.code,{children:`Set`}),`, and dictionary objects (`,c.jsx(n.code,{children:`Record<string, T>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Result Collection (filterMap / compactMap)`}),` — unlike standard `,c.jsx(n.code,{children:`Array.prototype.forEach`}),`, this function collects returned values into a new array similarly to `,c.jsx(n.code,{children:`map`}),`, but without allocating intermediate arrays.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Smart Undefined Filtering`}),` — by default, all `,c.jsx(n.code,{children:`undefined`}),` values (e.g., when the callback returns nothing or explicit `,c.jsx(n.code,{children:`undefined`}),`) are filtered out of the resulting array, and the return type narrows to `,c.jsx(n.code,{children:`Exclude<R, undefined>[]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`saveUndefined Parameter`}),` — passing `,c.jsx(n.code,{children:`true`}),` as the third argument retains all values, including `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Argument Contract`}),` — all callbacks receive `,c.jsx(n.code,{children:`(item, key, collection)`}),`. For `,c.jsx(n.code,{children:`Set`}),`, the item itself is supplied as the key (`,c.jsx(n.code,{children:`item`}),`), matching ECMAScript standard behavior.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Length Mutation Guard`}),` — array length is cached prior to the loop, preventing infinite cycles if elements are pushed during iteration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Object Integrity`}),` — object property traversal utilizes `,c.jsx(n.code,{children:`for...in`}),` with native `,c.jsx(n.code,{children:`Object.hasOwn`}),` guards, skipping prototype properties and avoiding temporary key array allocations.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { forEach } from '@dxtmisha/functional-basic'

// 1. Array
const numbers = [1, 2, 3, 4]
const evens = forEach(numbers, item => (item % 2 === 0 ? item * 10 : undefined))
// [20, 40]

// 2. Object / Record
const user = { name: 'Alice', role: 'admin', age: 25 }
const pairs = forEach(user, (value, key) => \`\${key}=\${value}\`)
// ['name=Alice', 'role=admin', 'age=25']

// 3. Map
const map = new Map([['first', 10], ['second', 20]])
const mapResults = forEach(map, (value, key) => \`\${key}:\${value}\`)
// ['first:10', 'second:20']

// 4. Set
const set = new Set(['apple', 'banana'])
const setUpper = forEach(set, item => item.toUpperCase())
// ['APPLE', 'BANANA']

// 5. Preserving undefined (saveUndefined: true)
const withUndefined = forEach([1, 2, 3], item => (item % 2 === 0 ? item : undefined), true)
// [undefined, 2, undefined]
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};