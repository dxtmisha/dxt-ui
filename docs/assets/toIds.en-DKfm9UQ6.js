import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/toIds - Identifier List Normalization`}),`
`,c.jsx(n.h1,{id:`toids`,children:c.jsx(n.code,{children:`toIds`})}),`
`,c.jsxs(n.p,{children:[`Deduplicates and filters a raw list of record identifiers into valid positive safe integers (`,c.jsx(n.code,{children:`> 0`}),` and `,c.jsx(n.code,{children:`<= Number.MAX_SAFE_INTEGER`}),`). Uses `,c.jsx(n.code,{children:`isArray()`}),`, `,c.jsx(n.code,{children:`uniqueArray()`}),`, and `,c.jsx(n.code,{children:`isPositiveInteger()`}),` from `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),`, preserving first-seen order without mutating the caller's input array.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ids?: readonly unknown[]`}),` — Optional raw list of record identifiers.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`number[]`}),` — Deduplicated array of positive safe integers (returns `,c.jsx(n.code,{children:`[]`}),` when input is omitted, empty, or non-array).`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toIds } from '@dxtmisha/cms-api'

toIds([3, 1, 3, -5, 0, 1.5, '2', null, 2])
// [3, 1, 2]

toIds([])
// []
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};