import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Objects/hasKey - Check if object has own property key`}),`
`,l.jsx(t.h1,{id:`haskey`,children:l.jsx(t.code,{children:`hasKey`})}),`
`,l.jsx(t.p,{children:`A high-performance type guard utility that determines whether a specified property exists directly on an object or function as an own property.`}),`
`,l.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Prototype Pollution Defense`}),` — Strictly checks own properties via native `,l.jsx(t.code,{children:`Object.hasOwn`}),`, preventing false positives on prototype chain properties (`,l.jsx(t.code,{children:`toString`}),`, `,l.jsx(t.code,{children:`valueOf`}),`, `,l.jsx(t.code,{children:`constructor`}),`, `,l.jsx(t.code,{children:`__proto__`}),`, `,l.jsx(t.code,{children:`hasOwnProperty`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Null-Prototype Object Support`}),` — Completely safe with dictionaries created via `,l.jsx(t.code,{children:`Object.create(null)`}),`, which do not inherit `,l.jsx(t.code,{children:`Object.prototype.hasOwnProperty`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Falsy & Primitive Safe`}),` — Never throws runtime exceptions on `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`, strings, numbers, booleans, symbols, or BigInt values, returning `,l.jsx(t.code,{children:`false`}),` instead.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Comprehensive Key Types`}),` — Supports string keys, numeric indices, symbols, and Unicode/multilingual property names.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`TypeScript Type Guard`}),` — Narrows candidate objects at compile time via `,l.jsx(t.code,{children:`object is T & Record<K, unknown>`}),`, enabling safe property access without type assertions.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Functions & Complex Objects`}),` — Correctly verifies custom properties attached to functions, class instances, frozen objects, and non-enumerable properties.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Pure & Isomorphic`}),` — Stateless, side-effect-free, and safe for server-side rendering (SSR/SSG).`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`object: unknown`}),` — The object, function, or value of any type to check.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`key: K`}),` (`,l.jsx(t.code,{children:`K extends PropertyKey = PropertyKey`}),`) — The property key to verify (`,l.jsx(t.code,{children:`string | number | symbol`}),`).`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`boolean`}),` (`,l.jsx(t.code,{children:`object is T & Record<K, unknown>`}),`) — Returns `,l.jsx(t.code,{children:`true`}),` if the key is an own property directly attached to the target object; otherwise `,l.jsx(t.code,{children:`false`}),`. Acts as a TypeScript type guard narrowing the target type.`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};