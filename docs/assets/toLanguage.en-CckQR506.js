import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Geo & Locale/toLanguage - Extracting and validating language codes`}),`
`,l.jsx(t.h1,{id:`tolanguage`,children:l.jsx(t.code,{children:`toLanguage`})}),`
`,l.jsxs(t.p,{children:[`Extracts and validates a canonical lowercase language code from location strings, locale identifiers, or language codes via `,l.jsx(t.code,{children:`GeoList`}),`.`]}),`
`,l.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`BCP-47 Subtag Support`}),` — Accurately extracts the primary 2- or 3-letter language code from standard and complex BCP-47 locale tags (e.g., `,l.jsx(t.code,{children:`'zh-Hans-CN'`}),` -> `,l.jsx(t.code,{children:`'zh'`}),`, `,l.jsx(t.code,{children:`'cmn-SG'`}),` -> `,l.jsx(t.code,{children:`'cmn'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Flexible Locale Tag Formats`}),` — Supports classic (`,l.jsx(t.code,{children:`'en-US'`}),`), underscore-separated (`,l.jsx(t.code,{children:`'en_US'`}),`), case-insensitive (`,l.jsx(t.code,{children:`'ru-ru'`}),` -> `,l.jsx(t.code,{children:`'ru'`}),`, `,l.jsx(t.code,{children:`'EN-GB'`}),` -> `,l.jsx(t.code,{children:`'en'`}),`), and reversed (`,l.jsx(t.code,{children:`'RU-ru'`}),` -> `,l.jsx(t.code,{children:`'ru'`}),`, `,l.jsx(t.code,{children:`'VN_vi'`}),` -> `,l.jsx(t.code,{children:`'vi'`}),`) locale tags.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Alternative Language Code Resolution`}),` — Automatically maps historical or non-standard language codes registered in `,l.jsx(t.code,{children:`GeoList`}),` to their canonical forms (e.g., `,l.jsx(t.code,{children:`'us'`}),` -> `,l.jsx(t.code,{children:`'en'`}),`, `,l.jsx(t.code,{children:`'ua'`}),` -> `,l.jsx(t.code,{children:`'uk'`}),`, `,l.jsx(t.code,{children:`'cz'`}),` -> `,l.jsx(t.code,{children:`'cs'`}),`, `,l.jsx(t.code,{children:`'il'`}),` -> `,l.jsx(t.code,{children:`'he'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsxs(t.strong,{children:[`Strict Verification via `,l.jsx(t.code,{children:`GeoList`}),` or Raw Extraction`]}),` — Distinguishes language codes from uppercase country codes (`,l.jsx(t.code,{children:`'US'`}),` -> `,l.jsx(t.code,{children:`''`}),`, `,l.jsx(t.code,{children:`'BY_BY'`}),` -> `,l.jsx(t.code,{children:`''`}),`). Validates against `,l.jsx(t.code,{children:`GeoList`}),` by default, or returns the raw extracted lowercase language subtag when `,l.jsx(t.code,{children:`raw = true`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Isomorphic & Safe Coercion`}),` — Pure, side-effect-free function utilizing `,l.jsx(t.code,{children:`isString()`}),` to safely reject non-string, `,l.jsx(t.code,{children:`null`}),`, and `,l.jsx(t.code,{children:`undefined`}),` inputs in $O(1)$ without runtime exceptions.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`code?: unknown`}),` — Candidate location or language string to parse and validate.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`raw?: boolean`}),` — Whether to skip `,l.jsx(t.code,{children:`GeoList`}),` lookup and return the raw extracted lowercase language code.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Returns:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`string`}),` — Lowercase language code (e.g., `,l.jsx(t.code,{children:`'en'`}),`, `,l.jsx(t.code,{children:`'ru'`}),`, `,l.jsx(t.code,{children:`'vi'`}),`) or an empty string if not found.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { toLanguage } from '@dxtmisha/functional-basic'

// 1. Direct language codes
toLanguage('en')  // 'en'
toLanguage('ru')  // 'ru'
toLanguage('cmn') // 'cmn'

// 2. Standard and reversed locale tags
toLanguage('en-US') // 'en'
toLanguage('en_US') // 'en'
toLanguage('RU-ru') // 'ru'
toLanguage('VN_vi') // 'vi'

// 3. Complex BCP-47 tags
toLanguage('zh-Hans-CN')         // 'zh'
toLanguage('en-US-u-ca-gregory') // 'en'
toLanguage('cmn-SG')             // 'cmn'

// 4. Alternative language codes (via GeoList)
toLanguage('ua')    // 'uk'
toLanguage('ua-UA') // 'uk'
toLanguage('cz')    // 'cs'
toLanguage('il')    // 'he'

// 5. Raw extraction mode (raw = true)
toLanguage('us-US', true) // 'us'
toLanguage('QQ-qq', true) // 'qq'
toLanguage('VN', true)    // ''
toLanguage('BY_BY', true) // ''

// 6. Country-only, empty, or invalid values
toLanguage('US')      // '' (country only, not a language)
toLanguage('')        // ''
toLanguage(undefined) // ''
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};