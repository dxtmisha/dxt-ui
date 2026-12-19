import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Numbers & Math/toNumberNonNegative - Converting to a non-negative finite number`}),`
`,c.jsx(n.h1,{id:`tonumbernonnegative`,children:c.jsx(n.code,{children:`toNumberNonNegative`})}),`
`,c.jsxs(n.p,{children:[`Converts the input value to a non-negative finite number (`,c.jsx(n.code,{children:`>= 0`}),`), or returns `,c.jsx(n.code,{children:`defaultValue`}),` (`,c.jsx(n.code,{children:`0`}),` by default) if the value is negative, empty, whitespace-only, non-numeric, `,c.jsx(n.code,{children:`NaN`}),`, or infinite. Preserves numeric `,c.jsx(n.code,{children:`0`}),` and `,c.jsx(n.code,{children:`'0'`}),` as valid values, making it suitable for timeouts, delays, offsets, and counts. Safe for SSR environments.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — The input value to convert (number, numeric/formatted string, or `,c.jsx(n.code,{children:`bigint`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue: number = 0`}),` — Fallback value returned when conversion fails or the parsed number is negative.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`number`}),` — A non-negative finite number (`,c.jsx(n.code,{children:`>= 0`}),`), or `,c.jsx(n.code,{children:`defaultValue`}),`.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toNumberNonNegative } from '@dxtmisha/functional-basic'

toNumberNonNegative(15) // 15
toNumberNonNegative(0, 640) // 0
toNumberNonNegative('450', 640) // 450
toNumberNonNegative('0', 640) // 0
toNumberNonNegative(-50, 640) // 640
toNumberNonNegative('', 640) // 640
toNumberNonNegative('invalid', 640) // 640
toNumberNonNegative(undefined, 640) // 640
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};