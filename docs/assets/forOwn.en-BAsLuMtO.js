import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Objects/forOwn - Iterate over own object properties safely`}),`
`,c.jsx(n.h1,{id:`forown`,children:c.jsx(n.code,{children:`forOwn`})}),`
`,c.jsxs(n.p,{children:[`Iterates over own enumerable properties of an object, safely skipping prototype pollution keys (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`). Supports early termination when the callback returns `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: T | null`}),` — Object for iteration (`,c.jsx(n.code,{children:`T extends object = Record<string, unknown>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback?: (value: T[K], key: K, collection: T) => void | boolean`}),` — A function executed for each own property. If it returns `,c.jsx(n.code,{children:`false`}),`, iteration terminates immediately.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.p,{children:[`The function provides an efficient, memory-optimized way to traverse object properties without allocating intermediate key arrays (like `,c.jsx(n.code,{children:`Object.keys()`}),` or `,c.jsx(n.code,{children:`Object.entries()`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Features:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero Allocations`}),` — Uses a direct `,c.jsx(n.code,{children:`for...in`}),` loop with native `,c.jsx(n.code,{children:`Object.hasOwn`}),` checks, avoiding temporary array allocations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prototype Pollution Defense`}),` — Automatically filters out security-critical prototype keys (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) using `,c.jsx(n.code,{children:`isPrototypeKey`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prototype Chain Isolation`}),` — Ignores inherited properties from the prototype chain, processing only own properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Early Termination`}),` — Exits the loop immediately when the callback explicitly returns `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Null and Primitive Safety`}),` — Safely handles `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, and non-object values without runtime exceptions.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { forOwn } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};