import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/canFormatNumber - Check whether to format a number`}),`
`,c.jsx(t.h1,{id:`canformatnumber`,children:c.jsx(t.code,{children:`canFormatNumber`})}),`
`,c.jsxs(t.p,{children:[`Checks `,c.jsx(t.strong,{children:`finite numbers`}),` and strings using `,c.jsx(t.code,{children:`isFilled(value.trim(), true)`}),`. Strings need not be numeric.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: NumberOrString`}),` — Number or string to display.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`formatting?: boolean`}),` — Only `,c.jsx(t.code,{children:`false`}),` disables formatting.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns`}),` `,c.jsx(t.code,{children:`boolean`})]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { canFormatNumber } from '@dxtmisha/functional-basic'

canFormatNumber(0) // true
canFormatNumber(' 0 ') // true
canFormatNumber('abc') // true
canFormatNumber('   ') // false
canFormatNumber(Infinity) // false
canFormatNumber(42, false) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};