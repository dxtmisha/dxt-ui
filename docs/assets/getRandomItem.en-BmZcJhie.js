import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Arrays & Collections/getRandomItem - Get a random element`}),`
`,c.jsx(r.h1,{id:`getrandomitem`,children:c.jsx(r.code,{children:`getRandomItem`})}),`
`,c.jsxs(r.p,{children:[`Returns a random element from an array or object. If the array or object is empty or missing, returns `,c.jsx(r.code,{children:`undefined`}),`. For primitive values, returns the value itself.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value?: T | readonly T[] | Record<string, T> | null`}),` — (Optional) input array, object, or value.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`T | undefined`}),` — a random element from the array or object, or `,c.jsx(r.code,{children:`undefined`}),` if empty.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getRandomItem } from '@dxtmisha/functional-basic'

console.log(getRandomItem([1, 2, 3, 4, 5])) // E.g., 3
console.log(getRandomItem({ a: 10, b: 20 })) // E.g., 20
console.log(getRandomItem([])) // undefined
console.log(getRandomItem({})) // undefined
console.log(getRandomItem('text')) // 'text'
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};