import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/functional-basic/Functions/Geo & Locale/toCountry - Extracting and validating country codes`}),`
`,l.jsx(n.h1,{id:`tocountry`,children:l.jsx(n.code,{children:`toCountry`})}),`
`,l.jsxs(n.p,{children:[`Extracts and validates a two-letter uppercase ISO country code from location strings, locale identifiers, or country codes via `,l.jsx(n.code,{children:`GeoList`}),`.`]}),`
`,l.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`BCP-47 Subtag Support`}),` — Accurately extracts the two-letter region code from standard and complex BCP-47 locale tags (e.g., `,l.jsx(n.code,{children:`'zh-Hans-CN'`}),` -> `,l.jsx(n.code,{children:`'CN'`}),`, `,l.jsx(n.code,{children:`'en-US-u-ca-gregory'`}),` -> `,l.jsx(n.code,{children:`'US'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Flexible Locale Tag Formats`}),` — Supports classic (`,l.jsx(n.code,{children:`'en-US'`}),`), underscore-separated (`,l.jsx(n.code,{children:`'en_US'`}),`), case-insensitive (`,l.jsx(n.code,{children:`'en-gb'`}),` -> `,l.jsx(n.code,{children:`'GB'`}),`), and reversed (`,l.jsx(n.code,{children:`'RU-ru'`}),` -> `,l.jsx(n.code,{children:`'RU'`}),`) locale formats.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Alternative Country Code Resolution`}),` — Automatically resolves historical or non-standard country codes registered in `,l.jsx(n.code,{children:`GeoList`}),` (e.g., `,l.jsx(n.code,{children:`'UK'`}),` -> `,l.jsx(n.code,{children:`'GB'`}),`, `,l.jsx(n.code,{children:`'EN'`}),` -> `,l.jsx(n.code,{children:`'US'`}),`, `,l.jsx(n.code,{children:`'BY_BY'`}),` -> `,l.jsx(n.code,{children:`'BY'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsxs(n.strong,{children:[`Strict Verification via `,l.jsx(n.code,{children:`GeoList`}),` or Raw Extraction`]}),` — Distinguishes country codes from lowercase language tags (`,l.jsx(n.code,{children:`'en'`}),` -> `,l.jsx(n.code,{children:`''`}),`, `,l.jsx(n.code,{children:`'ru'`}),` -> `,l.jsx(n.code,{children:`''`}),`). Validates against `,l.jsx(n.code,{children:`GeoList`}),` by default, or returns the raw extracted uppercase country subtag when `,l.jsx(n.code,{children:`raw = true`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Isomorphic & Safe Coercion`}),` — Pure, side-effect-free function utilizing `,l.jsx(n.code,{children:`isString()`}),` to safely reject non-string, `,l.jsx(n.code,{children:`null`}),`, and `,l.jsx(n.code,{children:`undefined`}),` inputs without runtime exceptions.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`code?: unknown`}),` — Candidate location or country string to parse and validate.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`raw?: boolean`}),` — Whether to skip `,l.jsx(n.code,{children:`GeoList`}),` lookup and return the raw extracted uppercase country code.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Returns:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`string`}),` — Country code (e.g., `,l.jsx(n.code,{children:`'US'`}),`, `,l.jsx(n.code,{children:`'GB'`}),`, `,l.jsx(n.code,{children:`'VN'`}),`, `,l.jsx(n.code,{children:`'BY_BY'`}),`) or an empty string if not found.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { toCountry } from '@dxtmisha/functional-basic'

// 1. Direct country codes
toCountry('US') // 'US'
toCountry('VN') // 'VN'

// 2. Standard and reversed locale tags
toCountry('en-US') // 'US'
toCountry('en_US') // 'US'
toCountry('RU-ru') // 'RU'
toCountry('en-gb') // 'GB'

// 3. Complex BCP-47 tags
toCountry('zh-Hans-CN')          // 'CN'
toCountry('en-US-u-ca-gregory')  // 'US'

// 4. Alternative country codes (via GeoList)
toCountry('UK')       // 'GB'
toCountry('en-UK')    // 'GB'
toCountry('BY_BY')    // 'BY'
toCountry('ru-BY_BY') // 'BY'

// 5. Raw extraction mode (raw = true)
toCountry('QQ-qq', true)    // 'QQ'
toCountry('ru-BY_BY', true) // 'BY_BY'
toCountry('BY_BY', true)    // 'BY_BY'
toCountry('vi', true)       // ''

// 6. Language-only or invalid values
toCountry('en')       // '' (language only, not a country)
toCountry('')         // ''
toCountry(undefined)  // ''
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};