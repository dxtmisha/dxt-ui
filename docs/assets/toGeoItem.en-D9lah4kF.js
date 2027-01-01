import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Geo & Locale/toGeoItem - Resolving GeoItem by code`}),`
`,l.jsx(t.h1,{id:`togeoitem`,children:l.jsx(t.code,{children:`toGeoItem`})}),`
`,l.jsxs(t.p,{children:[`Resolves geographic country and locale data (`,l.jsx(t.code,{children:`GeoItem`}),`) from a language-country code, country code, or language code via `,l.jsx(t.code,{children:`GeoList`}),`.`]}),`
`,l.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Full Locale Tag Resolution`}),` — Matches combined locale strings in language-country or country-language format (e.g., `,l.jsx(t.code,{children:`'en-US'`}),`, `,l.jsx(t.code,{children:`'RU-ru'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Country Code Fallback`}),` — Resolves country data by 2-letter ISO country code or alternative aliases (e.g., `,l.jsx(t.code,{children:`'US'`}),`, `,l.jsx(t.code,{children:`'VN'`}),`, `,l.jsx(t.code,{children:`'UK'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Language Code Fallback`}),` — Resolves default country data for language codes (e.g., `,l.jsx(t.code,{children:`'ru'`}),`, `,l.jsx(t.code,{children:`'vi'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Safe Input Handling`}),` — Pure, side-effect-free function that gracefully returns `,l.jsx(t.code,{children:`undefined`}),` for invalid, empty, or non-string inputs.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`code?: unknown`}),` — Language-country code, country code, or language code to resolve.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Returns:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`GeoItem | undefined`}),` — The matched geographic data object, or `,l.jsx(t.code,{children:`undefined`}),` if not found.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};