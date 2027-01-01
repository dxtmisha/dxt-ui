import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isFilledOrNumber - Filled value or a number including zero`}),`
`,c.jsx(n.h1,{id:`isfilledornumber`,children:c.jsx(n.code,{children:`isFilledOrNumber`})}),`
`,c.jsxs(n.p,{children:[`Checks whether a value is filled `,c.jsx(n.strong,{children:`or`}),` represents a number, so `,c.jsx(n.code,{children:`0`}),` and `,c.jsx(n.code,{children:`'0'`}),` pass the check. Acts as a TypeScript type guard.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T`}),` — value to check.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` for filled values, `,c.jsx(n.code,{children:`0`}),` and `,c.jsx(n.code,{children:`'0'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isFilledOrNumber } from '@dxtmisha/functional-basic'

isFilledOrNumber(0) // true
isFilledOrNumber('0') // true
isFilledOrNumber('') // false
isFilledOrNumber(undefined) // false
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};