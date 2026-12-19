import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Arrays & Collections/getMaxLengthAllArray - Maximum length in array`}),`
`,c.jsx(n.h1,{id:`getmaxlengthallarray`,children:c.jsx(n.code,{children:`getMaxLengthAllArray`})}),`
`,c.jsxs(n.p,{children:[`A utility that finds the longest string in the provided array or object and returns its length (as a number). The function uses `,c.jsx(n.code,{children:`Math.max`}),` combined with `,c.jsx(n.code,{children:`getLengthOfAllArray`}),` (falling back to `,c.jsx(n.code,{children:`.reduce()`}),` for collections larger than 10,000 elements to prevent call stack overflow).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: ObjectOrArray<string | null | undefined> | null`}),` — The input array or object of strings; nullish collections return `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`number`}),` — The length of the longest string in the collection. If an empty array or object is passed, it returns `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getMaxLengthAllArray } from '@dxtmisha/functional-basic'

const phrases = ['Hello', 'Good morning', 'Greetings']
const maxLength = getMaxLengthAllArray(phrases)

console.log(maxLength) // 12 ("Good morning")
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};