import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/toCodes - Code List Normalization`}),`
`,c.jsx(n.h1,{id:`tocodes`,children:c.jsx(n.code,{children:`toCodes`})}),`
`,c.jsxs(n.p,{children:[`Deduplicates and normalizes a list of CMS entity codes into valid non-empty strings without whitespace. Internally delegates normalization to `,c.jsx(n.code,{children:`CmsVerification.normalizeCodes(codes, false, true)`}),` (filtering out invalid, blank, non-string, and whitespace-containing entries silently) and preserves unique order via `,c.jsx(n.code,{children:`uniqueArray()`}),`, without mutating the caller's input array.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`codes?: readonly unknown[]`}),` — Optional raw list of candidate entity codes.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string[]`}),` — Deduplicated array of trimmed, valid non-empty entity code strings (returns `,c.jsx(n.code,{children:`[]`}),` when input is omitted, empty, or non-array).`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toCodes } from '@dxtmisha/cms-api'

toCodes(['  admin  ', 'users:read', 'admin', 'bad code', '', null])
// ['admin', 'users:read']

toCodes(undefined)
// []
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};