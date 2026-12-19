import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isObjectNotArray - Strict object verification`}),`
`,l.jsx(n.h1,{id:`isobjectnotarray`,children:l.jsx(n.code,{children:`isObjectNotArray`})}),`
`,l.jsx(n.p,{children:`A high-performance type guard utility that determines whether a provided value is an object while strictly excluding JavaScript arrays.`}),`
`,l.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Strict Array Exclusion`}),` — Combines `,l.jsx(n.code,{children:`isObject(value)`}),` with `,l.jsx(n.code,{children:`!isArray(value)`}),` to filter out arrays, overcoming the JavaScript limitation where `,l.jsx(n.code,{children:`typeof [] === 'object'`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Broad Object Support`}),` — Accurately identifies plain objects (`,l.jsx(n.code,{children:`{}`}),`), null-prototype dictionaries (`,l.jsx(n.code,{children:`Object.create(null)`}),`), class instances, and built-in objects (`,l.jsx(n.code,{children:`Date`}),`, `,l.jsx(n.code,{children:`RegExp`}),`, `,l.jsx(n.code,{children:`Map`}),`, `,l.jsx(n.code,{children:`Set`}),`, `,l.jsx(n.code,{children:`Error`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Array-like & TypedArray Handling`}),` — Recognizes array-like objects (such as `,l.jsx(n.code,{children:`arguments`}),` or `,l.jsx(n.code,{children:`{ length: 2 }`}),`) and `,l.jsx(n.code,{children:`TypedArray`}),` instances (`,l.jsx(n.code,{children:`Uint8Array`}),`) as objects, since they are not true JavaScript Array instances.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Proxy Robustness`}),` — Correctly treats `,l.jsx(n.code,{children:`Proxy`}),` around objects as `,l.jsx(n.code,{children:`true`}),` and `,l.jsx(n.code,{children:`Proxy`}),` around arrays as `,l.jsx(n.code,{children:`false`}),` in compliance with ECMAScript Proxy standards.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`TypeScript Type Guard`}),` — Narrows `,l.jsx(n.code,{children:`unknown`}),` to `,l.jsx(n.code,{children:`Record<string, unknown>`}),` and excludes mutable and readonly arrays from known unions.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Safe Against Falsy & Primitive Inputs`}),` — Gracefully returns `,l.jsx(n.code,{children:`false`}),` for `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`, `,l.jsx(n.code,{children:`0`}),`, `,l.jsx(n.code,{children:`false`}),`, `,l.jsx(n.code,{children:`NaN`}),`, empty strings, numbers, booleans, symbols, and functions.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Pure & Isomorphic`}),` — Stateless, side-effect-free, and safe for server-side rendering (SSR/SSG).`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value: T`}),` — The value to check.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`boolean`}),` — Returns `,l.jsx(n.code,{children:`true`}),` for objects other than arrays and `,l.jsx(n.code,{children:`null`}),`. The predicate preserves known object types.`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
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
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};