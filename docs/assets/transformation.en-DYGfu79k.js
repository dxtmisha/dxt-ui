import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/transformation - Transforming a string into a data type`}),`
`,c.jsx(t.h1,{id:`transformation`,children:c.jsx(t.code,{children:`transformation`})}),`
`,c.jsxs(t.p,{children:[`Transforms a string value into its corresponding data type (boolean, numeric, JSON object/array, or `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),`). Numeric strings within the safe integer or finite floating-point range are parsed into numbers (large numbers exceeding safe limits remain unchanged as strings). JSON parsing errors are routed through `,c.jsx(t.code,{children:`ErrorCenter`}),` (under group `,c.jsx(t.code,{children:`'transformation'`}),`). If the `,c.jsx(t.code,{children:`isFunctionCheck`}),` flag is enabled and running in a DOM environment, it checks for a function with that name in the global `,c.jsx(t.code,{children:`window`}),` object. Non-string values or strings that do not match any conversion rule are returned as-is.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — The input value to transform.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFunctionCheck: boolean = false`}),` — Flag to check for a function in the global `,c.jsx(t.code,{children:`window`}),` object (defaults to `,c.jsx(t.code,{children:`false`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`T`}),` — The transformed value (`,c.jsx(t.code,{children:`T = unknown`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { transformation } from '@dxtmisha/functional-basic'

console.log(transformation('true')) // true
console.log(transformation('12.5')) // 12.5
console.log(transformation('{"a":1}')) // { a: 1 }
console.log(transformation('null')) // null
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};