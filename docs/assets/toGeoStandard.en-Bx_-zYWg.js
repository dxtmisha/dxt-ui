import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Geo & Locale/toGeoStandard - Converting GeoItem to standard locale string`}),`
`,l.jsx(t.h1,{id:`togeostandard`,children:l.jsx(t.code,{children:`toGeoStandard`})}),`
`,l.jsxs(t.p,{children:[`Converts a geographic data item (`,l.jsx(t.code,{children:`GeoItem`}),`) into a standard locale string formatted as `,l.jsx(t.code,{children:`'language-country'`}),` (e.g., `,l.jsx(t.code,{children:`'en-US'`}),`, `,l.jsx(t.code,{children:`'ru-RU'`}),`, `,l.jsx(t.code,{children:`'vi-VN'`}),`). Supports optional language override and a raw flag to skip redundant language normalization.`]}),`
`,l.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsxs(t.strong,{children:[`Standard `,l.jsx(t.code,{children:`'language-country'`}),` Formatting`]}),` — Constructs a canonical locale string from `,l.jsx(t.code,{children:`language`}),` and `,l.jsx(t.code,{children:`country`}),` properties.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Language Override`}),` — Allows specifying an alternative language for the given country, validated via `,l.jsx(t.code,{children:`toLanguage`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsxs(t.strong,{children:[l.jsx(t.code,{children:`raw`}),` Flag`]}),` — Skips secondary language normalization when working with pre-resolved values or custom subtags.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Safe Handling`}),` — Gracefully returns an empty string when the input `,l.jsx(t.code,{children:`item`}),` is nullish.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`item?: GeoItem | null`}),` — Geographic data object.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`language?: string | null`}),` — Optional language code override.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`raw?: boolean`}),` — Whether to skip language normalization via `,l.jsx(t.code,{children:`toLanguage`}),` when `,l.jsx(t.code,{children:`true`}),`.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Returns:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`string`}),` — Standard locale code string or an empty string.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { toGeoStandard } from '@dxtmisha/functional-basic'

const vietnam = { country: 'VN', language: 'vi' }
const usa = { country: 'US', language: 'en' }

// 1. Standard conversion
toGeoStandard(vietnam) // 'vi-VN'
toGeoStandard(usa)     // 'en-US'

// 2. Language override (normalized via toLanguage)
toGeoStandard(vietnam, 'en') // 'en-VN'
toGeoStandard(usa, 'ua')     // 'uk-US'

// 3. Raw flag (skips normalization)
toGeoStandard(vietnam, 'custom-lang', true) // 'custom-lang-VN'

// 4. Boundary cases
toGeoStandard(undefined) // ''
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};