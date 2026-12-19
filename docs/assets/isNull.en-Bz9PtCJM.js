import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isNull - Check for null or undefined`}),`
`,c.jsx(n.h1,{id:`isnull`,children:c.jsx(n.code,{children:`isNull`})}),`
`,c.jsxs(n.p,{children:[`An explicit, stringent utility focused entirely on confirming if a presented variable strictly equals either `,c.jsx(n.code,{children:`null`}),` or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Distinguished from a conventional negative falsy check like `,c.jsx(n.code,{children:`!value`}),` (which intercepts valid zeroes `,c.jsx(n.code,{children:`0`}),`, vacuous strings `,c.jsx(n.code,{children:`''`}),`, and `,c.jsx(n.code,{children:`false`}),` toggles), this function deliberately sidesteps those values, honing in flawlessly on absent definitions.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T`}),` — Any inclusive subject variable requested to be verified (optional).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` (`,c.jsx(n.code,{children:`value is T & Undefined`}),`) — Returns `,c.jsx(n.code,{children:`true`}),` uniformly whenever confronted with a raw `,c.jsx(n.code,{children:`null`}),` or an isolated `,c.jsx(n.code,{children:`undefined`}),` marker. It likewise fulfills the responsibility as a TypeScript type guard, securely minimizing the scope to `,c.jsx(n.code,{children:`T & Undefined`}),` (`,c.jsx(n.code,{children:`null | undefined`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isNull } from '@dxtmisha/functional-basic'

console.log(isNull(null)) // true
console.log(isNull(undefined)) // true

// Routine falsy traps revert as false logically
console.log(isNull(0)) // false
console.log(isNull('')) // false
console.log(isNull(false)) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};