import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Composables/useGeoIntlRef - Data Formatting`}),`
`,c.jsx(n.h1,{id:`usegeointlref`,children:c.jsx(n.code,{children:`useGeoIntlRef`})}),`
`,c.jsxs(n.p,{children:[`A composable that returns an instance of the `,c.jsx(n.code,{children:`GeoIntlRef`}),` class for working with internationalization and data formatting (numbers, currencies, dates, etc.) based on the current locale.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string>`}),` — Locale, country, or language code (supports a reactive `,c.jsx(n.code,{children:`Ref`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Returns (`,c.jsx(n.code,{children:`GeoIntlRef`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`A `,c.jsx(n.code,{children:`GeoIntlRef`}),` class object providing methods for reactive formatting.`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`geointlref-methods`,children:[c.jsx(n.code,{children:`GeoIntlRef`}),` Methods`]}),`
`,c.jsx(n.p,{children:`The class provides reactive methods for formatting. All available methods of this class can be found in the GeoIntlRef description.`}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useGeoIntlRef } from '@dxtmisha/functional'

const intl = useGeoIntlRef()

// Reactive number formatting
const formattedNumber = intl.number(1234.56) // "1,234.56" (for en-US)

// Currency formatting
const price = intl.currency(1000, 'USD') // "$1,000.00"
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};