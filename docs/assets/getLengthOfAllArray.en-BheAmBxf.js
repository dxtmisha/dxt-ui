import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Arrays & Collections/getLengthOfAllArray - Lengths of all array elements`}),`
`,c.jsx(n.h1,{id:`getlengthofallarray`,children:c.jsx(n.code,{children:`getLengthOfAllArray`})}),`
`,c.jsxs(n.p,{children:[`Creates and returns a new array consisting of the lengths (the `,c.jsx(n.code,{children:`.length`}),` property) of all elements in the provided array or object of strings.`]}),`
`,c.jsx(n.p,{children:`Lengths use JavaScript UTF-16 code units, not grapheme counts. Nullish collections produce an empty array; nullish items have length 0.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: ObjectOrArray<string | null | undefined> | null`}),` — The input array or object of strings.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`number[]`}),` — An array of numbers where each number corresponds to the length of the string in the source collection (or `,c.jsx(n.code,{children:`0`}),` if an element is undefined or empty).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getLengthOfAllArray } from '@dxtmisha/functional-basic'

const data = ['red', 'blue', 'green']
const lengths = getLengthOfAllArray(data)

console.log(lengths) // [3, 4, 5]
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};