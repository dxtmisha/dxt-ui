import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Numbers & Math/random - Generate a random number`}),`
`,c.jsx(t.h1,{id:`random`,children:c.jsx(t.code,{children:`random`})}),`
`,c.jsxs(t.p,{children:[`Generates and returns a random integer within a specified range from `,c.jsx(t.code,{children:`min`}),` to `,c.jsx(t.code,{children:`max`}),` inclusive.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`min: number`}),` — The lowest possible value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`max: number`}),` — The highest possible value.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`number`}),` — A random integer within `,c.jsx(t.code,{children:`[min, max]`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { random } from '@dxtmisha/functional-basic'

// Random integer between 1 and 10 (inclusive)
console.log(random(1, 10)) // e.g., 7

// Negative and zero-crossing ranges
console.log(random(-5, 5)) // e.g., -2

// Identical min and max
console.log(random(42, 42)) // 42
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};