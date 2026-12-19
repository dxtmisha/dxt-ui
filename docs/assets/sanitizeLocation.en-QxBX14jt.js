import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/functional-basic/Functions/Geo & Locale/sanitizeLocation - Validating and normalizing locale tags`}),`
`,l.jsx(n.h1,{id:`sanitizelocation`,children:l.jsx(n.code,{children:`sanitizeLocation`})}),`
`,l.jsxs(n.p,{children:[`Validates and trims an external locale code string. It ensures URL safety and structural compatibility with locale tags by stripping surrounding whitespace, verifying maximum length (`,l.jsx(n.code,{children:`64`}),` characters), and validating structural subtags separated by hyphens (`,l.jsx(n.code,{children:`-`}),`) or underscores (`,l.jsx(n.code,{children:`_`}),`) while preserving original casing and separators.`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`code?: unknown`}),` — Candidate locale code to validate.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`string | undefined`}),` — Validated trimmed locale code (e.g., `,l.jsx(n.code,{children:`'en-US'`}),`, `,l.jsx(n.code,{children:`'ru-BY_BY'`}),`, `,l.jsx(n.code,{children:`'VN'`}),`) or `,l.jsx(n.code,{children:`undefined`}),` if the input is invalid or unsafe.`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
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
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};