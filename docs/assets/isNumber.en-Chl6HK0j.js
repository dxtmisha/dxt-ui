import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isNumber - Check if value is a number`}),`
`,c.jsx(n.h1,{id:`isnumber`,children:c.jsx(n.code,{children:`isNumber`})}),`
`,c.jsx(n.p,{children:`A versatile utility engineered to ascertain if an incoming argument acts effectively as a valid numerical entity.`}),`
`,c.jsxs(n.p,{children:[`This evaluation effortlessly handles the native numeric typing (`,c.jsx(n.code,{children:`typeof value === 'number'`}),`, excluding `,c.jsx(n.code,{children:`NaN`}),` and `,c.jsx(n.code,{children:`Infinity`}),`), native `,c.jsx(n.code,{children:`bigint`}),` primitives, and expands validation to test strings by running a robust RegEx check ensuring that the entirety of the string constitutes a valid numeric format (including positive/negative signs and fractional decimals).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — The arbitrary data item to screen.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` (`,c.jsx(n.code,{children:`value is number | string | bigint`}),`) — Emits `,c.jsx(n.code,{children:`true`}),` if the subject naturally belongs to the quantitative number type, `,c.jsx(n.code,{children:`bigint`}),`, or if it's a completely digital string structure. Displays `,c.jsx(n.code,{children:`false`}),` in every alternative state. Acts as a TypeScript type guard narrowing the value to `,c.jsx(n.code,{children:`number | string | bigint`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isNumber } from '@dxtmisha/functional-basic'

console.log(isNumber(150)) // true
console.log(isNumber(3.14)) // true
console.log(isNumber('720')) // true (Numeric String allowed natively)

console.log(isNumber('-50')) // true (Negative numbers are supported)
console.log(isNumber('3.14')) // true (Decimals are allowed too)
console.log(isNumber('15a')) // false (Fails due to alphanumeric content)
console.log(isNumber(null)) // false
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};