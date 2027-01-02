import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isDifferent - Check for object differences`}),`
`,c.jsx(t.h1,{id:`isdifferent`,children:c.jsx(t.code,{children:`isDifferent`})}),`
`,c.jsx(t.p,{children:`Performs a shallow comparison of objects or mutable/readonly arrays.`}),`
`,c.jsxs(t.p,{children:[`The function first executes a fast referential equality check $O(1)$. If the references differ, it compares their own enumerable string keys. Symbols and non-enumerable properties are ignored. Matching keys are checked with `,c.jsx(t.code,{children:`Object.is`}),`: `,c.jsx(t.code,{children:`NaN`}),` equals `,c.jsx(t.code,{children:`NaN`}),`, while `,c.jsx(t.code,{children:`+0`}),` differs from `,c.jsx(t.code,{children:`-0`}),`. Nested objects and functions are compared by reference. Missing keys differ from present keys with `,c.jsx(t.code,{children:`undefined`}),` values.`]}),`
`,c.jsxs(t.p,{children:[`Equal nullish inputs return `,c.jsx(t.code,{children:`false`}),`; `,c.jsx(t.code,{children:`null`}),` and `,c.jsx(t.code,{children:`undefined`}),` differ from each other and from objects or arrays.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: ObjectItem<T> | readonly T[] | null`}),` — The current object or array.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`old?: ObjectItem<T> | readonly T[] | null`}),` — The previous object or array.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` if differences are detected between the objects (by property count, key presence, or value inequality), or `,c.jsx(t.code,{children:`false`}),` if they are identical.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isDifferent } from '@dxtmisha/functional-basic'

const oldState = { id: 1, active: false }
const newState = { id: 1, active: true }

// Objects differ in the \`active\` property
console.log(isDifferent(newState, oldState)) // true

const sameState = { id: 1, active: false }

// Own enumerable keys and their values match
console.log(isDifferent(sameState, oldState)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};