import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Numbers & Math/toNumberOrUndefined - Converting to a finite number or undefined`}),`
`,c.jsx(n.h1,{id:`tonumberorundefined`,children:c.jsx(n.code,{children:`toNumberOrUndefined`})}),`
`,c.jsxs(n.p,{children:[`Converts the input value to a finite number (`,c.jsx(n.code,{children:`number`}),`), or returns `,c.jsx(n.code,{children:`undefined`}),` if the value is empty, whitespace-only, malformed, non-numeric, `,c.jsx(n.code,{children:`NaN`}),`, or infinite (including overflowing strings and `,c.jsx(n.code,{children:`bigint`}),`). Unlike `,c.jsx(n.code,{children:`toNumber()`}),`, it preserves the distinction between numeric `,c.jsx(n.code,{children:`0`}),` and missing/invalid values (`,c.jsx(n.code,{children:`undefined`}),`), making it ideal for optional numeric boundaries such as `,c.jsx(n.code,{children:`min`}),` and `,c.jsx(n.code,{children:`max`}),`. Safe for SSR environments.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — The input value to convert (number, numeric/formatted string, or `,c.jsx(n.code,{children:`bigint`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`number | undefined`}),` — A finite number (with `,c.jsx(n.code,{children:`-0`}),` normalized to `,c.jsx(n.code,{children:`0`}),`), or `,c.jsx(n.code,{children:`undefined`}),` if conversion is not possible.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toNumberOrUndefined } from '@dxtmisha/functional-basic'

toNumberOrUndefined(0) // 0
toNumberOrUndefined('0') // 0
toNumberOrUndefined('-5.5') // -5.5
toNumberOrUndefined('1 234,56') // 1234.56
toNumberOrUndefined('') // undefined
toNumberOrUndefined('   ') // undefined
toNumberOrUndefined('abc') // undefined
toNumberOrUndefined(NaN) // undefined
toNumberOrUndefined(undefined) // undefined
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};