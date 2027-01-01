import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useGeoUnitRef - Unit Formatting`}),`
`,c.jsx(t.h1,{id:`usegeounitref`,children:c.jsx(t.code,{children:`useGeoUnitRef`})}),`
`,c.jsxs(t.p,{children:[`A composable that returns an instance of the `,c.jsx(t.code,{children:`GeoUnitRef`}),` class for reactive formatting and automatic regional conversion of measurement units (length, area, weight, volume, temperature, speed).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: RefOrNormal<string>`}),` — Locale, country, or language code (supports a reactive `,c.jsx(t.code,{children:`Ref`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Returns (`,c.jsx(t.code,{children:`GeoUnitRef`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`A `,c.jsx(t.code,{children:`GeoUnitRef`}),` class object providing methods for reactive unit formatting.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useGeoUnitRef } from '@dxtmisha/functional'

const unit = useGeoUnitRef()

// Reactive formatting of distance and weight based on regional settings
const distance = unit.kilometer(10)
const weight = unit.gram(500)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};