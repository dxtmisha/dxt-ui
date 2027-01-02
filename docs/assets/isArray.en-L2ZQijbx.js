import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isArray - Check if value is an array`}),`
`,c.jsx(t.h1,{id:`isarray`,children:c.jsx(t.code,{children:`isArray`})}),`
`,c.jsx(t.p,{children:`Checks if the values are arrays.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — input target value of any type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<T = unknown>`}),` — optional generic specifying the item type of the resultant array `,c.jsx(t.code,{children:`T[]`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`value is T[]`}),` (`,c.jsx(t.code,{children:`boolean`}),`) — `,c.jsx(t.code,{children:`true`}),` if the value is an array (`,c.jsx(t.code,{children:`Array.isArray(value)`}),`), otherwise `,c.jsx(t.code,{children:`false`}),`. Acts as a TypeScript type guard narrowing the checked value to `,c.jsx(t.code,{children:`T[]`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isArray } from '@dxtmisha/functional-basic'

console.log(isArray([1, 2, 3])) // true
console.log(isArray({})) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};