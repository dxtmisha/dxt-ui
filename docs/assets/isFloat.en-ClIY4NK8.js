import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isFloat - Check if value is a number or float`}),`
`,c.jsx(n.h1,{id:`isfloat`,children:c.jsx(n.code,{children:`isFloat`})}),`
`,c.jsxs(n.p,{children:[`Accepts finite JavaScript numbers (including integers) and decimal strings after trimming outer whitespace. A string may have a leading `,c.jsx(n.code,{children:`+`}),` or `,c.jsx(n.code,{children:`-`}),`, must contain digits before the decimal point, and must contain digits after it when present.`]}),`
`,c.jsxs(n.p,{children:[`Strings such as `,c.jsx(n.code,{children:`'1e3'`}),`, `,c.jsx(n.code,{children:`'0x10'`}),`, `,c.jsx(n.code,{children:`'.5'`}),`, and `,c.jsx(n.code,{children:`'1.'`}),` are rejected, as are `,c.jsx(n.code,{children:`NaN`}),`, infinities, and bigint values. String validation checks the decimal syntax without converting it to a number.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — values for checking.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` for a finite number or a decimal string matching the grammar above; otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isFloat } from '@dxtmisha/functional-basic'

console.log(isFloat(123)) // true
console.log(isFloat('123.45')) // true
console.log(isFloat('abc')) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};