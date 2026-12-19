import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isString - Check if value is a string`}),`
`,c.jsx(n.h1,{id:`isstring`,children:c.jsx(n.code,{children:`isString`})}),`
`,c.jsxs(n.p,{children:[`Checks whether the provided value is of type `,c.jsx(n.code,{children:`string`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Uses the native `,c.jsx(n.code,{children:`typeof value === 'string'`}),` check to confirm that the value is a string primitive, filtering out numbers, booleans, objects, arrays, `,c.jsx(n.code,{children:`null`}),`, and `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — The input value to check.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`value is string`}),` (`,c.jsx(n.code,{children:`boolean`}),`) — Returns `,c.jsx(n.code,{children:`true`}),` if `,c.jsx(n.code,{children:`value`}),` is a string primitive, otherwise `,c.jsx(n.code,{children:`false`}),`. Acts as a TypeScript type guard narrowing `,c.jsx(n.code,{children:`value`}),` to `,c.jsx(n.code,{children:`string`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isString } from '@dxtmisha/functional-basic'

console.log(isString('Hello, World!')) // true
console.log(isString('')) // true (empty strings are valid strings)
console.log(isString()) // false

// Non-string types
console.log(isString(123)) // false
console.log(isString(null)) // false
console.log(isString({})) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};