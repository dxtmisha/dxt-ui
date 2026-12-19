import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/functional-basic/Functions/Geo & Locale/toLanguage - Extracting and validating language codes`}),`
`,l.jsx(n.h1,{id:`tolanguage`,children:l.jsx(n.code,{children:`toLanguage`})}),`
`,l.jsxs(n.p,{children:[`Extracts and validates a canonical lowercase language code from location strings, locale identifiers, or language codes via `,l.jsx(n.code,{children:`GeoList`}),`.`]}),`
`,l.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`BCP-47 Subtag Support`}),` — Accurately extracts the primary 2- or 3-letter language code from standard and complex BCP-47 locale tags (e.g., `,l.jsx(n.code,{children:`'zh-Hans-CN'`}),` -> `,l.jsx(n.code,{children:`'zh'`}),`, `,l.jsx(n.code,{children:`'cmn-SG'`}),` -> `,l.jsx(n.code,{children:`'cmn'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Flexible Locale Tag Formats`}),` — Supports classic (`,l.jsx(n.code,{children:`'en-US'`}),`), underscore-separated (`,l.jsx(n.code,{children:`'en_US'`}),`), case-insensitive (`,l.jsx(n.code,{children:`'ru-ru'`}),` -> `,l.jsx(n.code,{children:`'ru'`}),`, `,l.jsx(n.code,{children:`'EN-GB'`}),` -> `,l.jsx(n.code,{children:`'en'`}),`), and reversed (`,l.jsx(n.code,{children:`'RU-ru'`}),` -> `,l.jsx(n.code,{children:`'ru'`}),`, `,l.jsx(n.code,{children:`'VN_vi'`}),` -> `,l.jsx(n.code,{children:`'vi'`}),`) locale tags.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Alternative Language Code Resolution`}),` — Automatically maps historical or non-standard language codes registered in `,l.jsx(n.code,{children:`GeoList`}),` to their canonical forms (e.g., `,l.jsx(n.code,{children:`'us'`}),` -> `,l.jsx(n.code,{children:`'en'`}),`, `,l.jsx(n.code,{children:`'ua'`}),` -> `,l.jsx(n.code,{children:`'uk'`}),`, `,l.jsx(n.code,{children:`'cz'`}),` -> `,l.jsx(n.code,{children:`'cs'`}),`, `,l.jsx(n.code,{children:`'il'`}),` -> `,l.jsx(n.code,{children:`'he'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsxs(n.strong,{children:[`Strict Verification via `,l.jsx(n.code,{children:`GeoList`}),` or Raw Extraction`]}),` — Distinguishes language codes from uppercase country codes (`,l.jsx(n.code,{children:`'US'`}),` -> `,l.jsx(n.code,{children:`''`}),`, `,l.jsx(n.code,{children:`'BY_BY'`}),` -> `,l.jsx(n.code,{children:`''`}),`). Validates against `,l.jsx(n.code,{children:`GeoList`}),` by default, or returns the raw extracted lowercase language subtag when `,l.jsx(n.code,{children:`raw = true`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Isomorphic & Safe Coercion`}),` — Pure, side-effect-free function utilizing `,l.jsx(n.code,{children:`isString()`}),` to safely reject non-string, `,l.jsx(n.code,{children:`null`}),`, and `,l.jsx(n.code,{children:`undefined`}),` inputs in $O(1)$ without runtime exceptions.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`code?: unknown`}),` — Candidate location or language string to parse and validate.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`raw?: boolean`}),` — Whether to skip `,l.jsx(n.code,{children:`GeoList`}),` lookup and return the raw extracted lowercase language code.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Returns:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`string`}),` — Lowercase language code (e.g., `,l.jsx(n.code,{children:`'en'`}),`, `,l.jsx(n.code,{children:`'ru'`}),`, `,l.jsx(n.code,{children:`'vi'`}),`) or an empty string if not found.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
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
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};