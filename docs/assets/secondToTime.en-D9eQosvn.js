import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Datetime/secondToTime - Convert seconds to a time string`}),`
`,c.jsx(n.h1,{id:`secondtotime`,children:c.jsx(n.code,{children:`secondToTime`})}),`
`,c.jsxs(n.p,{children:[`Converts a given number of seconds into a formatted time string `,c.jsx(n.code,{children:`MM:SS`}),` (or `,c.jsx(n.code,{children:`HH:MM:SS`}),` when `,c.jsx(n.code,{children:`hasHour`}),` is enabled). Fractional seconds are safely truncated.`]}),`
`,c.jsxs(n.p,{children:[`If the value of seconds is less than or equal to zero, or is not provided, the default value (`,c.jsx(n.code,{children:`00:00`}),`, or `,c.jsx(n.code,{children:`00:00:00`}),` when `,c.jsx(n.code,{children:`hasHour = true`}),`) is returned.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`second?: number | string | null`}),` — The total number of seconds (numbers, floating-point numbers, and string representations are supported).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasHour?: boolean`}),` — Whether to force the hours format (`,c.jsx(n.code,{children:`HH:MM:SS`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string`}),` — A formatted time string (e.g., `,c.jsx(n.code,{children:`02:05`}),` or `,c.jsx(n.code,{children:`01:01:05`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { secondToTime } from '@dxtmisha/functional-basic'

console.log(secondToTime(125)) // '02:05'
console.log(secondToTime(65.4)) // '01:05' (subseconds are truncated)
console.log(secondToTime(3665, true)) // '01:01:05'
console.log(secondToTime(125, true)) // '00:02:05'
console.log(secondToTime(0, true)) // '00:00:00'
console.log(secondToTime(undefined)) // '00:00'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};