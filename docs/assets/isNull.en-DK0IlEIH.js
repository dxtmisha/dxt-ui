import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isNull - Check for null or undefined`}),`
`,c.jsx(t.h1,{id:`isnull`,children:c.jsx(t.code,{children:`isNull`})}),`
`,c.jsxs(t.p,{children:[`An explicit, stringent utility focused entirely on confirming if a presented variable strictly equals either `,c.jsx(t.code,{children:`null`}),` or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Distinguished from a conventional negative falsy check like `,c.jsx(t.code,{children:`!value`}),` (which intercepts valid zeroes `,c.jsx(t.code,{children:`0`}),`, vacuous strings `,c.jsx(t.code,{children:`''`}),`, and `,c.jsx(t.code,{children:`false`}),` toggles), this function deliberately sidesteps those values, honing in flawlessly on absent definitions.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T`}),` — Any inclusive subject variable requested to be verified (optional).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` (`,c.jsx(t.code,{children:`value is T & Undefined`}),`) — Returns `,c.jsx(t.code,{children:`true`}),` uniformly whenever confronted with a raw `,c.jsx(t.code,{children:`null`}),` or an isolated `,c.jsx(t.code,{children:`undefined`}),` marker. It likewise fulfills the responsibility as a TypeScript type guard, securely minimizing the scope to `,c.jsx(t.code,{children:`T & Undefined`}),` (`,c.jsx(t.code,{children:`null | undefined`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isNull } from '@dxtmisha/functional-basic'

console.log(isNull(null)) // true
console.log(isNull(undefined)) // true

// Routine falsy traps revert as false logically
console.log(isNull(0)) // false
console.log(isNull('')) // false
console.log(isNull(false)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};