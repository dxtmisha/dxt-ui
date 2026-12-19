import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isArray - Check if value is an array`}),`
`,c.jsx(n.h1,{id:`isarray`,children:c.jsx(n.code,{children:`isArray`})}),`
`,c.jsx(n.p,{children:`Checks if the values are arrays.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — input target value of any type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<T = unknown>`}),` — optional generic specifying the item type of the resultant array `,c.jsx(n.code,{children:`T[]`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`value is T[]`}),` (`,c.jsx(n.code,{children:`boolean`}),`) — `,c.jsx(n.code,{children:`true`}),` if the value is an array (`,c.jsx(n.code,{children:`Array.isArray(value)`}),`), otherwise `,c.jsx(n.code,{children:`false`}),`. Acts as a TypeScript type guard narrowing the checked value to `,c.jsx(n.code,{children:`T[]`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isArray } from '@dxtmisha/functional-basic'

console.log(isArray([1, 2, 3])) // true
console.log(isArray({})) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};