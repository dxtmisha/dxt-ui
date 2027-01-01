import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Objects/forOwn - Iterate over own object properties safely`}),`
`,c.jsx(t.h1,{id:`forown`,children:c.jsx(t.code,{children:`forOwn`})}),`
`,c.jsxs(t.p,{children:[`Iterates over own enumerable properties of an object, safely skipping prototype pollution keys (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`). Supports early termination when the callback returns `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: T | null`}),` — Object for iteration (`,c.jsx(t.code,{children:`T extends object = Record<string, unknown>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback?: (value: T[K], key: K, collection: T) => void | boolean`}),` — A function executed for each own property. If it returns `,c.jsx(t.code,{children:`false`}),`, iteration terminates immediately.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.p,{children:[`The function provides an efficient, memory-optimized way to traverse object properties without allocating intermediate key arrays (like `,c.jsx(t.code,{children:`Object.keys()`}),` or `,c.jsx(t.code,{children:`Object.entries()`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Features:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero Allocations`}),` — Uses a direct `,c.jsx(t.code,{children:`for...in`}),` loop with native `,c.jsx(t.code,{children:`Object.hasOwn`}),` checks, avoiding temporary array allocations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Prototype Pollution Defense`}),` — Automatically filters out security-critical prototype keys (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`) using `,c.jsx(t.code,{children:`isPrototypeKey`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Prototype Chain Isolation`}),` — Ignores inherited properties from the prototype chain, processing only own properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Early Termination`}),` — Exits the loop immediately when the callback explicitly returns `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Null and Primitive Safety`}),` — Safely handles `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, and non-object values without runtime exceptions.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { forOwn } from '@dxtmisha/functional-basic'

// 1. Basic property iteration
const config = { host: 'localhost', port: 8080, debug: true }
forOwn(config, (value, key) => {
  console.log(\`\${key}: \${value}\`)
})

// 2. Early termination (break when finding a target)
const permissions = { read: true, write: false, admin: false }
let hasAdmin = false
forOwn(permissions, (value, key) => {
  if (key === 'admin' && value) {
    hasAdmin = true
    return false // breaks loop
  }
})

// 3. Safe from prototype pollution
const untrustedData = {
  valid: 'data',
  __proto__: { injected: true },
  constructor: 'malicious'
}
forOwn(untrustedData, (value, key) => {
  // Only runs for 'valid'
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};