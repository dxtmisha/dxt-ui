import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Numbers & Math/toOffset - Converting offset to non-negative integer`}),`
`,c.jsx(t.h1,{id:`tooffset`,children:c.jsx(t.code,{children:`toOffset`})}),`
`,c.jsxs(t.p,{children:[`Converts an offset parameter to a non-negative integer. If `,c.jsx(t.code,{children:`offset`}),` is omitted, non-finite (`,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),`, `,c.jsx(t.code,{children:`-Infinity`}),`), or negative, it returns `,c.jsx(t.code,{children:`0`}),`. Positive floats are truncated toward zero.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`offset?: number`}),` — Requested offset.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`number`}),` — Non-negative integer offset.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toOffset } from '@dxtmisha/functional-basic'

console.log(toOffset()) // 0
console.log(toOffset(-10)) // 0
console.log(toOffset(12.9)) // 12
console.log(toOffset(40)) // 40
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};