import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/functional-basic/Functions/Objects/hasKey - Check if object has own property key`}),`
`,l.jsx(n.h1,{id:`haskey`,children:l.jsx(n.code,{children:`hasKey`})}),`
`,l.jsx(n.p,{children:`A high-performance type guard utility that determines whether a specified property exists directly on an object or function as an own property.`}),`
`,l.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Prototype Pollution Defense`}),` — Strictly checks own properties via native `,l.jsx(n.code,{children:`Object.hasOwn`}),`, preventing false positives on prototype chain properties (`,l.jsx(n.code,{children:`toString`}),`, `,l.jsx(n.code,{children:`valueOf`}),`, `,l.jsx(n.code,{children:`constructor`}),`, `,l.jsx(n.code,{children:`__proto__`}),`, `,l.jsx(n.code,{children:`hasOwnProperty`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Null-Prototype Object Support`}),` — Completely safe with dictionaries created via `,l.jsx(n.code,{children:`Object.create(null)`}),`, which do not inherit `,l.jsx(n.code,{children:`Object.prototype.hasOwnProperty`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Falsy & Primitive Safe`}),` — Never throws runtime exceptions on `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`, strings, numbers, booleans, symbols, or BigInt values, returning `,l.jsx(n.code,{children:`false`}),` instead.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Comprehensive Key Types`}),` — Supports string keys, numeric indices, symbols, and Unicode/multilingual property names.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`TypeScript Type Guard`}),` — Narrows candidate objects at compile time via `,l.jsx(n.code,{children:`object is T & Record<K, unknown>`}),`, enabling safe property access without type assertions.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Functions & Complex Objects`}),` — Correctly verifies custom properties attached to functions, class instances, frozen objects, and non-enumerable properties.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Pure & Isomorphic`}),` — Stateless, side-effect-free, and safe for server-side rendering (SSR/SSG).`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`object: unknown`}),` — The object, function, or value of any type to check.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`key: K`}),` (`,l.jsx(n.code,{children:`K extends PropertyKey = PropertyKey`}),`) — The property key to verify (`,l.jsx(n.code,{children:`string | number | symbol`}),`).`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`boolean`}),` (`,l.jsx(n.code,{children:`object is T & Record<K, unknown>`}),`) — Returns `,l.jsx(n.code,{children:`true`}),` if the key is an own property directly attached to the target object; otherwise `,l.jsx(n.code,{children:`false`}),`. Acts as a TypeScript type guard narrowing the target type.`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { hasKey } from '@dxtmisha/functional-basic'

// 1. Basic object property check
const user = { name: 'Alice', age: 30 }
hasKey(user, 'name')                   // true
hasKey(user, 'email')                  // false

// 2. Prototype pollution guard (inherited properties return false)
hasKey({}, 'toString')                 // false
hasKey({}, 'valueOf')                  // false
hasKey({}, 'constructor')              // false
hasKey({}, '__proto__')                // false

// Explicitly overridden own properties return true
hasKey({ toString: 'custom' }, 'toString') // true

// 3. Null-prototype dictionaries (Object.create(null))
const dict = Object.create(null)
dict.item = 'value'
hasKey(dict, 'item')                   // true
hasKey(dict, 'missing')                // false
hasKey(dict, 'toString')               // false

// 4. Safe against nullish values and primitives
hasKey(null, 'foo')                    // false
hasKey(undefined, 'foo')               // false
hasKey(123, 'toString')                // false
hasKey('string', 0)                    // false
hasKey(false, 'valueOf')               // false

// 5. Symbol keys and numeric array indices
const sym = Symbol('secret')
hasKey({ [sym]: 42 }, sym)             // true
hasKey(['a', 'b', 'c'], 0)             // true
hasKey(['a', 'b', 'c'], 10)            // false
hasKey(['a', 'b', 'c'], 'length')      // true

// 6. Non-enumerable own properties and frozen objects
const target = Object.freeze({ key: 'val' })
hasKey(target, 'key')                  // true

// 7. TypeScript type narrowing (Type Guard)
function processData(data: unknown) {
if (hasKey(data, 'title')) {
  // TypeScript safely narrows data to include title
  console.log(data.title)
}
}
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};