import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isIntegerBetween - Check value within integer bounds`}),`
`,c.jsx(t.h1,{id:`isintegerbetween`,children:c.jsx(t.code,{children:`isIntegerBetween`})}),`
`,c.jsxs(t.p,{children:[`Checks whether a number belongs to the half-open interval defined by `,c.jsx(t.code,{children:`between`}),`.`]}),`
`,c.jsxs(t.p,{children:[`The lower bound is `,c.jsx(t.code,{children:`Math.floor(between)`}),`, rounded toward negative infinity. The lower bound is included and the upper bound is excluded. If either argument is `,c.jsx(t.code,{children:`NaN`}),` or infinite, the function returns `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Formula representation: `,c.jsx(t.code,{children:`floor(between) <= value < floor(between) + 1`})]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: number`}),` — The comparative number undergoing the test.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`between: number`}),` — The base origin dictating the interval bounds via mathematical floor rounding.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if the value belongs to the interval, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isIntegerBetween } from '@dxtmisha/functional-basic'

// Formed Interval: [5, 6)
console.log(isIntegerBetween(5.2, 5.8)) // true (Math.floor(5.8) = 5)
console.log(isIntegerBetween(5.99, 5))  // true
console.log(isIntegerBetween(6, 5))     // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};