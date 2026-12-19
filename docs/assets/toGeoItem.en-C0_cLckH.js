import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/functional-basic/Functions/Geo & Locale/toGeoItem - Resolving GeoItem by code`}),`
`,l.jsx(n.h1,{id:`togeoitem`,children:l.jsx(n.code,{children:`toGeoItem`})}),`
`,l.jsxs(n.p,{children:[`Resolves geographic country and locale data (`,l.jsx(n.code,{children:`GeoItem`}),`) from a language-country code, country code, or language code via `,l.jsx(n.code,{children:`GeoList`}),`.`]}),`
`,l.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Full Locale Tag Resolution`}),` — Matches combined locale strings in language-country or country-language format (e.g., `,l.jsx(n.code,{children:`'en-US'`}),`, `,l.jsx(n.code,{children:`'RU-ru'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Country Code Fallback`}),` — Resolves country data by 2-letter ISO country code or alternative aliases (e.g., `,l.jsx(n.code,{children:`'US'`}),`, `,l.jsx(n.code,{children:`'VN'`}),`, `,l.jsx(n.code,{children:`'UK'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Language Code Fallback`}),` — Resolves default country data for language codes (e.g., `,l.jsx(n.code,{children:`'ru'`}),`, `,l.jsx(n.code,{children:`'vi'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Safe Input Handling`}),` — Pure, side-effect-free function that gracefully returns `,l.jsx(n.code,{children:`undefined`}),` for invalid, empty, or non-string inputs.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`code?: unknown`}),` — Language-country code, country code, or language code to resolve.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Returns:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`GeoItem | undefined`}),` — The matched geographic data object, or `,l.jsx(n.code,{children:`undefined`}),` if not found.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { toGeoItem } from '@dxtmisha/functional-basic'

// 1. Full locale code (including underscores, case variations, and BCP-47)
toGeoItem('en-US') // { country: 'US', language: 'en', ... }
toGeoItem('en_US') // { country: 'US', language: 'en', ... }
toGeoItem('RU-ru') // { country: 'RU', language: 'ru', ... }
toGeoItem('en-gb') // { country: 'GB', language: 'en', ... }
toGeoItem('zh-Hans-CN') // { country: 'CN', language: 'zh', ... }

// 2. Country code
toGeoItem('VN')    // { country: 'VN', language: 'vi', ... }
toGeoItem('UK')    // { country: 'GB', language: 'en', ... }

// 3. Language code
toGeoItem('ru')    // { country: 'RU', language: 'ru', ... }

// 4. Invalid or non-matching code
toGeoItem('XYZ')   // undefined
toGeoItem(null)    // undefined
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};