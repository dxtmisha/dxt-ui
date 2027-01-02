import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/strFill - Create a string filled with a value`}),`
`,c.jsx(t.h1,{id:`strfill`,children:c.jsx(t.code,{children:`strFill`})}),`
`,c.jsxs(t.p,{children:[`Returns the string representation of `,c.jsx(t.code,{children:`value`}),` repeated `,c.jsx(t.code,{children:`count`}),` times. `,c.jsx(t.code,{children:`count`}),` specifies the number of repetitions, so `,c.jsx(t.code,{children:`strFill('ab', 3)`}),` returns `,c.jsx(t.code,{children:`'ababab'`}),`, whose length is 6.`]}),`
`,c.jsxs(t.p,{children:[`Nullish values become an empty string; other values are converted with `,c.jsx(t.code,{children:`String()`}),`. The default count is `,c.jsx(t.code,{children:`0`}),`. Fractional counts are truncated toward zero, and `,c.jsx(t.code,{children:`NaN`}),` acts as `,c.jsx(t.code,{children:`0`}),`. As with native `,c.jsx(t.code,{children:`String.prototype.repeat`}),`, negative counts after truncation and infinite counts throw `,c.jsx(t.code,{children:`RangeError`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — value to convert to a string and repeat; nullish values become `,c.jsx(t.code,{children:`''`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`count?: number`}),` — number of repetitions; defaults to `,c.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string`}),` — a string filled with the specified value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { strFill } from '@dxtmisha/functional-basic'

const string = strFill('a', 3)
console.log(string) // 'aaa'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};