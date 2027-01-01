import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isIntegerBetween - Check value within integer bounds`}),`
`,c.jsx(n.h1,{id:`isintegerbetween`,children:c.jsx(n.code,{children:`isIntegerBetween`})}),`
`,c.jsxs(n.p,{children:[`Checks whether a number belongs to the half-open interval defined by `,c.jsx(n.code,{children:`between`}),`.`]}),`
`,c.jsxs(n.p,{children:[`The lower bound is `,c.jsx(n.code,{children:`Math.floor(between)`}),`, rounded toward negative infinity. The lower bound is included and the upper bound is excluded. If either argument is `,c.jsx(n.code,{children:`NaN`}),` or infinite, the function returns `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Formula representation: `,c.jsx(n.code,{children:`floor(between) <= value < floor(between) + 1`})]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: number`}),` — The comparative number undergoing the test.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`between: number`}),` — The base origin dictating the interval bounds via mathematical floor rounding.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if the value belongs to the interval, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isIntegerBetween } from '@dxtmisha/functional-basic'

// Formed Interval: [5, 6)
console.log(isIntegerBetween(5.2, 5.8)) // true (Math.floor(5.8) = 5)
console.log(isIntegerBetween(5.99, 5))  // true
console.log(isIntegerBetween(6, 5))     // false
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};