import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Objects/getObjectNull - Prototype-less object creation`}),`
`,c.jsx(n.h1,{id:`getobjectnull`,children:c.jsx(n.code,{children:`getObjectNull`})}),`
`,c.jsxs(n.p,{children:[`Creates a dictionary without a prototype using `,c.jsx(n.code,{children:`Object.create(null)`}),`. Keys such as `,c.jsx(n.code,{children:`toString`}),`, `,c.jsx(n.code,{children:`valueOf`}),`, and `,c.jsx(n.code,{children:`constructor`}),` can be stored as ordinary entries. If initial data is supplied, the function copies its own enumerable properties.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Record<string, T> | null`}),` — Optional initial object data to copy properties from.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Record<string, T>`}),` — A clean prototype-less object.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getObjectNull } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};