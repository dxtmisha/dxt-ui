import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isFilledOrNumber - Filled value or a number including zero`}),`
`,c.jsx(t.h1,{id:`isfilledornumber`,children:c.jsx(t.code,{children:`isFilledOrNumber`})}),`
`,c.jsxs(t.p,{children:[`Checks whether a value is filled `,c.jsx(t.strong,{children:`or`}),` represents a number, so `,c.jsx(t.code,{children:`0`}),` and `,c.jsx(t.code,{children:`'0'`}),` pass the check. Acts as a TypeScript type guard.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T`}),` — value to check.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Returns:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` for filled values, `,c.jsx(t.code,{children:`0`}),` and `,c.jsx(t.code,{children:`'0'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isFilledOrNumber } from '@dxtmisha/functional-basic'

isFilledOrNumber(0) // true
isFilledOrNumber('0') // true
isFilledOrNumber('') // false
isFilledOrNumber(undefined) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};