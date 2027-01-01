import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Async & Timers/executeFunction - Execute function or return value`}),`
`,l.jsx(t.h1,{id:`executefunction`,children:l.jsx(t.code,{children:`executeFunction`})}),`
`,l.jsx(t.p,{children:`A foundational isomorphic utility that conditionally executes a value if it is a function, or returns it directly as-is if it is a static value.`}),`
`,l.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Polymorphic Value Resolution`}),` — Seamlessly resolves values that can be either statically defined or dynamically computed via callbacks (`,l.jsx(t.code,{children:`T | (() => T)`}),`), eliminating repetitive `,l.jsx(t.code,{children:`typeof value === 'function'`}),` branches.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Arbitrary Argument Forwarding`}),` — Supports passing any number of typed arguments (`,l.jsx(t.code,{children:`...args: Args`}),`) to the callback function with full TypeScript parameter inference and zero type assertions.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Non-Function Value Preservation`}),` — Returns primitives (including `,l.jsx(t.code,{children:`0`}),`, `,l.jsx(t.code,{children:`false`}),`, `,l.jsx(t.code,{children:`""`}),`, `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`), objects, arrays, Maps, Sets, and class instances untouched by reference when they are not callable.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Single-Execution Guarantee`}),` — If the callback returns another function, only the outer function is executed, ensuring deterministic one-level evaluation without unintended recursive invocation.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Zero-Dependency & SSR Safe`}),` — Pure isomorphic utility executing with $O(1)$ overhead and zero DOM requirements across Node.js, Nitro, Bun, Cloudflare Workers, and browser environments.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`callback: T | ((...args: Args) => T)`}),` — The value to resolve. Can be a static value or a callable function returning type `,l.jsx(t.code,{children:`T`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`...args: Args`}),` — Arguments forwarded to the function if `,l.jsx(t.code,{children:`callback`}),` is callable.`]}),`
`]}),`
`,l.jsx(t.p,{children:`For a callback with typed parameters, let TypeScript infer both type arguments or specify both the result type and the argument tuple.`}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`T`}),` — The returned value from function execution, or the original static value.`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { executeFunction } from '@dxtmisha/functional-basic'

// 1. Static primitive and object values
console.log(executeFunction('Hello')) // 'Hello'
console.log(executeFunction(42))      // 42
console.log(executeFunction(false))   // false

const config = { theme: 'dark' }
console.log(executeFunction(config) === config) // true (same reference)

// 2. Zero-argument function (lazy evaluation)
const computeExpensiveDefault = () => 100 * 2
console.log(executeFunction(computeExpensiveDefault)) // 200

// 3. Dynamic callback with forwarded arguments
const formatGreeting = (name: string, role: string) => \`\${role} \${name}\`
console.log(executeFunction(formatGreeting, 'Alice', 'Engineer')) // 'Engineer Alice'

// 4. Handling polymorphic component props (static value or getter)
function resolveProp<T>(prop: T | (() => T)): T {
return executeFunction(prop)
}
console.log(resolveProp('static title')) // 'static title'
console.log(resolveProp(() => 'dynamic title')) // 'dynamic title'
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};