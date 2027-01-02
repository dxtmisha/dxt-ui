import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Numbers & Math/toNumberOrUndefined - Converting to a finite number or undefined`}),`
`,c.jsx(t.h1,{id:`tonumberorundefined`,children:c.jsx(t.code,{children:`toNumberOrUndefined`})}),`
`,c.jsxs(t.p,{children:[`Converts the input value to a finite number (`,c.jsx(t.code,{children:`number`}),`), or returns `,c.jsx(t.code,{children:`undefined`}),` if the value is empty, whitespace-only, malformed, non-numeric, `,c.jsx(t.code,{children:`NaN`}),`, or infinite (including overflowing strings and `,c.jsx(t.code,{children:`bigint`}),`). Unlike `,c.jsx(t.code,{children:`toNumber()`}),`, it preserves the distinction between numeric `,c.jsx(t.code,{children:`0`}),` and missing/invalid values (`,c.jsx(t.code,{children:`undefined`}),`), making it ideal for optional numeric boundaries such as `,c.jsx(t.code,{children:`min`}),` and `,c.jsx(t.code,{children:`max`}),`. Safe for SSR environments.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — The input value to convert (number, numeric/formatted string, or `,c.jsx(t.code,{children:`bigint`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`number | undefined`}),` — A finite number (with `,c.jsx(t.code,{children:`-0`}),` normalized to `,c.jsx(t.code,{children:`0`}),`), or `,c.jsx(t.code,{children:`undefined`}),` if conversion is not possible.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toNumberOrUndefined } from '@dxtmisha/functional-basic'

toNumberOrUndefined(0) // 0
toNumberOrUndefined('0') // 0
toNumberOrUndefined('-5.5') // -5.5
toNumberOrUndefined('1 234,56') // 1234.56
toNumberOrUndefined('') // undefined
toNumberOrUndefined('   ') // undefined
toNumberOrUndefined('abc') // undefined
toNumberOrUndefined(NaN) // undefined
toNumberOrUndefined(undefined) // undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};