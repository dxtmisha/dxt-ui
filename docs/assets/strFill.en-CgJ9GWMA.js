import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/strFill - Create a string filled with a value`}),`
`,c.jsx(n.h1,{id:`strfill`,children:c.jsx(n.code,{children:`strFill`})}),`
`,c.jsxs(n.p,{children:[`Returns the string representation of `,c.jsx(n.code,{children:`value`}),` repeated `,c.jsx(n.code,{children:`count`}),` times. `,c.jsx(n.code,{children:`count`}),` specifies the number of repetitions, so `,c.jsx(n.code,{children:`strFill('ab', 3)`}),` returns `,c.jsx(n.code,{children:`'ababab'`}),`, whose length is 6.`]}),`
`,c.jsxs(n.p,{children:[`Nullish values become an empty string; other values are converted with `,c.jsx(n.code,{children:`String()`}),`. The default count is `,c.jsx(n.code,{children:`0`}),`. Fractional counts are truncated toward zero, and `,c.jsx(n.code,{children:`NaN`}),` acts as `,c.jsx(n.code,{children:`0`}),`. As with native `,c.jsx(n.code,{children:`String.prototype.repeat`}),`, negative counts after truncation and infinite counts throw `,c.jsx(n.code,{children:`RangeError`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — value to convert to a string and repeat; nullish values become `,c.jsx(n.code,{children:`''`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`count?: number`}),` — number of repetitions; defaults to `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string`}),` — a string filled with the specified value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { strFill } from '@dxtmisha/functional-basic'

const string = strFill('a', 3)
console.log(string) // 'aaa'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};