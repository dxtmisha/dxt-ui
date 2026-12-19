import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/transformation - Transforming a string into a data type`}),`
`,c.jsx(n.h1,{id:`transformation`,children:c.jsx(n.code,{children:`transformation`})}),`
`,c.jsxs(n.p,{children:[`Transforms a string value into its corresponding data type (boolean, numeric, JSON object/array, or `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),`). Numeric strings within the safe integer or finite floating-point range are parsed into numbers (large numbers exceeding safe limits remain unchanged as strings). JSON parsing errors are routed through `,c.jsx(n.code,{children:`ErrorCenter`}),` (under group `,c.jsx(n.code,{children:`'transformation'`}),`). If the `,c.jsx(n.code,{children:`isFunctionCheck`}),` flag is enabled and running in a DOM environment, it checks for a function with that name in the global `,c.jsx(n.code,{children:`window`}),` object. Non-string values or strings that do not match any conversion rule are returned as-is.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — The input value to transform.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFunctionCheck: boolean = false`}),` — Flag to check for a function in the global `,c.jsx(n.code,{children:`window`}),` object (defaults to `,c.jsx(n.code,{children:`false`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`T`}),` — The transformed value (`,c.jsx(n.code,{children:`T = unknown`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { transformation } from '@dxtmisha/functional-basic'

console.log(transformation('true')) // true
console.log(transformation('12.5')) // 12.5
console.log(transformation('{"a":1}')) // { a: 1 }
console.log(transformation('null')) // null
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};