import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isDifferent - Check for object differences`}),`
`,c.jsx(n.h1,{id:`isdifferent`,children:c.jsx(n.code,{children:`isDifferent`})}),`
`,c.jsx(n.p,{children:`Performs a shallow comparison of objects or mutable/readonly arrays.`}),`
`,c.jsxs(n.p,{children:[`The function first executes a fast referential equality check $O(1)$. If the references differ, it compares their own enumerable string keys. Symbols and non-enumerable properties are ignored. Matching keys are checked with `,c.jsx(n.code,{children:`Object.is`}),`: `,c.jsx(n.code,{children:`NaN`}),` equals `,c.jsx(n.code,{children:`NaN`}),`, while `,c.jsx(n.code,{children:`+0`}),` differs from `,c.jsx(n.code,{children:`-0`}),`. Nested objects and functions are compared by reference. Missing keys differ from present keys with `,c.jsx(n.code,{children:`undefined`}),` values.`]}),`
`,c.jsxs(n.p,{children:[`Equal nullish inputs return `,c.jsx(n.code,{children:`false`}),`; `,c.jsx(n.code,{children:`null`}),` and `,c.jsx(n.code,{children:`undefined`}),` differ from each other and from objects or arrays.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: ObjectItem<T> | readonly T[] | null`}),` — The current object or array.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`old?: ObjectItem<T> | readonly T[] | null`}),` — The previous object or array.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` if differences are detected between the objects (by property count, key presence, or value inequality), or `,c.jsx(n.code,{children:`false`}),` if they are identical.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isDifferent } from '@dxtmisha/functional-basic'

const oldState = { id: 1, active: false }
const newState = { id: 1, active: true }

// Objects differ in the \`active\` property
console.log(isDifferent(newState, oldState)) // true

const sameState = { id: 1, active: false }

// Own enumerable keys and their values match
console.log(isDifferent(sameState, oldState)) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};