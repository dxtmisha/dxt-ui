import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Geo & Locale/toGeoItemFull - Transforming GeoItem to GeoItemFull`}),`
`,l.jsx(t.h1,{id:`togeoitemfull`,children:l.jsx(t.code,{children:`toGeoItemFull`})}),`
`,l.jsxs(t.p,{children:[`Transforms a basic geographic item (`,l.jsx(t.code,{children:`GeoItem`}),`) into a full geographic item (`,l.jsx(t.code,{children:`GeoItemFull`}),`) with resolved location fields (`,l.jsx(t.code,{children:`standard`}),`, `,l.jsx(t.code,{children:`location`}),`, `,l.jsx(t.code,{children:`locationCountry`}),`, `,l.jsx(t.code,{children:`locationLanguage`}),`) and default fallback values (`,l.jsx(t.code,{children:`firstDay`}),`).`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`item: GeoItem`}),` — Base geographic data object.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`code?: string`}),` — Optional locale, country, or language code used to resolve active location overrides.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Returns:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`GeoItemFull`}),` — Enriched geographic data object with resolved location and standard locale metadata.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { toGeoItemFull } from '@dxtmisha/functional-basic'

const baseVn = { country: 'VN', language: 'vi', firstDay: 'Mo' }

// 1. Default transformation
toGeoItemFull(baseVn)
// { country: 'VN', language: 'vi', firstDay: 'Mo', standard: 'vi-VN', location: 'vi-VN', locationCountry: 'VN', locationLanguage: 'vi' }

// 2. Custom language-country code override
toGeoItemFull(baseVn, 'en-VN')
// { country: 'VN', language: 'vi', firstDay: 'Mo', standard: 'en-VN', location: 'en-VN', locationCountry: 'VN', locationLanguage: 'en' }
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};