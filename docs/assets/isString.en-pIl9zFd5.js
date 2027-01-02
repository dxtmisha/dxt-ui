import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isString - Check if value is a string`}),`
`,c.jsx(t.h1,{id:`isstring`,children:c.jsx(t.code,{children:`isString`})}),`
`,c.jsxs(t.p,{children:[`Checks whether the provided value is of type `,c.jsx(t.code,{children:`string`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Uses the native `,c.jsx(t.code,{children:`typeof value === 'string'`}),` check to confirm that the value is a string primitive, filtering out numbers, booleans, objects, arrays, `,c.jsx(t.code,{children:`null`}),`, and `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — The input value to check.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`value is string`}),` (`,c.jsx(t.code,{children:`boolean`}),`) — Returns `,c.jsx(t.code,{children:`true`}),` if `,c.jsx(t.code,{children:`value`}),` is a string primitive, otherwise `,c.jsx(t.code,{children:`false`}),`. Acts as a TypeScript type guard narrowing `,c.jsx(t.code,{children:`value`}),` to `,c.jsx(t.code,{children:`string`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isString } from '@dxtmisha/functional-basic'

console.log(isString('Hello, World!')) // true
console.log(isString('')) // true (empty strings are valid strings)
console.log(isString()) // false

// Non-string types
console.log(isString(123)) // false
console.log(isString(null)) // false
console.log(isString({})) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};