import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Numbers & Math/toNumberNonNegative - Converting to a non-negative finite number`}),`
`,c.jsx(t.h1,{id:`tonumbernonnegative`,children:c.jsx(t.code,{children:`toNumberNonNegative`})}),`
`,c.jsxs(t.p,{children:[`Converts the input value to a non-negative finite number (`,c.jsx(t.code,{children:`>= 0`}),`), or returns `,c.jsx(t.code,{children:`defaultValue`}),` (`,c.jsx(t.code,{children:`0`}),` by default) if the value is negative, empty, whitespace-only, non-numeric, `,c.jsx(t.code,{children:`NaN`}),`, or infinite. Preserves numeric `,c.jsx(t.code,{children:`0`}),` and `,c.jsx(t.code,{children:`'0'`}),` as valid values, making it suitable for timeouts, delays, offsets, and counts. Safe for SSR environments.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — The input value to convert (number, numeric/formatted string, or `,c.jsx(t.code,{children:`bigint`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue: number = 0`}),` — Fallback value returned when conversion fails or the parsed number is negative.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`number`}),` — A non-negative finite number (`,c.jsx(t.code,{children:`>= 0`}),`), or `,c.jsx(t.code,{children:`defaultValue`}),`.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toNumberNonNegative } from '@dxtmisha/functional-basic'

toNumberNonNegative(15) // 15
toNumberNonNegative(0, 640) // 0
toNumberNonNegative('450', 640) // 450
toNumberNonNegative('0', 640) // 0
toNumberNonNegative(-50, 640) // 640
toNumberNonNegative('', 640) // 640
toNumberNonNegative('invalid', 640) // 640
toNumberNonNegative(undefined, 640) // 640
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};