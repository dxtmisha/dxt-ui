import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Numbers & Math/toNumberPositive - Converting to a positive finite number`}),`
`,c.jsx(r.h1,{id:`tonumberpositive`,children:c.jsx(r.code,{children:`toNumberPositive`})}),`
`,c.jsxs(r.p,{children:[`Converts the input value to a positive finite number (`,c.jsx(r.code,{children:`> 0`}),`). If the value is not a valid positive number, it returns the specified default value (defaults to `,c.jsx(r.code,{children:`0`}),`).`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value?: unknown`}),` — The input value to convert.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`defaultValue: number = 0`}),` — Default fallback value if conversion fails or the number is not positive.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`number`}),` — A positive number (`,c.jsx(r.code,{children:`> 0`}),`) or the default value.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { toNumberPositive } from '@dxtmisha/functional-basic'

console.log(toNumberPositive(15)) // 15
console.log(toNumberPositive('10')) // 10
console.log(toNumberPositive(-5)) // 0
console.log(toNumberPositive('invalid', 1)) // 1
console.log(toNumberPositive(undefined, 1)) // 1
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};