import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/strSplit - Splitting a string with limit support (PHP style)`}),`
`,c.jsx(n.h1,{id:`strsplit`,children:c.jsx(n.code,{children:`strSplit`})}),`
`,c.jsxs(n.p,{children:[`Splits a string into an array of substrings using a specified separator. Unlike the standard `,c.jsx(n.code,{children:`String.prototype.split`}),`, when a limit is specified, the remainder of the string is preserved in the last element of the array (similar to the `,c.jsx(n.code,{children:`explode`}),` function in PHP).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — The input value to convert to a string and split.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`separator: string = ''`}),` — The separator string (defaults to `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — The maximum number of elements. If there are more elements than the limit, the last element will contain the entire remainder of the string.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string[]`}),` — An array of substrings.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { strSplit } from '@dxtmisha/functional-basic'

// Without limit
strSplit('a.b.c.d', '.') // ['a', 'b', 'c', 'd']

// With limit 2
strSplit('a.b.c.d', '.', 2) // ['a', 'b.c.d']

// With a number as the value
strSplit(123.456, '.') // ['123', '456']
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};