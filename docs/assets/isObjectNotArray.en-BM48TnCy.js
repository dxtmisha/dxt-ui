import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isObjectNotArray - Strict object verification`}),`
`,l.jsx(t.h1,{id:`isobjectnotarray`,children:l.jsx(t.code,{children:`isObjectNotArray`})}),`
`,l.jsx(t.p,{children:`A high-performance type guard utility that determines whether a provided value is an object while strictly excluding JavaScript arrays.`}),`
`,l.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Strict Array Exclusion`}),` — Combines `,l.jsx(t.code,{children:`isObject(value)`}),` with `,l.jsx(t.code,{children:`!isArray(value)`}),` to filter out arrays, overcoming the JavaScript limitation where `,l.jsx(t.code,{children:`typeof [] === 'object'`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Broad Object Support`}),` — Accurately identifies plain objects (`,l.jsx(t.code,{children:`{}`}),`), null-prototype dictionaries (`,l.jsx(t.code,{children:`Object.create(null)`}),`), class instances, and built-in objects (`,l.jsx(t.code,{children:`Date`}),`, `,l.jsx(t.code,{children:`RegExp`}),`, `,l.jsx(t.code,{children:`Map`}),`, `,l.jsx(t.code,{children:`Set`}),`, `,l.jsx(t.code,{children:`Error`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Array-like & TypedArray Handling`}),` — Recognizes array-like objects (such as `,l.jsx(t.code,{children:`arguments`}),` or `,l.jsx(t.code,{children:`{ length: 2 }`}),`) and `,l.jsx(t.code,{children:`TypedArray`}),` instances (`,l.jsx(t.code,{children:`Uint8Array`}),`) as objects, since they are not true JavaScript Array instances.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Proxy Robustness`}),` — Correctly treats `,l.jsx(t.code,{children:`Proxy`}),` around objects as `,l.jsx(t.code,{children:`true`}),` and `,l.jsx(t.code,{children:`Proxy`}),` around arrays as `,l.jsx(t.code,{children:`false`}),` in compliance with ECMAScript Proxy standards.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`TypeScript Type Guard`}),` — Narrows `,l.jsx(t.code,{children:`unknown`}),` to `,l.jsx(t.code,{children:`Record<string, unknown>`}),` and excludes mutable and readonly arrays from known unions.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Safe Against Falsy & Primitive Inputs`}),` — Gracefully returns `,l.jsx(t.code,{children:`false`}),` for `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`, `,l.jsx(t.code,{children:`0`}),`, `,l.jsx(t.code,{children:`false`}),`, `,l.jsx(t.code,{children:`NaN`}),`, empty strings, numbers, booleans, symbols, and functions.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Pure & Isomorphic`}),` — Stateless, side-effect-free, and safe for server-side rendering (SSR/SSG).`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value: T`}),` — The value to check.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`boolean`}),` — Returns `,l.jsx(t.code,{children:`true`}),` for objects other than arrays and `,l.jsx(t.code,{children:`null`}),`. The predicate preserves known object types.`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { isObjectNotArray } from '@dxtmisha/functional-basic'

// 1. Plain objects and null-prototype dictionaries
isObjectNotArray({ id: 1, name: 'Alice' }) // true
isObjectNotArray(Object.create(null))       // true

// 2. Class instances and built-in objects
class User {}
isObjectNotArray(new User())                // true
isObjectNotArray(new Date())                // true
isObjectNotArray(new Map())                 // true
isObjectNotArray(/regex/)                   // true

// 3. Strict array exclusion (arrays return false)
isObjectNotArray([])                        // false
isObjectNotArray([1, 2, 3])                 // false
isObjectNotArray(new Array(5))              // false

// 4. Primitives, nullish, and falsy values
isObjectNotArray(null)                      // false
isObjectNotArray(undefined)                 // false
isObjectNotArray(0)                         // false
isObjectNotArray(false)                     // false
isObjectNotArray('')                        // false
isObjectNotArray('string')                  // false
isObjectNotArray(123)                       // false

// 5. Functions are excluded
isObjectNotArray(() => {})                  // false
isObjectNotArray(function named() {})       // false
isObjectNotArray(User)                      // false

// 6. TypeScript type narrowing (Type Guard)
function processItem(item: string | number[] | { title: string }) {
if (isObjectNotArray(item)) {
  // TypeScript safely narrows item to { title: string }
  console.log(item.title)
}
}
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};