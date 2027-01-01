import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/strSplit - Splitting a string with limit support (PHP style)`}),`
`,c.jsx(t.h1,{id:`strsplit`,children:c.jsx(t.code,{children:`strSplit`})}),`
`,c.jsxs(t.p,{children:[`Splits a string into an array of substrings using a specified separator. Unlike the standard `,c.jsx(t.code,{children:`String.prototype.split`}),`, when a limit is specified, the remainder of the string is preserved in the last element of the array (similar to the `,c.jsx(t.code,{children:`explode`}),` function in PHP).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — The input value to convert to a string and split.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`separator: string = ''`}),` — The separator string (defaults to `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — The maximum number of elements. If there are more elements than the limit, the last element will contain the entire remainder of the string.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string[]`}),` — An array of substrings.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { strSplit } from '@dxtmisha/functional-basic'

// Without limit
strSplit('a.b.c.d', '.') // ['a', 'b', 'c', 'd']

// With limit 2
strSplit('a.b.c.d', '.', 2) // ['a', 'b.c.d']

// With a number as the value
strSplit(123.456, '.') // ['123', '456']
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};