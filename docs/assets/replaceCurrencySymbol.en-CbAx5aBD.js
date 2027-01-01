import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/replaceCurrencySymbol - Unified currency symbols`}),`
`,c.jsx(t.h1,{id:`replacecurrencysymbol`,children:c.jsx(t.code,{children:`replaceCurrencySymbol`})}),`
`,c.jsxs(t.p,{children:[`Replaces currency symbols in a formatted string so that the browser `,c.jsx(t.code,{children:`Intl`}),` output matches the server one. The replacement rules come from `,c.jsx(t.code,{children:`currencySymbolList`}),` of `,c.jsx(t.code,{children:`@dxtmisha/media`}),`; some of them apply only to particular locales.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: string`}),` — formatted string or currency symbol.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`location?: string`}),` — locale such as `,c.jsx(t.code,{children:`en-US`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Returns:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string`}),` — the string with replaced symbols; an empty string for empty input.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { replaceCurrencySymbol } from '@dxtmisha/functional-basic'

const price = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(10)

replaceCurrencySymbol(price, 'en-US')
replaceCurrencySymbol(undefined) // ''
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};