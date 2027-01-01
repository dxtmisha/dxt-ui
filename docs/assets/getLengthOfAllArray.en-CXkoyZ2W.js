import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Arrays & Collections/getLengthOfAllArray - Lengths of all array elements`}),`
`,c.jsx(r.h1,{id:`getlengthofallarray`,children:c.jsx(r.code,{children:`getLengthOfAllArray`})}),`
`,c.jsxs(r.p,{children:[`Creates and returns a new array consisting of the lengths (the `,c.jsx(r.code,{children:`.length`}),` property) of all elements in the provided array or object of strings.`]}),`
`,c.jsx(r.p,{children:`Lengths use JavaScript UTF-16 code units, not grapheme counts. Nullish collections produce an empty array; nullish items have length 0.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value?: ObjectOrArray<string | null | undefined> | null`}),` — The input array or object of strings.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`number[]`}),` — An array of numbers where each number corresponds to the length of the string in the source collection (or `,c.jsx(r.code,{children:`0`}),` if an element is undefined or empty).`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getLengthOfAllArray } from '@dxtmisha/functional-basic'

const data = ['red', 'blue', 'green']
const lengths = getLengthOfAllArray(data)

console.log(lengths) // [3, 4, 5]
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};