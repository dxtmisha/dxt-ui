import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/functional-basic/Functions/Objects/hasKeys - Check if object has own properties`}),`
`,l.jsx(n.h1,{id:`haskeys`,children:l.jsx(n.code,{children:`hasKeys`})}),`
`,l.jsx(n.p,{children:`A type guard utility that determines whether an object or function contains at least one own enumerable string-keyed property. Symbol keys, non-enumerable properties, and inherited properties are excluded.`}),`
`,l.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Short-circuit Evaluation`}),` — Terminates immediately upon detecting the first own enumerable string-keyed property, avoiding the intermediate array created by `,l.jsx(n.code,{children:`Object.keys()`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Own Properties Only`}),` — Uses `,l.jsx(n.code,{children:`Object.hasOwn`}),` to ignore inherited properties. An enumerable own property named `,l.jsx(n.code,{children:`toString`}),`, `,l.jsx(n.code,{children:`valueOf`}),`, or `,l.jsx(n.code,{children:`constructor`}),` is counted normally.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Null-prototype Object Support`}),` — Safely handles dictionary objects created via `,l.jsx(n.code,{children:`Object.create(null)`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Safe Handling of Primitives`}),` — Safely returns `,l.jsx(n.code,{children:`false`}),` when receiving `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`, numbers, strings, or other primitives without throwing runtime errors.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`TypeScript Type Narrowing`}),` — Acts as a type guard predicate `,l.jsx(n.code,{children:`object is T`}),`, narrowing `,l.jsx(n.code,{children:`unknown`}),` to a populated object type.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`SSR-Isomorphic`}),` — Pure functional utility with zero dependencies on DOM or browser globals.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`object: unknown`}),` — The object or value of any type to inspect.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`boolean`}),` (`,l.jsx(n.code,{children:`object is T`}),`) — Returns `,l.jsx(n.code,{children:`true`}),` if an object or function has at least one own enumerable string-keyed property, otherwise `,l.jsx(n.code,{children:`false`}),`. A function without custom enumerable properties and an empty array both return `,l.jsx(n.code,{children:`false`}),`.`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { hasKeys } from '@dxtmisha/functional-basic'

// 1. Basic objects
hasKeys({ name: 'Alice' }) // true
hasKeys({})                // false

// 2. Falsy property values
hasKeys({ count: 0 })      // true
hasKeys({ flag: false })   // true
hasKeys({ text: '' })      // true

// 3. Prototype pollution protection
hasKeys({})                // false (toString, valueOf ignored)

// 4. Safe with primitives and nullish inputs
hasKeys(null)              // false
hasKeys(undefined)         // false
hasKeys('hello')           // false
hasKeys(123)               // false
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};