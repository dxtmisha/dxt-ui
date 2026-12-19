import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isObject - Check if value is an object`}),`
`,c.jsx(n.h1,{id:`isobject`,children:c.jsx(n.code,{children:`isObject`})}),`
`,c.jsx(n.p,{children:`A foundational utility explicitly formulated for performing safe, immediate checks regarding whether a given argument legitimately constitutes an object.`}),`
`,c.jsxs(n.p,{children:[`In pure JavaScript logic, `,c.jsx(n.code,{children:`typeof null`}),` fundamentally yields the notorious `,c.jsx(n.code,{children:`'object'`}),` string result, inadvertently instigating phantom bugs. `,c.jsx(n.code,{children:`isObject`}),` expertly navigates around this notorious quirk by initiating a truthy checkpoint (`,c.jsx(n.code,{children:`Boolean(value)`}),`) completely shielding execution paths from `,c.jsx(n.code,{children:`null`}),` or undefined pitfalls prior to affirming the exact object type condition. Take caution to realize that structural arrays (`,c.jsx(n.code,{children:`[]`}),`) count as standard objects under JS protocols, so they successfully yield `,c.jsx(n.code,{children:`true`}),` here.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — Any subject evaluation target value of any type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<T = unknown>`}),` — Optional generic to define value typing in the returned `,c.jsx(n.code,{children:`ObjectItem<T>`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`value is ObjectItem<T>`}),` (`,c.jsx(n.code,{children:`boolean`}),`) — Yields `,c.jsx(n.code,{children:`true`}),` solely if the entity demonstrates fundamental object classification (`,c.jsx(n.code,{children:`typeof value === 'object'`}),` and non-null, including arrays). Returns `,c.jsx(n.code,{children:`false`}),` for primitives, `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, and functions. Acts as a TypeScript TypeGuard narrowing the checked value to `,c.jsx(n.code,{children:`ObjectItem<T>`}),` (`,c.jsx(n.code,{children:`Record<string, T>`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isObject } from '@dxtmisha/functional-basic'

console.log(isObject({ id: 1 })) // true
console.log(isObject([1, 2, 3])) // true (Arrays are strictly typed as objects underlying JS!)

// Safeguarded boundaries rejecting familiar JS snags
console.log(isObject(null)) // false
console.log(isObject(100)) // false
console.log(isObject('string')) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};