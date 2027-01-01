import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Arrays & Collections/arrFill - Create an array filled with a value`}),`
`,l.jsx(t.h1,{id:`arrfill`,children:l.jsx(t.code,{children:`arrFill`})}),`
`,l.jsx(t.p,{children:`A high-performance utility that generates and returns a dense array of a specified size populated with identical values or references.`}),`
`,l.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Fast-Path $O(n)$ Native Allocation`}),` — Utilizes the engine's built-in `,l.jsx(t.code,{children:`Array(count).fill(value)`}),` for instantaneous contiguous memory allocation and population.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Dense Array Guarantee`}),` — Unlike `,l.jsx(t.code,{children:`new Array(count)`}),` which produces sparse "holey" arrays that skip callback execution, `,l.jsx(t.code,{children:`arrFill`}),` guarantees a dense array where every slot is initialized and iterated by `,l.jsx(t.code,{children:`.map()`}),`, `,l.jsx(t.code,{children:`.filter()`}),`, `,l.jsx(t.code,{children:`.forEach()`}),`, and `,l.jsx(t.code,{children:`for...of`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Reference Sharing`}),` — When populated with non-primitive types (objects, arrays, functions), all slots reference the same underlying instance, minimizing memory overhead for static placeholders, skeletons, and mock datasets.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Strict TypeScript Typing`}),` — Preserves the generic type parameter `,l.jsx(t.code,{children:`T`}),`, returning a strongly-typed `,l.jsx(t.code,{children:`T[]`}),` without widening or requiring manual type casting.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Boundary & Validation Safety`}),` — Cleanly returns an empty array `,l.jsx(t.code,{children:`[]`}),` when `,l.jsx(t.code,{children:`count === 0`}),`, and strictly adheres to ECMAScript standard `,l.jsx(t.code,{children:`RangeError`}),` on invalid lengths (negative numbers, floats, `,l.jsx(t.code,{children:`NaN`}),`, `,l.jsx(t.code,{children:`Infinity`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Pure & Isomorphic`}),` — Completely side-effect-free, stateless, and safe for server-side rendering (SSR/SSG).`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value: T`}),` — The value or object reference to fill each slot of the array with.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`count: number`}),` — The number of elements to populate in the resulting array.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`T[]`}),` — A dense array of length `,l.jsx(t.code,{children:`count`}),` containing the specified value in every element.`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { arrFill } from '@dxtmisha/functional-basic'

// 1. Primitive values (strings, numbers, booleans)
const tags = arrFill('badge', 3)
console.log(tags) // ['badge', 'badge', 'badge']

const counters = arrFill(0, 4)
console.log(counters) // [0, 0, 0, 0]

const flags = arrFill(false, 2)
console.log(flags) // [false, false]

// 2. Generating UI skeleton placeholders
const skeletonItems = arrFill({ loading: true }, 5)
console.log(skeletonItems.length) // 5

// 3. Dense iteration vs sparse arrays
const denseArray = arrFill('item', 3)
const mapped = denseArray.map((item, index) => \`\${item}-\${index}\`)
console.log(mapped) // ['item-0', 'item-1', 'item-2']

// 4. Object reference sharing
const initialConfig = { theme: 'dark' }
const configList = arrFill(initialConfig, 2)
console.log(configList[0] === configList[1]) // true (same reference)

// 5. Boundary cases
const emptyList = arrFill('none', 0)
console.log(emptyList) // []
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};