import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Geo & Locale/toGeoStandard - Converting GeoItem to standard locale string`}),`
`,l.jsx(n.h1,{id:`togeostandard`,children:l.jsx(n.code,{children:`toGeoStandard`})}),`
`,l.jsxs(n.p,{children:[`Converts a geographic data item (`,l.jsx(n.code,{children:`GeoItem`}),`) into a standard locale string formatted as `,l.jsx(n.code,{children:`'language-country'`}),` (e.g., `,l.jsx(n.code,{children:`'en-US'`}),`, `,l.jsx(n.code,{children:`'ru-RU'`}),`, `,l.jsx(n.code,{children:`'vi-VN'`}),`). Supports optional language override and a raw flag to skip redundant language normalization.`]}),`
`,l.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsxs(n.strong,{children:[`Standard `,l.jsx(n.code,{children:`'language-country'`}),` Formatting`]}),` — Constructs a canonical locale string from `,l.jsx(n.code,{children:`language`}),` and `,l.jsx(n.code,{children:`country`}),` properties.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Language Override`}),` — Allows specifying an alternative language for the given country, validated via `,l.jsx(n.code,{children:`toLanguage`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsxs(n.strong,{children:[l.jsx(n.code,{children:`raw`}),` Flag`]}),` — Skips secondary language normalization when working with pre-resolved values or custom subtags.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Safe Handling`}),` — Gracefully returns an empty string when the input `,l.jsx(n.code,{children:`item`}),` is nullish.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`item?: GeoItem | null`}),` — Geographic data object.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`language?: string | null`}),` — Optional language code override.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`raw?: boolean`}),` — Whether to skip language normalization via `,l.jsx(n.code,{children:`toLanguage`}),` when `,l.jsx(n.code,{children:`true`}),`.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Returns:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`string`}),` — Standard locale code string or an empty string.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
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
`})]})}function r(e={}){let{wrapper:n}={...i(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(o,{...e})}):o(e)}var l;function u(){return(u=e((()=>{l=t(),n(),a()})))()}u();export{r as default};