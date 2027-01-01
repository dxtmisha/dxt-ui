import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Objects/hasKeys - Check if object has own properties`}),`
`,l.jsx(t.h1,{id:`haskeys`,children:l.jsx(t.code,{children:`hasKeys`})}),`
`,l.jsx(t.p,{children:`A type guard utility that determines whether an object or function contains at least one own enumerable string-keyed property. Symbol keys, non-enumerable properties, and inherited properties are excluded.`}),`
`,l.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Short-circuit Evaluation`}),` — Terminates immediately upon detecting the first own enumerable string-keyed property, avoiding the intermediate array created by `,l.jsx(t.code,{children:`Object.keys()`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Own Properties Only`}),` — Uses `,l.jsx(t.code,{children:`Object.hasOwn`}),` to ignore inherited properties. An enumerable own property named `,l.jsx(t.code,{children:`toString`}),`, `,l.jsx(t.code,{children:`valueOf`}),`, or `,l.jsx(t.code,{children:`constructor`}),` is counted normally.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Null-prototype Object Support`}),` — Safely handles dictionary objects created via `,l.jsx(t.code,{children:`Object.create(null)`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Safe Handling of Primitives`}),` — Safely returns `,l.jsx(t.code,{children:`false`}),` when receiving `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`, numbers, strings, or other primitives without throwing runtime errors.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`TypeScript Type Narrowing`}),` — Acts as a type guard predicate `,l.jsx(t.code,{children:`object is T`}),`, narrowing `,l.jsx(t.code,{children:`unknown`}),` to a populated object type.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`SSR-Isomorphic`}),` — Pure functional utility with zero dependencies on DOM or browser globals.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`object: unknown`}),` — The object or value of any type to inspect.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`boolean`}),` (`,l.jsx(t.code,{children:`object is T`}),`) — Returns `,l.jsx(t.code,{children:`true`}),` if an object or function has at least one own enumerable string-keyed property, otherwise `,l.jsx(t.code,{children:`false`}),`. A function without custom enumerable properties and an empty array both return `,l.jsx(t.code,{children:`false`}),`.`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};