import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/toCodes - Code List Normalization`}),`
`,c.jsx(r.h1,{id:`tocodes`,children:c.jsx(r.code,{children:`toCodes`})}),`
`,c.jsxs(r.p,{children:[`Deduplicates and normalizes a list of CMS entity codes into valid non-empty strings without whitespace. Internally delegates normalization to `,c.jsx(r.code,{children:`CmsVerification.normalizeCodes(codes, false, true)`}),` (filtering out invalid, blank, non-string, and whitespace-containing entries silently) and preserves unique order via `,c.jsx(r.code,{children:`uniqueArray()`}),`, without mutating the caller's input array.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`codes?: readonly unknown[]`}),` — Optional raw list of candidate entity codes.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),` `,c.jsx(r.code,{children:`string[]`}),` — Deduplicated array of trimmed, valid non-empty entity code strings (returns `,c.jsx(r.code,{children:`[]`}),` when input is omitted, empty, or non-array).`]}),`
`,c.jsx(r.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { toCodes } from '@dxtmisha/cms-api'

toCodes(['  admin  ', 'users:read', 'admin', 'bad code', '', null])
// ['admin', 'users:read']

toCodes(undefined)
// []
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};