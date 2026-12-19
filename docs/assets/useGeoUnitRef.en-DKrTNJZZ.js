import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Composables/useGeoUnitRef - Unit Formatting`}),`
`,c.jsx(n.h1,{id:`usegeounitref`,children:c.jsx(n.code,{children:`useGeoUnitRef`})}),`
`,c.jsxs(n.p,{children:[`A composable that returns an instance of the `,c.jsx(n.code,{children:`GeoUnitRef`}),` class for reactive formatting and automatic regional conversion of measurement units (length, area, weight, volume, temperature, speed).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string>`}),` — Locale, country, or language code (supports a reactive `,c.jsx(n.code,{children:`Ref`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Returns (`,c.jsx(n.code,{children:`GeoUnitRef`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`A `,c.jsx(n.code,{children:`GeoUnitRef`}),` class object providing methods for reactive unit formatting.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useGeoUnitRef } from '@dxtmisha/functional'

const unit = useGeoUnitRef()

// Reactive formatting of distance and weight based on regional settings
const distance = unit.kilometer(10)
const weight = unit.gram(500)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};