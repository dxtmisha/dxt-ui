import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isFilled - Check if a value is filled`}),`
`,c.jsx(t.h1,{id:`isfilled`,children:c.jsx(t.code,{children:`isFilled`})}),`
`,c.jsx(t.p,{children:`A versatile utility for confirming whether a given variable is meaningfully "filled" with data. This function intelligently inspects an array of types including numbers, strings, booleans, arrays, and standard objects to evaluate emptiness beyond basic JavaScript falsiness.`}),`
`,c.jsxs(t.p,{children:[`Unlike the generic truthy check (`,c.jsx(t.code,{children:`if (value)`}),`), `,c.jsx(t.code,{children:`isFilled`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Resolves arrays as empty (`,c.jsx(t.code,{children:`false`}),`) if their `,c.jsx(t.code,{children:`.length`}),` equals 0.`]}),`
`,c.jsxs(t.li,{children:[`Assesses collections (`,c.jsx(t.code,{children:`Map`}),`, `,c.jsx(t.code,{children:`Set`}),`) as empty (`,c.jsx(t.code,{children:`false`}),`) if their `,c.jsx(t.code,{children:`.size`}),` equals 0.`]}),`
`,c.jsxs(t.li,{children:[`Assesses objects as empty (`,c.jsx(t.code,{children:`false`}),`) when they have no own properties or all own values are `,c.jsx(t.code,{children:`null`}),` or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Treats `,c.jsx(t.code,{children:`Date`}),` instances as filled (`,c.jsx(t.code,{children:`true`}),`) if the date is valid (not `,c.jsx(t.code,{children:`NaN`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Flags definitive string placeholders like `,c.jsx(t.code,{children:`'undefined'`}),`, `,c.jsx(t.code,{children:`'null'`}),`, `,c.jsx(t.code,{children:`'false'`}),`, `,c.jsx(t.code,{children:`'[]'`}),` as entirely empty.`]}),`
`,c.jsxs(t.li,{children:[`Out of the box, treats the string `,c.jsx(t.code,{children:`'0'`}),` as empty, although this is modularly configurable via the secondary `,c.jsx(t.code,{children:`zeroTrue`}),` prop.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T`}),` — The targeted input value of any type anticipating validation (optional).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`zeroTrue?: boolean`}),` — (Optional) When flagged as `,c.jsx(t.code,{children:`true`}),`, interprets the explicit string `,c.jsx(t.code,{children:`'0'`}),` as meaningfully filled (returns `,c.jsx(t.code,{children:`true`}),`), avoiding its traditional falsy deduction.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` (`,c.jsx(t.code,{children:`value is Exclude<T, EmptyValue>`}),`) — Emits `,c.jsx(t.code,{children:`true`}),` if the variable is populated, or `,c.jsx(t.code,{children:`false`}),` when empty. This acts as a TypeScript type guard narrowing out `,c.jsx(t.code,{children:`EmptyValue`}),` definitions.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isFilled } from '@dxtmisha/functional-basic'

console.log(isFilled('Some text')) // true
console.log(isFilled(100)) // true
console.log(isFilled([1, 2, 3])) // true
console.log(isFilled({ data: 'ok' })) // true
console.log(isFilled(new Date())) // true

// Scenarios evaluated as empty
console.log(isFilled('')) // false
console.log(isFilled([])) // false
console.log(isFilled({ a: null })) // false
console.log(isFilled('null')) // false
console.log(isFilled('0')) // false
console.log(isFilled(new Date('invalid'))) // false

// Applying zeroTrue override
console.log(isFilled('0', true)) // true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};