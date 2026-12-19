import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/functional-basic/Functions/Arrays & Collections/arrFill - Create an array filled with a value`}),`
`,l.jsx(n.h1,{id:`arrfill`,children:l.jsx(n.code,{children:`arrFill`})}),`
`,l.jsx(n.p,{children:`A high-performance utility that generates and returns a dense array of a specified size populated with identical values or references.`}),`
`,l.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Fast-Path $O(n)$ Native Allocation`}),` — Utilizes the engine's built-in `,l.jsx(n.code,{children:`Array(count).fill(value)`}),` for instantaneous contiguous memory allocation and population.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Dense Array Guarantee`}),` — Unlike `,l.jsx(n.code,{children:`new Array(count)`}),` which produces sparse "holey" arrays that skip callback execution, `,l.jsx(n.code,{children:`arrFill`}),` guarantees a dense array where every slot is initialized and iterated by `,l.jsx(n.code,{children:`.map()`}),`, `,l.jsx(n.code,{children:`.filter()`}),`, `,l.jsx(n.code,{children:`.forEach()`}),`, and `,l.jsx(n.code,{children:`for...of`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Reference Sharing`}),` — When populated with non-primitive types (objects, arrays, functions), all slots reference the same underlying instance, minimizing memory overhead for static placeholders, skeletons, and mock datasets.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Strict TypeScript Typing`}),` — Preserves the generic type parameter `,l.jsx(n.code,{children:`T`}),`, returning a strongly-typed `,l.jsx(n.code,{children:`T[]`}),` without widening or requiring manual type casting.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Boundary & Validation Safety`}),` — Cleanly returns an empty array `,l.jsx(n.code,{children:`[]`}),` when `,l.jsx(n.code,{children:`count === 0`}),`, and strictly adheres to ECMAScript standard `,l.jsx(n.code,{children:`RangeError`}),` on invalid lengths (negative numbers, floats, `,l.jsx(n.code,{children:`NaN`}),`, `,l.jsx(n.code,{children:`Infinity`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Pure & Isomorphic`}),` — Completely side-effect-free, stateless, and safe for server-side rendering (SSR/SSG).`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value: T`}),` — The value or object reference to fill each slot of the array with.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`count: number`}),` — The number of elements to populate in the resulting array.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`T[]`}),` — A dense array of length `,l.jsx(n.code,{children:`count`}),` containing the specified value in every element.`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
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
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};