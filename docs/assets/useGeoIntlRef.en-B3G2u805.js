import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useGeoIntlRef - Data Formatting`}),`
`,c.jsx(t.h1,{id:`usegeointlref`,children:c.jsx(t.code,{children:`useGeoIntlRef`})}),`
`,c.jsxs(t.p,{children:[`A composable that returns an instance of the `,c.jsx(t.code,{children:`GeoIntlRef`}),` class for working with internationalization and data formatting (numbers, currencies, dates, etc.) based on the current locale.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: RefOrNormal<string>`}),` — Locale, country, or language code (supports a reactive `,c.jsx(t.code,{children:`Ref`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Returns (`,c.jsx(t.code,{children:`GeoIntlRef`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`A `,c.jsx(t.code,{children:`GeoIntlRef`}),` class object providing methods for reactive formatting.`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`geointlref-methods`,children:[c.jsx(t.code,{children:`GeoIntlRef`}),` Methods`]}),`
`,c.jsx(t.p,{children:`The class provides reactive methods for formatting. All available methods of this class can be found in the GeoIntlRef description.`}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useGeoIntlRef } from '@dxtmisha/functional'

const intl = useGeoIntlRef()

// Reactive number formatting
const formattedNumber = intl.number(1234.56) // "1,234.56" (for en-US)

// Currency formatting
const price = intl.currency(1000, 'USD') // "$1,000.00"
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};