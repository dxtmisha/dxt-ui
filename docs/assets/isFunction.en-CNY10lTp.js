import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isFunction - Check if value is a function`}),`
`,l.jsx(n.h1,{id:`isfunction`,children:l.jsx(n.code,{children:`isFunction`})}),`
`,l.jsx(n.p,{children:`A type guard that recognizes function objects, including ordinary functions, class constructors, and functions from other realms.`}),`
`,l.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Runtime Check`}),` — Uses `,l.jsx(n.code,{children:`typeof callback === 'function'`}),` without traversing the prototype chain.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Cross-Realm & Iframe Support`}),` — Accurately identifies functions originating from separate window realms, iframes, and VM contexts where `,l.jsx(n.code,{children:`instanceof Function`}),` would otherwise fail due to distinct prototype trees.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Comprehensive Callable Support`}),` — Recognizes all executable constructs: standard functions, arrow functions, async functions, generator functions, ES6 classes, built-in constructors (`,l.jsx(n.code,{children:`Date`}),`, `,l.jsx(n.code,{children:`Array`}),`, `,l.jsx(n.code,{children:`Function`}),`), bound functions, and Proxy-wrapped callables.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`TypeScript Type Guard`}),` — Preserves known call or constructor signatures when narrowing a union, and narrows `,l.jsx(n.code,{children:`unknown`}),` or `,l.jsx(n.code,{children:`any`}),` to `,l.jsx(n.code,{children:`FunctionAnyType`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Safe Against Falsy & Non-Callable Inputs`}),` — Gracefully returns `,l.jsx(n.code,{children:`false`}),` for `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`, `,l.jsx(n.code,{children:`0`}),`, `,l.jsx(n.code,{children:`false`}),`, `,l.jsx(n.code,{children:`NaN`}),`, empty strings, arrays, regexes, plain objects, and objects with callable mimics.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Pure & Isomorphic`}),` — Stateless, side-effect-free, and safe for server-side rendering (SSR/SSG).`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`callback: T`}),` — The value to check.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`boolean`}),` — Returns `,l.jsx(n.code,{children:`true`}),` for function objects (narrowing `,l.jsx(n.code,{children:`callback`}),` to its callable/constructor type or `,l.jsx(n.code,{children:`FunctionAnyType`}),`) and `,l.jsx(n.code,{children:`false`}),` for other values.`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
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
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};