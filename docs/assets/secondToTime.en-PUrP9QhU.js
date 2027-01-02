import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Datetime/secondToTime - Convert seconds to a time string`}),`
`,c.jsx(t.h1,{id:`secondtotime`,children:c.jsx(t.code,{children:`secondToTime`})}),`
`,c.jsxs(t.p,{children:[`Converts a given number of seconds into a formatted time string `,c.jsx(t.code,{children:`MM:SS`}),` (or `,c.jsx(t.code,{children:`HH:MM:SS`}),` when `,c.jsx(t.code,{children:`hasHour`}),` is enabled). Fractional seconds are safely truncated.`]}),`
`,c.jsxs(t.p,{children:[`If the value of seconds is less than or equal to zero, or is not provided, the default value (`,c.jsx(t.code,{children:`00:00`}),`, or `,c.jsx(t.code,{children:`00:00:00`}),` when `,c.jsx(t.code,{children:`hasHour = true`}),`) is returned.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`second?: number | string | null`}),` — The total number of seconds (numbers, floating-point numbers, and string representations are supported).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasHour?: boolean`}),` — Whether to force the hours format (`,c.jsx(t.code,{children:`HH:MM:SS`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string`}),` — A formatted time string (e.g., `,c.jsx(t.code,{children:`02:05`}),` or `,c.jsx(t.code,{children:`01:01:05`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { secondToTime } from '@dxtmisha/functional-basic'

console.log(secondToTime(125)) // '02:05'
console.log(secondToTime(65.4)) // '01:05' (subseconds are truncated)
console.log(secondToTime(3665, true)) // '01:01:05'
console.log(secondToTime(125, true)) // '00:02:05'
console.log(secondToTime(0, true)) // '00:00:00'
console.log(secondToTime(undefined)) // '00:00'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};