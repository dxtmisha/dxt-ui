import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isPositiveInteger - Check for positive safe integer`}),`
`,c.jsx(n.h1,{id:`ispositiveinteger`,children:c.jsx(n.code,{children:`isPositiveInteger`})}),`
`,c.jsxs(n.p,{children:[`Checks whether a value is a positive safe integer strictly greater than `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.p,{children:[`The function verifies `,c.jsx(n.code,{children:`typeof value === 'number'`}),`, checks `,c.jsx(n.code,{children:`Number.isSafeInteger(value)`}),`, and ensures `,c.jsx(n.code,{children:`value > 0`}),`. Zero, negative numbers, floats, `,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),`, unsafe integers (above `,c.jsx(n.code,{children:`Number.MAX_SAFE_INTEGER`}),`), strings, `,c.jsx(n.code,{children:`bigint`}),`, and nullish values all return `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — The value to check.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` (`,c.jsx(n.code,{children:`value is number`}),`) — `,c.jsx(n.code,{children:`true`}),` if the value is a positive safe integer, otherwise `,c.jsx(n.code,{children:`false`}),`. Acts as a TypeScript type guard narrowing the value to `,c.jsx(n.code,{children:`number`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isPositiveInteger } from '@dxtmisha/functional-basic'

console.log(isPositiveInteger(1)) // true
console.log(isPositiveInteger(42)) // true
console.log(isPositiveInteger(0)) // false
console.log(isPositiveInteger(-5)) // false
console.log(isPositiveInteger(1.5)) // false
console.log(isPositiveInteger('1')) // false
console.log(isPositiveInteger(null)) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};