import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Arrays & Collections/getLast - Get the last element`}),`
`,c.jsx(t.h1,{id:`getlast`,children:c.jsx(t.code,{children:`getLast`})}),`
`,c.jsx(t.p,{children:`Returns the last element of an array or object. If the value is a primitive, returns the value itself.`}),`
`,c.jsxs(t.p,{children:[`Empty arrays and objects, as well as an empty final array slot, return `,c.jsx(t.code,{children:`undefined`}),`. Object values follow `,c.jsx(t.code,{children:`Object.values`}),` order: only own enumerable string-keyed properties are included; inherited properties and symbols are excluded.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T | readonly T[] | Record<PropertyKey, T>`}),` — input value.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`T`}),` — the declared TypeScript return type for the last element or unchanged input value. At runtime, empty collections can also return `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getLast } from '@dxtmisha/functional-basic'

console.log(getLast([1, 2, 3])) // 3
console.log(getLast({ a: 1, b: 2 })) // 2
console.log(getLast('string')) // 'string'
console.log(getLast([])) // undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};