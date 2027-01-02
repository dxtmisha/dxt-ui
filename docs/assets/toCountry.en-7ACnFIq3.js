import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Geo & Locale/toCountry - Extracting and validating country codes`}),`
`,l.jsx(t.h1,{id:`tocountry`,children:l.jsx(t.code,{children:`toCountry`})}),`
`,l.jsxs(t.p,{children:[`Extracts and validates a two-letter uppercase ISO country code from location strings, locale identifiers, or country codes via `,l.jsx(t.code,{children:`GeoList`}),`.`]}),`
`,l.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`BCP-47 Subtag Support`}),` — Accurately extracts the two-letter region code from standard and complex BCP-47 locale tags (e.g., `,l.jsx(t.code,{children:`'zh-Hans-CN'`}),` -> `,l.jsx(t.code,{children:`'CN'`}),`, `,l.jsx(t.code,{children:`'en-US-u-ca-gregory'`}),` -> `,l.jsx(t.code,{children:`'US'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Flexible Locale Tag Formats`}),` — Supports classic (`,l.jsx(t.code,{children:`'en-US'`}),`), underscore-separated (`,l.jsx(t.code,{children:`'en_US'`}),`), case-insensitive (`,l.jsx(t.code,{children:`'en-gb'`}),` -> `,l.jsx(t.code,{children:`'GB'`}),`), and reversed (`,l.jsx(t.code,{children:`'RU-ru'`}),` -> `,l.jsx(t.code,{children:`'RU'`}),`) locale formats.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Alternative Country Code Resolution`}),` — Automatically resolves historical or non-standard country codes registered in `,l.jsx(t.code,{children:`GeoList`}),` (e.g., `,l.jsx(t.code,{children:`'UK'`}),` -> `,l.jsx(t.code,{children:`'GB'`}),`, `,l.jsx(t.code,{children:`'EN'`}),` -> `,l.jsx(t.code,{children:`'US'`}),`, `,l.jsx(t.code,{children:`'BY_BY'`}),` -> `,l.jsx(t.code,{children:`'BY'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsxs(t.strong,{children:[`Strict Verification via `,l.jsx(t.code,{children:`GeoList`}),` or Raw Extraction`]}),` — Distinguishes country codes from lowercase language tags (`,l.jsx(t.code,{children:`'en'`}),` -> `,l.jsx(t.code,{children:`''`}),`, `,l.jsx(t.code,{children:`'ru'`}),` -> `,l.jsx(t.code,{children:`''`}),`). Validates against `,l.jsx(t.code,{children:`GeoList`}),` by default, or returns the raw extracted uppercase country subtag when `,l.jsx(t.code,{children:`raw = true`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Isomorphic & Safe Coercion`}),` — Pure, side-effect-free function utilizing `,l.jsx(t.code,{children:`isString()`}),` to safely reject non-string, `,l.jsx(t.code,{children:`null`}),`, and `,l.jsx(t.code,{children:`undefined`}),` inputs without runtime exceptions.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`code?: unknown`}),` — Candidate location or country string to parse and validate.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`raw?: boolean`}),` — Whether to skip `,l.jsx(t.code,{children:`GeoList`}),` lookup and return the raw extracted uppercase country code.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Returns:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`string`}),` — Country code (e.g., `,l.jsx(t.code,{children:`'US'`}),`, `,l.jsx(t.code,{children:`'GB'`}),`, `,l.jsx(t.code,{children:`'VN'`}),`, `,l.jsx(t.code,{children:`'BY_BY'`}),`) or an empty string if not found.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};