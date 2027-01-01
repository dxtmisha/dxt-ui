import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Numbers & Math/toLimit - Clamping list limit`}),`
`,c.jsx(t.h1,{id:`tolimit`,children:c.jsx(t.code,{children:`toLimit`})}),`
`,c.jsxs(t.p,{children:[`Clamps and converts a limit parameter to a positive integer within the range `,c.jsx(t.code,{children:`[1, maxLimit]`}),`. If `,c.jsx(t.code,{children:`limit`}),` is omitted or non-finite (`,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),`, `,c.jsx(t.code,{children:`-Infinity`}),`), it returns `,c.jsx(t.code,{children:`defaultLimit`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — Requested limit.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultLimit: number = 20`}),` — Default limit when omitted or non-finite.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxLimit: number = 200`}),` — Maximum allowed limit.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`number`}),` — Clamped integer limit.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toLimit } from '@dxtmisha/functional-basic'

console.log(toLimit()) // 20
console.log(toLimit(0)) // 1
console.log(toLimit(15.9)) // 15
console.log(toLimit(500)) // 200
console.log(toLimit(500, 10, 50)) // 50
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};