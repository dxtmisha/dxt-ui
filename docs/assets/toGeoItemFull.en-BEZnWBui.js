import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/functional-basic/Functions/Geo & Locale/toGeoItemFull - Transforming GeoItem to GeoItemFull`}),`
`,l.jsx(n.h1,{id:`togeoitemfull`,children:l.jsx(n.code,{children:`toGeoItemFull`})}),`
`,l.jsxs(n.p,{children:[`Transforms a basic geographic item (`,l.jsx(n.code,{children:`GeoItem`}),`) into a full geographic item (`,l.jsx(n.code,{children:`GeoItemFull`}),`) with resolved location fields (`,l.jsx(n.code,{children:`standard`}),`, `,l.jsx(n.code,{children:`location`}),`, `,l.jsx(n.code,{children:`locationCountry`}),`, `,l.jsx(n.code,{children:`locationLanguage`}),`) and default fallback values (`,l.jsx(n.code,{children:`firstDay`}),`).`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`item: GeoItem`}),` — Base geographic data object.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`code?: string`}),` — Optional locale, country, or language code used to resolve active location overrides.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Returns:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`GeoItemFull`}),` — Enriched geographic data object with resolved location and standard locale metadata.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { toGeoItemFull } from '@dxtmisha/functional-basic'

const baseVn = { country: 'VN', language: 'vi', firstDay: 'Mo' }

// 1. Default transformation
toGeoItemFull(baseVn)
// { country: 'VN', language: 'vi', firstDay: 'Mo', standard: 'vi-VN', location: 'vi-VN', locationCountry: 'VN', locationLanguage: 'vi' }

// 2. Custom language-country code override
toGeoItemFull(baseVn, 'en-VN')
// { country: 'VN', language: 'vi', firstDay: 'Mo', standard: 'en-VN', location: 'en-VN', locationCountry: 'VN', locationLanguage: 'en' }
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};