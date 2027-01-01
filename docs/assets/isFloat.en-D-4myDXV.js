import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isFloat - Check if value is a number or float`}),`
`,c.jsx(t.h1,{id:`isfloat`,children:c.jsx(t.code,{children:`isFloat`})}),`
`,c.jsxs(t.p,{children:[`Accepts finite JavaScript numbers (including integers) and decimal strings after trimming outer whitespace. A string may have a leading `,c.jsx(t.code,{children:`+`}),` or `,c.jsx(t.code,{children:`-`}),`, must contain digits before the decimal point, and must contain digits after it when present.`]}),`
`,c.jsxs(t.p,{children:[`Strings such as `,c.jsx(t.code,{children:`'1e3'`}),`, `,c.jsx(t.code,{children:`'0x10'`}),`, `,c.jsx(t.code,{children:`'.5'`}),`, and `,c.jsx(t.code,{children:`'1.'`}),` are rejected, as are `,c.jsx(t.code,{children:`NaN`}),`, infinities, and bigint values. String validation checks the decimal syntax without converting it to a number.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — values for checking.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` for a finite number or a decimal string matching the grammar above; otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isFloat } from '@dxtmisha/functional-basic'

console.log(isFloat(123)) // true
console.log(isFloat('123.45')) // true
console.log(isFloat('abc')) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};