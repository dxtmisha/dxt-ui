import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/replaceCurrencySymbol - Unified currency symbols`}),`
`,c.jsx(n.h1,{id:`replacecurrencysymbol`,children:c.jsx(n.code,{children:`replaceCurrencySymbol`})}),`
`,c.jsxs(n.p,{children:[`Replaces currency symbols in a formatted string so that the browser `,c.jsx(n.code,{children:`Intl`}),` output matches the server one. The replacement rules come from `,c.jsx(n.code,{children:`currencySymbolList`}),` of `,c.jsx(n.code,{children:`@dxtmisha/media`}),`; some of them apply only to particular locales.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: string`}),` — formatted string or currency symbol.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`location?: string`}),` — locale such as `,c.jsx(n.code,{children:`en-US`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string`}),` — the string with replaced symbols; an empty string for empty input.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { replaceCurrencySymbol } from '@dxtmisha/functional-basic'

const price = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(10)

replaceCurrencySymbol(price, 'en-US')
replaceCurrencySymbol(undefined) // ''
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};