import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Geo & Locale/sanitizeLocation - Validating and normalizing locale tags`}),`
`,l.jsx(t.h1,{id:`sanitizelocation`,children:l.jsx(t.code,{children:`sanitizeLocation`})}),`
`,l.jsxs(t.p,{children:[`Validates and trims an external locale code string. It ensures URL safety and structural compatibility with locale tags by stripping surrounding whitespace, verifying maximum length (`,l.jsx(t.code,{children:`64`}),` characters), and validating structural subtags separated by hyphens (`,l.jsx(t.code,{children:`-`}),`) or underscores (`,l.jsx(t.code,{children:`_`}),`) while preserving original casing and separators.`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`code?: unknown`}),` — Candidate locale code to validate.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`string | undefined`}),` — Validated trimmed locale code (e.g., `,l.jsx(t.code,{children:`'en-US'`}),`, `,l.jsx(t.code,{children:`'ru-BY_BY'`}),`, `,l.jsx(t.code,{children:`'VN'`}),`) or `,l.jsx(t.code,{children:`undefined`}),` if the input is invalid or unsafe.`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sanitizeLocation } from '@dxtmisha/functional-basic'

// 1. Trimming whitespace and preserving casing/separators
sanitizeLocation('  en-US  ')  // 'en-US'
sanitizeLocation('en_US')      // 'en_US'
sanitizeLocation('ru-BY_BY')   // 'ru-BY_BY'
sanitizeLocation('VN')         // 'VN'

// 2. Rejecting dangerous or non-locale characters
sanitizeLocation('<script>alert(1)<\/script>') // undefined
sanitizeLocation('../en')                     // undefined
sanitizeLocation('en;drop table')             // undefined

// 3. Rejecting non-string or structurally invalid values
sanitizeLocation(undefined)   // undefined
sanitizeLocation(null)        // undefined
sanitizeLocation('12-34')     // undefined
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};