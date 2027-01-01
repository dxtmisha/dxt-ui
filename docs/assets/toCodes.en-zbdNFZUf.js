import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/toCodes - Code List Normalization`}),`
`,c.jsx(t.h1,{id:`tocodes`,children:c.jsx(t.code,{children:`toCodes`})}),`
`,c.jsxs(t.p,{children:[`Deduplicates and normalizes a list of CMS entity codes into valid non-empty strings without whitespace. Internally delegates normalization to `,c.jsx(t.code,{children:`CmsVerification.normalizeCodes(codes, false, true)`}),` (filtering out invalid, blank, non-string, and whitespace-containing entries silently) and preserves unique order via `,c.jsx(t.code,{children:`uniqueArray()`}),`, without mutating the caller's input array.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`codes?: readonly unknown[]`}),` — Optional raw list of candidate entity codes.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string[]`}),` — Deduplicated array of trimmed, valid non-empty entity code strings (returns `,c.jsx(t.code,{children:`[]`}),` when input is omitted, empty, or non-array).`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toCodes } from '@dxtmisha/cms-api'

toCodes(['  admin  ', 'users:read', 'admin', 'bad code', '', null])
// ['admin', 'users:read']

toCodes(undefined)
// []
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};