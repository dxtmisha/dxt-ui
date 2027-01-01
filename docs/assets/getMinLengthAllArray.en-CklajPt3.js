import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Arrays & Collections/getMinLengthAllArray - Minimum length in array`}),`
`,c.jsx(t.h1,{id:`getminlengthallarray`,children:c.jsx(t.code,{children:`getMinLengthAllArray`})}),`
`,c.jsxs(t.p,{children:[`A utility that finds the shortest string in the provided array or object and returns its length (as a number). The function uses `,c.jsx(t.code,{children:`Math.min`}),` combined with `,c.jsx(t.code,{children:`getLengthOfAllArray`}),` (falling back to `,c.jsx(t.code,{children:`.reduce()`}),` for collections larger than 10,000 elements to prevent call stack overflow).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: ObjectOrArray<string | null | undefined> | null`}),` — The input array or object of strings; nullish collections return `,c.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`number`}),` — The length of the shortest string in the collection. If an empty array or object is passed, it returns `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getMinLengthAllArray } from '@dxtmisha/functional-basic'

const words = ['computer', 'code', 'programming']
const minLength = getMinLengthAllArray(words)

console.log(minLength) // 4 ("code")
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};