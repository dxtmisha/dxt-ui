import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/canFormatNumber - Check whether to format a number`}),`
`,c.jsx(n.h1,{id:`canformatnumber`,children:c.jsx(n.code,{children:`canFormatNumber`})}),`
`,c.jsxs(n.p,{children:[`Checks `,c.jsx(n.strong,{children:`finite numbers`}),` and strings using `,c.jsx(n.code,{children:`isFilled(value.trim(), true)`}),`. Strings need not be numeric.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: NumberOrString`}),` — Number or string to display.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`formatting?: boolean`}),` — Only `,c.jsx(n.code,{children:`false`}),` disables formatting.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns`}),` `,c.jsx(n.code,{children:`boolean`})]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { canFormatNumber } from '@dxtmisha/functional-basic'

canFormatNumber(0) // true
canFormatNumber(' 0 ') // true
canFormatNumber('abc') // true
canFormatNumber('   ') // false
canFormatNumber(Infinity) // false
canFormatNumber(42, false) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};