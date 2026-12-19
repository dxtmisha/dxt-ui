import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isFilled - Check if a value is filled`}),`
`,c.jsx(n.h1,{id:`isfilled`,children:c.jsx(n.code,{children:`isFilled`})}),`
`,c.jsx(n.p,{children:`A versatile utility for confirming whether a given variable is meaningfully "filled" with data. This function intelligently inspects an array of types including numbers, strings, booleans, arrays, and standard objects to evaluate emptiness beyond basic JavaScript falsiness.`}),`
`,c.jsxs(n.p,{children:[`Unlike the generic truthy check (`,c.jsx(n.code,{children:`if (value)`}),`), `,c.jsx(n.code,{children:`isFilled`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Resolves arrays as empty (`,c.jsx(n.code,{children:`false`}),`) if their `,c.jsx(n.code,{children:`.length`}),` equals 0.`]}),`
`,c.jsxs(n.li,{children:[`Assesses collections (`,c.jsx(n.code,{children:`Map`}),`, `,c.jsx(n.code,{children:`Set`}),`) as empty (`,c.jsx(n.code,{children:`false`}),`) if their `,c.jsx(n.code,{children:`.size`}),` equals 0.`]}),`
`,c.jsxs(n.li,{children:[`Assesses objects as empty (`,c.jsx(n.code,{children:`false`}),`) when they have no own properties or all own values are `,c.jsx(n.code,{children:`null`}),` or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Treats `,c.jsx(n.code,{children:`Date`}),` instances as filled (`,c.jsx(n.code,{children:`true`}),`) if the date is valid (not `,c.jsx(n.code,{children:`NaN`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Flags definitive string placeholders like `,c.jsx(n.code,{children:`'undefined'`}),`, `,c.jsx(n.code,{children:`'null'`}),`, `,c.jsx(n.code,{children:`'false'`}),`, `,c.jsx(n.code,{children:`'[]'`}),` as entirely empty.`]}),`
`,c.jsxs(n.li,{children:[`Out of the box, treats the string `,c.jsx(n.code,{children:`'0'`}),` as empty, although this is modularly configurable via the secondary `,c.jsx(n.code,{children:`zeroTrue`}),` prop.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T`}),` — The targeted input value of any type anticipating validation (optional).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`zeroTrue?: boolean`}),` — (Optional) When flagged as `,c.jsx(n.code,{children:`true`}),`, interprets the explicit string `,c.jsx(n.code,{children:`'0'`}),` as meaningfully filled (returns `,c.jsx(n.code,{children:`true`}),`), avoiding its traditional falsy deduction.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` (`,c.jsx(n.code,{children:`value is Exclude<T, EmptyValue>`}),`) — Emits `,c.jsx(n.code,{children:`true`}),` if the variable is populated, or `,c.jsx(n.code,{children:`false`}),` when empty. This acts as a TypeScript type guard narrowing out `,c.jsx(n.code,{children:`EmptyValue`}),` definitions.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isFilled } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};