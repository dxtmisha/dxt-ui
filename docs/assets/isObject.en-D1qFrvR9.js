import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isObject - Check if value is an object`}),`
`,c.jsx(t.h1,{id:`isobject`,children:c.jsx(t.code,{children:`isObject`})}),`
`,c.jsx(t.p,{children:`A foundational utility explicitly formulated for performing safe, immediate checks regarding whether a given argument legitimately constitutes an object.`}),`
`,c.jsxs(t.p,{children:[`In pure JavaScript logic, `,c.jsx(t.code,{children:`typeof null`}),` fundamentally yields the notorious `,c.jsx(t.code,{children:`'object'`}),` string result, inadvertently instigating phantom bugs. `,c.jsx(t.code,{children:`isObject`}),` expertly navigates around this notorious quirk by initiating a truthy checkpoint (`,c.jsx(t.code,{children:`Boolean(value)`}),`) completely shielding execution paths from `,c.jsx(t.code,{children:`null`}),` or undefined pitfalls prior to affirming the exact object type condition. Take caution to realize that structural arrays (`,c.jsx(t.code,{children:`[]`}),`) count as standard objects under JS protocols, so they successfully yield `,c.jsx(t.code,{children:`true`}),` here.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — Any subject evaluation target value of any type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<T = unknown>`}),` — Optional generic to define value typing in the returned `,c.jsx(t.code,{children:`ObjectItem<T>`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`value is ObjectItem<T>`}),` (`,c.jsx(t.code,{children:`boolean`}),`) — Yields `,c.jsx(t.code,{children:`true`}),` solely if the entity demonstrates fundamental object classification (`,c.jsx(t.code,{children:`typeof value === 'object'`}),` and non-null, including arrays). Returns `,c.jsx(t.code,{children:`false`}),` for primitives, `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, and functions. Acts as a TypeScript TypeGuard narrowing the checked value to `,c.jsx(t.code,{children:`ObjectItem<T>`}),` (`,c.jsx(t.code,{children:`Record<string, T>`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isObject } from '@dxtmisha/functional-basic'

console.log(isObject({ id: 1 })) // true
console.log(isObject([1, 2, 3])) // true (Arrays are strictly typed as objects underlying JS!)

// Safeguarded boundaries rejecting familiar JS snags
console.log(isObject(null)) // false
console.log(isObject(100)) // false
console.log(isObject('string')) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};