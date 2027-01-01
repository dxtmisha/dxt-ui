import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isFunction - Check if value is a function`}),`
`,l.jsx(t.h1,{id:`isfunction`,children:l.jsx(t.code,{children:`isFunction`})}),`
`,l.jsx(t.p,{children:`A type guard that recognizes function objects, including ordinary functions, class constructors, and functions from other realms.`}),`
`,l.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Runtime Check`}),` — Uses `,l.jsx(t.code,{children:`typeof callback === 'function'`}),` without traversing the prototype chain.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Cross-Realm & Iframe Support`}),` — Accurately identifies functions originating from separate window realms, iframes, and VM contexts where `,l.jsx(t.code,{children:`instanceof Function`}),` would otherwise fail due to distinct prototype trees.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Comprehensive Callable Support`}),` — Recognizes all executable constructs: standard functions, arrow functions, async functions, generator functions, ES6 classes, built-in constructors (`,l.jsx(t.code,{children:`Date`}),`, `,l.jsx(t.code,{children:`Array`}),`, `,l.jsx(t.code,{children:`Function`}),`), bound functions, and Proxy-wrapped callables.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`TypeScript Type Guard`}),` — Preserves known call or constructor signatures when narrowing a union, and narrows `,l.jsx(t.code,{children:`unknown`}),` or `,l.jsx(t.code,{children:`any`}),` to `,l.jsx(t.code,{children:`FunctionAnyType`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Safe Against Falsy & Non-Callable Inputs`}),` — Gracefully returns `,l.jsx(t.code,{children:`false`}),` for `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`, `,l.jsx(t.code,{children:`0`}),`, `,l.jsx(t.code,{children:`false`}),`, `,l.jsx(t.code,{children:`NaN`}),`, empty strings, arrays, regexes, plain objects, and objects with callable mimics.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Pure & Isomorphic`}),` — Stateless, side-effect-free, and safe for server-side rendering (SSR/SSG).`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`callback: T`}),` — The value to check.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`boolean`}),` — Returns `,l.jsx(t.code,{children:`true`}),` for function objects (narrowing `,l.jsx(t.code,{children:`callback`}),` to its callable/constructor type or `,l.jsx(t.code,{children:`FunctionAnyType`}),`) and `,l.jsx(t.code,{children:`false`}),` for other values.`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { isFunction } from '@dxtmisha/functional-basic'

// 1. Standard, arrow, and async functions
isFunction(function regular() {})        // true
isFunction(() => 'arrow')                // true
isFunction(async () => 'async')          // true
isFunction(function* generator() {})     // true

// 2. ES6 classes and built-in constructors
class MyService {}
isFunction(MyService)                    // true
isFunction(Date)                         // true
isFunction(Array)                        // true
isFunction(Math.max)                     // true

// 3. Bound functions and Proxy wrappers
const greet = (name: string) => \`Hello, \${name}!\`
const boundGreet = greet.bind(null, 'Alice')
const proxiedGreet = new Proxy(greet, {})

isFunction(boundGreet)                   // true
isFunction(proxiedGreet)                 // true

// 4. Non-callable objects, arrays, and class instances
isFunction({})                           // false
isFunction(new MyService())              // false
isFunction([() => {}])                   // false
isFunction(/regex/)                      // false
isFunction({ call: () => {} })           // false

// 5. Primitives and falsy values
isFunction(null)                         // false
isFunction(undefined)                    // false
isFunction(0)                            // false
isFunction(false)                        // false
isFunction('function() {}')              // false

// 6. TypeScript type narrowing
function execute(handler: string | (() => number)): number {
if (isFunction(handler)) {
  // TypeScript narrows handler to () => number
  return handler()
}

return Number(handler)
}
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};