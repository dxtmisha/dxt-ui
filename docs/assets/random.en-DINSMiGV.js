import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Numbers & Math/random - Generate a random number`}),`
`,c.jsx(n.h1,{id:`random`,children:c.jsx(n.code,{children:`random`})}),`
`,c.jsxs(n.p,{children:[`Generates and returns a random integer within a specified range from `,c.jsx(n.code,{children:`min`}),` to `,c.jsx(n.code,{children:`max`}),` inclusive.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`min: number`}),` — The lowest possible value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`max: number`}),` — The highest possible value.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`number`}),` — A random integer within `,c.jsx(n.code,{children:`[min, max]`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { random } from '@dxtmisha/functional-basic'

// Random integer between 1 and 10 (inclusive)
console.log(random(1, 10)) // e.g., 7

// Negative and zero-crossing ranges
console.log(random(-5, 5)) // e.g., -2

// Identical min and max
console.log(random(42, 42)) // 42
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};