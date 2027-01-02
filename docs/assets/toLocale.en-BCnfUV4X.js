import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Geo & Locale/toLocale - Canonical locale format (aa-AA) conversion`}),`
`,l.jsx(t.h1,{id:`tolocale`,children:l.jsx(t.code,{children:`toLocale`})}),`
`,l.jsxs(t.p,{children:[`Converts a full locale string into a canonical standard locale format `,l.jsx(t.code,{children:`aa-AA`}),` (e.g., `,l.jsx(t.code,{children:`'en-US'`}),`, `,l.jsx(t.code,{children:`'ru-RU'`}),`, `,l.jsx(t.code,{children:`'vi-VN'`}),`). If the input is not a full locale format (e.g. only country or only language) or is invalid, it returns an empty string `,l.jsx(t.code,{children:`''`}),`.`]}),`
`,l.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsxs(t.strong,{children:[`Canonical `,l.jsx(t.code,{children:`aa-AA`}),` Format`]}),` — Guarantees a normalized `,l.jsx(t.code,{children:`[two-letter language]-[two-letter country]`}),` output (lowercase language subtag, uppercase country code).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Strict Full Format Enforcement`}),` — Requires both language and country to be present. Incomplete inputs such as country-only (`,l.jsx(t.code,{children:`'US'`}),`) or language-only (`,l.jsx(t.code,{children:`'ru'`}),`) return an empty string `,l.jsx(t.code,{children:`''`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`BCP-47 Subtag Support`}),` — Accurately extracts components from extended BCP-47 tags (e.g., `,l.jsx(t.code,{children:`'zh-Hans-CN'`}),` -> `,l.jsx(t.code,{children:`'zh-CN'`}),`, `,l.jsx(t.code,{children:`'en-US-u-ca-gregory'`}),` -> `,l.jsx(t.code,{children:`'en-US'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Flexible String Formats`}),` — Supports standard (`,l.jsx(t.code,{children:`'en-US'`}),`), underscore-separated (`,l.jsx(t.code,{children:`'en_US'`}),`), case-insensitive (`,l.jsx(t.code,{children:`'en-gb'`}),` -> `,l.jsx(t.code,{children:`'en-GB'`}),`), and reversed (`,l.jsx(t.code,{children:`'RU-ru'`}),` -> `,l.jsx(t.code,{children:`'ru-RU'`}),`) formats.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Safe & Isomorphic`}),` — Handles `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`, empty strings, and non-string inputs safely without runtime errors.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`code?: unknown`}),` — Candidate locale string.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Returns:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`string`}),` — Canonical locale code in `,l.jsx(t.code,{children:`aa-AA`}),` format or an empty string if incomplete or unresolved.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};