import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isNumber - Check if value is a number`}),`
`,c.jsx(t.h1,{id:`isnumber`,children:c.jsx(t.code,{children:`isNumber`})}),`
`,c.jsx(t.p,{children:`A versatile utility engineered to ascertain if an incoming argument acts effectively as a valid numerical entity.`}),`
`,c.jsxs(t.p,{children:[`This evaluation effortlessly handles the native numeric typing (`,c.jsx(t.code,{children:`typeof value === 'number'`}),`, excluding `,c.jsx(t.code,{children:`NaN`}),` and `,c.jsx(t.code,{children:`Infinity`}),`), native `,c.jsx(t.code,{children:`bigint`}),` primitives, and expands validation to test strings by running a robust RegEx check ensuring that the entirety of the string constitutes a valid numeric format (including positive/negative signs and fractional decimals).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — The arbitrary data item to screen.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` (`,c.jsx(t.code,{children:`value is number | string | bigint`}),`) — Emits `,c.jsx(t.code,{children:`true`}),` if the subject naturally belongs to the quantitative number type, `,c.jsx(t.code,{children:`bigint`}),`, or if it's a completely digital string structure. Displays `,c.jsx(t.code,{children:`false`}),` in every alternative state. Acts as a TypeScript type guard narrowing the value to `,c.jsx(t.code,{children:`number | string | bigint`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isNumber } from '@dxtmisha/functional-basic'

console.log(isNumber(150)) // true
console.log(isNumber(3.14)) // true
console.log(isNumber('720')) // true (Numeric String allowed natively)

console.log(isNumber('-50')) // true (Negative numbers are supported)
console.log(isNumber('3.14')) // true (Decimals are allowed too)
console.log(isNumber('15a')) // false (Fails due to alphanumeric content)
console.log(isNumber(null)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};