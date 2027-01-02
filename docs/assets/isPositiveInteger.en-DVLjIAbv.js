import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isPositiveInteger - Check for positive safe integer`}),`
`,c.jsx(t.h1,{id:`ispositiveinteger`,children:c.jsx(t.code,{children:`isPositiveInteger`})}),`
`,c.jsxs(t.p,{children:[`Checks whether a value is a positive safe integer strictly greater than `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.p,{children:[`The function verifies `,c.jsx(t.code,{children:`typeof value === 'number'`}),`, checks `,c.jsx(t.code,{children:`Number.isSafeInteger(value)`}),`, and ensures `,c.jsx(t.code,{children:`value > 0`}),`. Zero, negative numbers, floats, `,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),`, unsafe integers (above `,c.jsx(t.code,{children:`Number.MAX_SAFE_INTEGER`}),`), strings, `,c.jsx(t.code,{children:`bigint`}),`, and nullish values all return `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — The value to check.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` (`,c.jsx(t.code,{children:`value is number`}),`) — `,c.jsx(t.code,{children:`true`}),` if the value is a positive safe integer, otherwise `,c.jsx(t.code,{children:`false`}),`. Acts as a TypeScript type guard narrowing the value to `,c.jsx(t.code,{children:`number`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isPositiveInteger } from '@dxtmisha/functional-basic'

console.log(isPositiveInteger(1)) // true
console.log(isPositiveInteger(42)) // true
console.log(isPositiveInteger(0)) // false
console.log(isPositiveInteger(-5)) // false
console.log(isPositiveInteger(1.5)) // false
console.log(isPositiveInteger('1')) // false
console.log(isPositiveInteger(null)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};