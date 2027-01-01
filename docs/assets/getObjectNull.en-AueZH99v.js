import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Objects/getObjectNull - Prototype-less object creation`}),`
`,c.jsx(t.h1,{id:`getobjectnull`,children:c.jsx(t.code,{children:`getObjectNull`})}),`
`,c.jsxs(t.p,{children:[`Creates a dictionary without a prototype using `,c.jsx(t.code,{children:`Object.create(null)`}),`. Keys such as `,c.jsx(t.code,{children:`toString`}),`, `,c.jsx(t.code,{children:`valueOf`}),`, and `,c.jsx(t.code,{children:`constructor`}),` can be stored as ordinary entries. If initial data is supplied, the function copies its own enumerable properties.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Record<string, T> | null`}),` — Optional initial object data to copy properties from.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Returns:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Record<string, T>`}),` — A clean prototype-less object.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getObjectNull } from '@dxtmisha/functional-basic'

// 1. Create an empty prototype-less object
const registry = getObjectNull<number>()

// Properties like toString, valueOf, constructor do not exist on the prototype
console.log('toString' in registry) // false
console.log('valueOf' in registry)  // false

// Safe assignment of arbitrary keys
registry.toString = 42
console.log(registry.toString)      // 42

// 2. Create a prototype-less object with initial data
const config = getObjectNull({ port: 3000, host: 'localhost' })
console.log(config.port) // 3000
console.log(Object.getPrototypeOf(config)) // null
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};