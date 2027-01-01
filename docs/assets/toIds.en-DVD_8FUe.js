import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/toIds - Identifier List Normalization`}),`
`,c.jsx(t.h1,{id:`toids`,children:c.jsx(t.code,{children:`toIds`})}),`
`,c.jsxs(t.p,{children:[`Deduplicates and filters a raw list of record identifiers into valid positive safe integers (`,c.jsx(t.code,{children:`> 0`}),` and `,c.jsx(t.code,{children:`<= Number.MAX_SAFE_INTEGER`}),`). Uses `,c.jsx(t.code,{children:`isArray()`}),`, `,c.jsx(t.code,{children:`uniqueArray()`}),`, and `,c.jsx(t.code,{children:`isPositiveInteger()`}),` from `,c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),`, preserving first-seen order without mutating the caller's input array.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ids?: readonly unknown[]`}),` — Optional raw list of record identifiers.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`number[]`}),` — Deduplicated array of positive safe integers (returns `,c.jsx(t.code,{children:`[]`}),` when input is omitted, empty, or non-array).`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toIds } from '@dxtmisha/cms-api'

toIds([3, 1, 3, -5, 0, 1.5, '2', null, 2])
// [3, 1, 2]

toIds([])
// []
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};