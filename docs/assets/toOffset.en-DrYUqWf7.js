import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Numbers & Math/toOffset - Converting offset to non-negative integer`}),`
`,c.jsx(r.h1,{id:`tooffset`,children:c.jsx(r.code,{children:`toOffset`})}),`
`,c.jsxs(r.p,{children:[`Converts an offset parameter to a non-negative integer. If `,c.jsx(r.code,{children:`offset`}),` is omitted, non-finite (`,c.jsx(r.code,{children:`NaN`}),`, `,c.jsx(r.code,{children:`Infinity`}),`, `,c.jsx(r.code,{children:`-Infinity`}),`), or negative, it returns `,c.jsx(r.code,{children:`0`}),`. Positive floats are truncated toward zero.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`offset?: number`}),` — Requested offset.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`number`}),` — Non-negative integer offset.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { toOffset } from '@dxtmisha/functional-basic'

console.log(toOffset()) // 0
console.log(toOffset(-10)) // 0
console.log(toOffset(12.9)) // 12
console.log(toOffset(40)) // 40
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};