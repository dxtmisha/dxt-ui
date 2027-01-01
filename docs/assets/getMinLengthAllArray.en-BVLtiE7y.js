import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Arrays & Collections/getMinLengthAllArray - Minimum length in array`}),`
`,c.jsx(r.h1,{id:`getminlengthallarray`,children:c.jsx(r.code,{children:`getMinLengthAllArray`})}),`
`,c.jsxs(r.p,{children:[`A utility that finds the shortest string in the provided array or object and returns its length (as a number). The function uses `,c.jsx(r.code,{children:`Math.min`}),` combined with `,c.jsx(r.code,{children:`getLengthOfAllArray`}),` (falling back to `,c.jsx(r.code,{children:`.reduce()`}),` for collections larger than 10,000 elements to prevent call stack overflow).`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`data?: ObjectOrArray<string | null | undefined> | null`}),` — The input array or object of strings; nullish collections return `,c.jsx(r.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`number`}),` — The length of the shortest string in the collection. If an empty array or object is passed, it returns `,c.jsx(r.code,{children:`0`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getMinLengthAllArray } from '@dxtmisha/functional-basic'

const words = ['computer', 'code', 'programming']
const minLength = getMinLengthAllArray(words)

console.log(minLength) // 4 ("code")
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};