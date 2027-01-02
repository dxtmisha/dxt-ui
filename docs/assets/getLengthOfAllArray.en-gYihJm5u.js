import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Arrays & Collections/getLengthOfAllArray - Lengths of all array elements`}),`
`,c.jsx(t.h1,{id:`getlengthofallarray`,children:c.jsx(t.code,{children:`getLengthOfAllArray`})}),`
`,c.jsxs(t.p,{children:[`Creates and returns a new array consisting of the lengths (the `,c.jsx(t.code,{children:`.length`}),` property) of all elements in the provided array or object of strings.`]}),`
`,c.jsx(t.p,{children:`Lengths use JavaScript UTF-16 code units, not grapheme counts. Nullish collections produce an empty array; nullish items have length 0.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: ObjectOrArray<string | null | undefined> | null`}),` — The input array or object of strings.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`number[]`}),` — An array of numbers where each number corresponds to the length of the string in the source collection (or `,c.jsx(t.code,{children:`0`}),` if an element is undefined or empty).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getLengthOfAllArray } from '@dxtmisha/functional-basic'

const data = ['red', 'blue', 'green']
const lengths = getLengthOfAllArray(data)

console.log(lengths) // [3, 4, 5]
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};