import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Arrays & Collections/forEach - Iterate over a collection (Array, Object, Map, Set)`}),`
`,c.jsx(t.h1,{id:`foreach`,children:c.jsx(t.code,{children:`forEach`})}),`
`,c.jsxs(t.p,{children:[`The function performs the specified function once for each element in the collection (`,c.jsx(t.code,{children:`Array`}),`, `,c.jsx(t.code,{children:`Object`}),`, `,c.jsx(t.code,{children:`Map`}),`, `,c.jsx(t.code,{children:`Set`}),`) and returns an array with the results of executing the function (omitting `,c.jsx(t.code,{children:`undefined`}),` values unless `,c.jsx(t.code,{children:`saveUndefined`}),` is `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: D`}),` — Object or collection for iteration (`,c.jsx(t.code,{children:`D extends ForEachData<T> = readonly T[] | Record<string, T> | Map<unknown, T> | Set<T>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (item: T, key: K, collection: D) => R`}),` — A callback function executed for each element (`,c.jsx(t.code,{children:`key`}),` is of type `,c.jsx(t.code,{children:`number`}),` for arrays, `,c.jsx(t.code,{children:`string`}),` for objects, `,c.jsx(t.code,{children:`K`}),` for `,c.jsx(t.code,{children:`Map`}),`, and `,c.jsx(t.code,{children:`S`}),` for `,c.jsx(t.code,{children:`Set`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`saveUndefined?: S`}),` — If `,c.jsx(t.code,{children:`true`}),`, preserves `,c.jsx(t.code,{children:`undefined`}),` return values in the resulting array (filtered out by default).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`ForEachReturn<R, S>`}),` (`,c.jsx(t.code,{children:`(S extends true ? R : Exclude<R, undefined>)[]`}),`) — an array with the results of executing the function. When `,c.jsx(t.code,{children:`saveUndefined: false`}),` (or omitted), the type automatically excludes `,c.jsx(t.code,{children:`undefined`}),` (`,c.jsx(t.code,{children:`Exclude<R, undefined>[]`}),`). When `,c.jsx(t.code,{children:`saveUndefined: true`}),`, the return type preserves `,c.jsx(t.code,{children:`undefined`}),` (`,c.jsx(t.code,{children:`(R | undefined)[]`}),`).`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsx(t.p,{children:`The function is a universal utility for iterating, transforming, and filtering diverse data structures simultaneously in a single O(N) pass.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Features:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Collection Support`}),` — natively works with `,c.jsx(t.code,{children:`Array`}),`, `,c.jsx(t.code,{children:`Map`}),`, `,c.jsx(t.code,{children:`Set`}),`, and dictionary objects (`,c.jsx(t.code,{children:`Record<string, T>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Result Collection (filterMap / compactMap)`}),` — unlike standard `,c.jsx(t.code,{children:`Array.prototype.forEach`}),`, this function collects returned values into a new array similarly to `,c.jsx(t.code,{children:`map`}),`, but without allocating intermediate arrays.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Smart Undefined Filtering`}),` — by default, all `,c.jsx(t.code,{children:`undefined`}),` values (e.g., when the callback returns nothing or explicit `,c.jsx(t.code,{children:`undefined`}),`) are filtered out of the resulting array, and the return type narrows to `,c.jsx(t.code,{children:`Exclude<R, undefined>[]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`saveUndefined Parameter`}),` — passing `,c.jsx(t.code,{children:`true`}),` as the third argument retains all values, including `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Argument Contract`}),` — all callbacks receive `,c.jsx(t.code,{children:`(item, key, collection)`}),`. For `,c.jsx(t.code,{children:`Set`}),`, the item itself is supplied as the key (`,c.jsx(t.code,{children:`item`}),`), matching ECMAScript standard behavior.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Length Mutation Guard`}),` — array length is cached prior to the loop, preventing infinite cycles if elements are pushed during iteration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Object Integrity`}),` — object property traversal utilizes `,c.jsx(t.code,{children:`for...in`}),` with native `,c.jsx(t.code,{children:`Object.hasOwn`}),` guards, skipping prototype properties and avoiding temporary key array allocations.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { forEach } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};