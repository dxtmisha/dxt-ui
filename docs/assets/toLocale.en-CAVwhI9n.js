import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/functional-basic/Functions/Geo & Locale/toLocale - Canonical locale format (aa-AA) conversion`}),`
`,l.jsx(n.h1,{id:`tolocale`,children:l.jsx(n.code,{children:`toLocale`})}),`
`,l.jsxs(n.p,{children:[`Converts a full locale string into a canonical standard locale format `,l.jsx(n.code,{children:`aa-AA`}),` (e.g., `,l.jsx(n.code,{children:`'en-US'`}),`, `,l.jsx(n.code,{children:`'ru-RU'`}),`, `,l.jsx(n.code,{children:`'vi-VN'`}),`). If the input is not a full locale format (e.g. only country or only language) or is invalid, it returns an empty string `,l.jsx(n.code,{children:`''`}),`.`]}),`
`,l.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsxs(n.strong,{children:[`Canonical `,l.jsx(n.code,{children:`aa-AA`}),` Format`]}),` — Guarantees a normalized `,l.jsx(n.code,{children:`[two-letter language]-[two-letter country]`}),` output (lowercase language subtag, uppercase country code).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Strict Full Format Enforcement`}),` — Requires both language and country to be present. Incomplete inputs such as country-only (`,l.jsx(n.code,{children:`'US'`}),`) or language-only (`,l.jsx(n.code,{children:`'ru'`}),`) return an empty string `,l.jsx(n.code,{children:`''`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`BCP-47 Subtag Support`}),` — Accurately extracts components from extended BCP-47 tags (e.g., `,l.jsx(n.code,{children:`'zh-Hans-CN'`}),` -> `,l.jsx(n.code,{children:`'zh-CN'`}),`, `,l.jsx(n.code,{children:`'en-US-u-ca-gregory'`}),` -> `,l.jsx(n.code,{children:`'en-US'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Flexible String Formats`}),` — Supports standard (`,l.jsx(n.code,{children:`'en-US'`}),`), underscore-separated (`,l.jsx(n.code,{children:`'en_US'`}),`), case-insensitive (`,l.jsx(n.code,{children:`'en-gb'`}),` -> `,l.jsx(n.code,{children:`'en-GB'`}),`), and reversed (`,l.jsx(n.code,{children:`'RU-ru'`}),` -> `,l.jsx(n.code,{children:`'ru-RU'`}),`) formats.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Safe & Isomorphic`}),` — Handles `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`, empty strings, and non-string inputs safely without runtime errors.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`code?: unknown`}),` — Candidate locale string.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Returns:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`string`}),` — Canonical locale code in `,l.jsx(n.code,{children:`aa-AA`}),` format or an empty string if incomplete or unresolved.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { toLocale } from '@dxtmisha/functional-basic'

// 1. Full standard and reversed locale tags
toLocale('en-US') // 'en-US'
toLocale('ru_RU') // 'ru-RU'
toLocale('RU-ru') // 'ru-RU'
toLocale('en-gb') // 'en-GB'

// 2. Complex BCP-47 tags
toLocale('zh-Hans-CN')         // 'zh-CN'
toLocale('en-US-u-ca-gregory') // 'en-US'

// 3. Incomplete formats (country-only or language-only) return empty string
toLocale('US') // ''
toLocale('RU') // ''
toLocale('ru') // ''
toLocale('vi') // ''

// 4. Invalid values
toLocale('')         // ''
toLocale(undefined)  // ''
toLocale(null)       // ''
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};